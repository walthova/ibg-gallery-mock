import { cn } from '@/lib/utils'

interface ShapeProps {
  className?: string
  size?: number
}

export function TriangleMark({ className, size = 8 }: ShapeProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('inline-block', className)}
      aria-hidden="true"
    >
      <path
        d="M5 1 L9 9 L1 9 Z"
        stroke="currentColor"
        strokeWidth="0.5"
        fill="currentColor"
      />
    </svg>
  )
}

export function CircleMark({ className, size = 8 }: ShapeProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('inline-block', className)}
      aria-hidden="true"
    >
      <circle
        cx="5"
        cy="5"
        r="4"
        stroke="currentColor"
        strokeWidth="0.5"
        fill="currentColor"
      />
    </svg>
  )
}

export function SquareMark({ className, size = 8 }: ShapeProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('inline-block', className)}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="8"
        height="8"
        stroke="currentColor"
        strokeWidth="0.5"
        fill="currentColor"
      />
    </svg>
  )
}

export function ShapeRow({ className }: { className?: string }) {
  return (
    <div
      className={cn('flex items-center gap-3 opacity-40', className)}
      aria-hidden="true"
    >
      <TriangleMark size={6} />
      <CircleMark size={6} />
      <SquareMark size={6} />
    </div>
  )
}
