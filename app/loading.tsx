import { ShapeRow } from '@/components/shapes'

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <ShapeRow className="mb-4 animate-pulse justify-center" />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  )
}
