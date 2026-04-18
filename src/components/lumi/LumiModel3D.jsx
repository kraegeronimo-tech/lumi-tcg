import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm'
import * as THREE from 'three'

const DEG = Math.PI / 180

function LumiVRM({ url, isTalking, emotion }) {
  const vrmRef = useRef(null)
  const { scene, camera } = useThree()
  const blinkTimerRef = useRef(0)
  const nextBlinkRef = useRef(randomBetween(2, 5))
  const restQuatsRef = useRef(null)

  useEffect(() => {
    const loader = new GLTFLoader()
    loader.register((parser) => new VRMLoaderPlugin(parser))

    loader.load(url, (gltf) => {
      const vrm = gltf.userData.vrm
      VRMUtils.removeUnnecessaryVertices(gltf.scene)
      VRMUtils.removeUnnecessaryJoints(gltf.scene)

      // Face camera
      vrm.scene.rotation.y = Math.PI

      // Frame upper body — centered on chest so head stays inside the box
      const headBone = vrm.humanoid?.getNormalizedBoneNode('head')
      const chest = vrm.humanoid?.getNormalizedBoneNode('chest')
      if (headBone && chest) {
        const headPos = new THREE.Vector3()
        const chestPos = new THREE.Vector3()
        headBone.getWorldPosition(headPos)
        chest.getWorldPosition(chestPos)
        const centerY = (headPos.y + chestPos.y) / 2
        camera.position.set(0, centerY, -1.15)
        camera.lookAt(0, centerY, 0)
      } else {
        camera.position.set(0, 1.25, -1.15)
        camera.lookAt(0, 1.25, 0)
      }

      // Do one VRM update to initialize bone transforms, then capture rest quaternions
      vrm.update(0)
      const humanoid = vrm.humanoid
      if (humanoid) {
        const restQuats = {}
        const boneNames = [
          'leftUpperArm', 'rightUpperArm',
          'leftLowerArm', 'rightLowerArm',
          'spine', 'chest', 'neck', 'head',
        ]
        for (const name of boneNames) {
          const bone = humanoid.getRawBoneNode(name)
          if (bone) {
            restQuats[name] = bone.quaternion.clone()
          }
        }
        restQuatsRef.current = restQuats
      }

      scene.add(vrm.scene)
      vrmRef.current = vrm
    })

    return () => {
      if (vrmRef.current) {
        scene.remove(vrmRef.current.scene)
        vrmRef.current = null
      }
    }
  }, [url, scene])

  useFrame((state, delta) => {
    const vrm = vrmRef.current
    if (!vrm) return

    const t = state.clock.elapsedTime

    // --- Expressions (set before vrm.update) ---

    // Blinking
    blinkTimerRef.current += delta
    if (blinkTimerRef.current >= nextBlinkRef.current) {
      blinkTimerRef.current = 0
      nextBlinkRef.current = randomBetween(2, 6)
    }
    const blinkPhase = blinkTimerRef.current
    let blinkVal = 0
    if (blinkPhase < 0.15) {
      if (blinkPhase < 0.06) blinkVal = blinkPhase / 0.06
      else if (blinkPhase < 0.10) blinkVal = 1
      else blinkVal = 1 - (blinkPhase - 0.10) / 0.05
    }
    safeSetExpression(vrm, 'blink', blinkVal)

    // Lip sync
    if (isTalking) {
      safeSetExpression(vrm, 'aa', Math.max(0, Math.sin(t * 11) * 0.55 + 0.1))
      safeSetExpression(vrm, 'oh', Math.max(0, Math.cos(t * 7.5) * 0.3))
      safeSetExpression(vrm, 'ee', Math.max(0, Math.sin(t * 9 + 1.5) * 0.2))
    } else {
      safeSetExpression(vrm, 'aa', lerpTo(vrm, 'aa', 0, 0.15))
      safeSetExpression(vrm, 'oh', lerpTo(vrm, 'oh', 0, 0.15))
      safeSetExpression(vrm, 'ee', lerpTo(vrm, 'ee', 0, 0.15))
    }

    // Emotions
    const emotions = ['happy', 'angry', 'sad', 'surprised', 'relaxed']
    emotions.forEach((e) => {
      const target = e === emotion ? 0.6 : 0
      const current = vrm.expressionManager?.getValue(e) ?? 0
      safeSetExpression(vrm, e, THREE.MathUtils.lerp(current, target, 0.06))
    })

    // VRM update (processes expressions, spring bones, humanoid)
    vrm.update(delta)

    // --- Pose raw bones AFTER vrm.update using rest quaternion compositing ---
    const rests = restQuatsRef.current
    const humanoid = vrm.humanoid
    if (!rests || !humanoid) return

    // Helper: compose a rotation on top of the rest quaternion
    const tmpQ = new THREE.Quaternion()

    function poseBone(name, ax, ay, az) {
      const bone = humanoid.getRawBoneNode(name)
      const rest = rests[name]
      if (!bone || !rest) return bone
      tmpQ.setFromEuler(new THREE.Euler(ax, ay, az))
      bone.quaternion.copy(rest).multiply(tmpQ)
      return bone
    }

    // Arms fully down at sides (negative Z for left, positive Z for right)
    poseBone('leftUpperArm', 0, 0, -80 * DEG)
    poseBone('rightUpperArm', 0, 0, 80 * DEG)

    // Forearms hanging straight down
    poseBone('leftLowerArm', 0, 5 * DEG, -2 * DEG)
    poseBone('rightLowerArm', 0, -5 * DEG, 2 * DEG)

    // Spine
    poseBone('spine', -2 * DEG, 0, 0)

    // Breathing
    const chest = humanoid.getRawBoneNode('chest')
    if (chest) {
      chest.scale.setScalar(1.0 + Math.sin(t * 1.5) * 0.008)
    }

    // Neck
    poseBone('neck', 3 * DEG, 0, 0)

    // Head sway
    const head = humanoid.getRawBoneNode('head')
    const headRest = rests.head
    if (head && headRest) {
      tmpQ.setFromEuler(new THREE.Euler(
        0,
        Math.sin(t * 0.4) * 0.03,
        Math.sin(t * 0.3) * 0.015,
      ))
      head.quaternion.copy(headRest).multiply(tmpQ)
    }
  })

  return null
}

function safeSetExpression(vrm, name, value) {
  try {
    vrm.expressionManager?.setValue(name, Math.max(0, Math.min(1, value)))
  } catch {}
}

function lerpTo(vrm, name, target, speed) {
  const current = vrm.expressionManager?.getValue(name) ?? 0
  return THREE.MathUtils.lerp(current, target, speed)
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min)
}

export default function LumiModel3D({ isTalking = false, emotion = 'relaxed', className = '' }) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 1.45, 0.65], fov: 30 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 3, 2]} intensity={0.7} color="#c4b5fd" />
        <directionalLight position={[-1, 2, -1]} intensity={0.4} color="#818cf8" />
        <directionalLight position={[0, 1, -2]} intensity={0.3} color="#e9d5ff" />
        <LumiVRM
          url="/models/lumi.vrm"
          isTalking={isTalking}
          emotion={emotion}
        />
      </Canvas>
    </div>
  )
}
