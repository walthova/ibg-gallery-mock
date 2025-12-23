import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ShapeRow } from '@/components/shapes'

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <ShapeRow className="mb-8 justify-center" />
        <h1 className="mb-4 text-6xl font-bold">404</h1>
        <p className="mb-8 text-xl text-muted-foreground">
          The page you are looking for does not exist.
        </p>
        <Link href="/">
          <Button size="lg">Return Home</Button>
        </Link>
      </div>
    </div>
  )
}
