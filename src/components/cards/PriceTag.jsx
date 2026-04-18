import { formatPrice, getPriceColor } from '../../lib/formatPrice'

export default function PriceTag({ price, size = 'md' }) {
  const color = getPriceColor(price)
  const sizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  }

  return (
    <span className={`font-mono font-semibold ${color} ${sizes[size]}`}>
      {formatPrice(price)}
    </span>
  )
}
