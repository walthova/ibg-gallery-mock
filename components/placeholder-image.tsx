interface PlaceholderImageProps {
  title: string
  index: number
  className?: string
}

const gradients = [
  'from-stone-300 via-stone-200 to-stone-100',
  'from-neutral-400 via-neutral-300 to-stone-200',
  'from-zinc-300 via-stone-200 to-neutral-100',
  'from-stone-400 via-neutral-300 to-stone-200',
  'from-neutral-300 via-stone-300 to-zinc-200',
  'from-stone-200 via-neutral-200 to-stone-100',
]

const shapes = [
  // Triangle
  <polygon key="tri" points="50,20 80,70 20,70" className="opacity-10" />,
  // Circle
  <circle key="circ" cx="50" cy="50" r="25" className="opacity-10" />,
  // Square
  <rect key="sq" x="30" y="30" width="40" height="40" className="opacity-10" />,
]

export function PlaceholderImage({
  title,
  index,
  className = '',
}: PlaceholderImageProps) {
  const gradientIndex = index % gradients.length
  const shapeIndex = index % shapes.length

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${gradients[gradientIndex]} ${className}`}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="currentColor" className="text-foreground">
          {shapes[shapeIndex]}
        </g>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <p className="text-center text-xs font-medium text-foreground/30">
          {title}
        </p>
      </div>
    </div>
  )
}
