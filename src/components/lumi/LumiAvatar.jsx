import { useState, Suspense, lazy } from 'react'

const LumiModel3D = lazy(() => import('./LumiModel3D'))

function AvatarFallback({ isThinking }) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className={`relative ${isThinking ? 'animate-float' : ''}`}>
        <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-xl scale-125" />
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-violet-500/30 to-violet-400/10 border-2 border-violet-400/30 flex items-center justify-center">
          <span className="text-4xl">🌙</span>
        </div>
        <div className={`absolute bottom-1 right-1 w-3 h-3 rounded-full border-2 border-obsidian ${isThinking ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
      </div>
    </div>
  )
}

function LoadingAvatar() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-xl scale-125 animate-pulse" />
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-violet-500/30 to-violet-400/10 border-2 border-violet-400/30 flex items-center justify-center">
          <svg className="animate-spin w-8 h-8 text-violet-400" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function LumiAvatar({ isThinking, isTalking, use3D = true }) {
  const [modelError, setModelError] = useState(false)

  if (!use3D || modelError) {
    return <AvatarFallback isThinking={isThinking} />
  }

  return (
    <div className="w-full h-full relative">
      <Suspense fallback={<LoadingAvatar />}>
        <ErrorBoundary onError={() => setModelError(true)}>
          <LumiModel3D
            isTalking={isTalking}
            emotion={isThinking ? 'relaxed' : 'happy'}
          />
        </ErrorBoundary>
      </Suspense>
      {/* Status dot */}
      <div className={`absolute bottom-3 right-3 w-3.5 h-3.5 rounded-full border-2 border-obsidian ${isThinking ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
    </div>
  )
}

// Simple error boundary as a class component
import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    this.props.onError?.()
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}
