import { ShapeRow } from '@/components/shapes'
import { GalleryInquiryForm } from '@/components/forms/gallery-inquiry-form'

export const metadata = {
  title: 'Gallery Partnerships | IBG Collection',
  description: 'Partner with IBG Collection to bring Optic Relics to your venue.',
}

export default function GalleriesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <ShapeRow className="mb-6" />
        <h1 className="mb-8 text-4xl font-bold tracking-tight md:text-6xl">
          Gallery Partnerships
        </h1>

        {/* Intro */}
        <section className="mb-16">
          <p className="text-xl leading-relaxed text-muted-foreground">
            We partner with galleries, museums, and cultural spaces to present Optic Relics
            as curated exhibitions. Our works bridge contemporary art, fashion history, and
            material culture.
          </p>
        </section>

        {/* What We Install */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">What We Install</h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Each installation features framed garments presented as wall-mounted
              sculptures. Works range from single pieces to multi-work exhibitions
              exploring themes of materiality, memory, and cultural artifact.
            </p>
            <ul className="list-inside list-disc space-y-2">
              <li>Museum-quality framing with archival materials</li>
              <li>Professional lighting recommendations</li>
              <li>Didactic materials and wall labels</li>
              <li>Optional digital layer with QR or NFC integration</li>
              <li>Documentation and promotional support</li>
            </ul>
          </div>
        </section>

        {/* What We Provide */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">What We Provide</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-sm border p-6">
              <h3 className="mb-2 font-semibold">Exhibition Materials</h3>
              <p className="text-sm text-muted-foreground">
                Complete set of works, labels, artist statement, and installation guide.
              </p>
            </div>
            <div className="rounded-sm border p-6">
              <h3 className="mb-2 font-semibold">Curatorial Support</h3>
              <p className="text-sm text-muted-foreground">
                Guidance on layout, lighting, and thematic coherence for your space.
              </p>
            </div>
            <div className="rounded-sm border p-6">
              <h3 className="mb-2 font-semibold">Marketing Assets</h3>
              <p className="text-sm text-muted-foreground">
                High-resolution images, copy, and social media support.
              </p>
            </div>
            <div className="rounded-sm border p-6">
              <h3 className="mb-2 font-semibold">Technical Specs</h3>
              <p className="text-sm text-muted-foreground">
                Detailed dimensions, weight, and hanging requirements for each work.
              </p>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">Venue Requirements</h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <ul className="list-inside list-disc space-y-2">
              <li>Adequate wall space with standard hanging infrastructure</li>
              <li>
                Controlled lighting (track lighting or natural light with UV protection)
              </li>
              <li>
                Climate control recommended (standard gallery temperature and humidity)
              </li>
              <li>
                Basic security during public hours (standard gallery practice)
              </li>
              <li>Insurance coverage for exhibition duration</li>
            </ul>
          </div>
        </section>

        {/* Past Exhibitions */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">Past Exhibitions</h2>
          <div className="space-y-6">
            <div className="border-l-2 border-foreground pl-4">
              <div className="font-semibold">Material Memory</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Los Angeles, CA • Fall 2023
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                Solo exhibition featuring twelve Collector Tier works exploring themes of
                preservation and cultural artifact.
              </div>
            </div>
            <div className="border-l-2 border-muted-foreground pl-4">
              <div className="font-semibold">Threshold Studies</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Group show • Summer 2023
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                Group exhibition on decay, wear, and the aesthetics of time.
              </div>
            </div>
          </div>
        </section>

        {/* Inquiry Form */}
        <section>
          <div className="rounded-sm border bg-accent/30 p-8">
            <h2 className="mb-4 text-2xl font-semibold">Partnership Inquiry</h2>
            <p className="mb-6 text-muted-foreground">
              Interested in bringing Optic Relics to your venue? Submit your details and
              we will respond within 48 hours.
            </p>
            <GalleryInquiryForm />
          </div>
        </section>
      </div>
    </div>
  )
}
