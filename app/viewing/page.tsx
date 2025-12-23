import { ShapeRow } from '@/components/shapes'
import { ViewingForm } from '@/components/forms/viewing-form'

export const metadata = {
  title: 'Book a Viewing | IBG Collection',
  description: 'Schedule a private viewing of Optic Relics in Los Angeles or request a virtual tour.',
}

export default function ViewingPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <ShapeRow className="mb-6" />
        <h1 className="mb-8 text-4xl font-bold tracking-tight md:text-6xl">
          Book a Viewing
        </h1>

        <div className="mb-12">
          <p className="mb-6 text-xl leading-relaxed text-muted-foreground">
            Experience Optic Relics in person at our Los Angeles studio, or schedule a
            virtual viewing with detailed documentation and video.
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-sm border p-6">
              <h3 className="mb-2 font-semibold">In-Person Viewing</h3>
              <p className="text-sm text-muted-foreground">
                Private appointment at our Los Angeles studio. See works in controlled
                lighting with full documentation.
              </p>
            </div>
            <div className="rounded-sm border p-6">
              <h3 className="mb-2 font-semibold">Virtual Viewing</h3>
              <p className="text-sm text-muted-foreground">
                Live video session with high-resolution photography, dimensions, and
                detailed condition reports.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-sm border bg-accent/30 p-8">
          <h2 className="mb-6 text-2xl font-semibold">Request a Viewing</h2>
          <ViewingForm />
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>Viewings are typically scheduled within 3 to 5 business days.</p>
          <p className="mt-2">
            For immediate inquiries, email{' '}
            <span className="font-medium text-foreground">viewing@ibg-collection.com</span>
          </p>
        </div>
      </div>
    </div>
  )
}
