import { ShapeRow } from '@/components/shapes'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

export const metadata = {
  title: 'Press Kit | IBG Collection',
  description: 'Press materials, brand assets, and media inquiries for IBG Collection.',
}

export default function PressPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <ShapeRow className="mb-6" />
        <h1 className="mb-8 text-4xl font-bold tracking-tight md:text-6xl">Press Kit</h1>

        {/* Boilerplate */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">About IBG Collection</h2>
          <div className="rounded-sm border bg-accent/30 p-6">
            <p className="leading-relaxed">
              IBG Collection transforms vintage and contemporary garments into framed art
              objects called Optic Relics. Founded in Little Rock and based in Los Angeles,
              the collection treats fashion as cultural artifact, preserving clothing as
              future history. Each work is presented in museum-quality framing and
              exhibited in gallery contexts. The collection explores themes of materiality,
              memory, identity, and the passage of time through preserved fabric and form.
            </p>
          </div>
        </section>

        {/* Brand Facts */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">Brand Facts</h2>
          <ul className="space-y-2 text-muted-foreground">
            <li>
              <span className="font-medium text-foreground">Founded:</span> 2020, Little
              Rock, Arkansas
            </li>
            <li>
              <span className="font-medium text-foreground">Based:</span> Los Angeles,
              California
            </li>
            <li>
              <span className="font-medium text-foreground">Medium:</span> Framed garments,
              mixed materials, archival presentation
            </li>
            <li>
              <span className="font-medium text-foreground">Collection Tiers:</span> Entry
              and Collector
            </li>
            <li>
              <span className="font-medium text-foreground">Motif:</span> Triangle, Circle,
              Square
            </li>
            <li>
              <span className="font-medium text-foreground">Themes:</span> Memory,
              preservation, cultural artifact, materiality
            </li>
          </ul>
        </section>

        {/* Downloads */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">Downloads</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-sm border p-4">
              <div>
                <div className="font-medium">Brand Logo Pack</div>
                <div className="text-sm text-muted-foreground">
                  SVG, PNG, and EPS formats
                </div>
              </div>
              <Button variant="outline" size="sm" disabled>
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>

            <div className="flex items-center justify-between rounded-sm border p-4">
              <div>
                <div className="font-medium">Press Images</div>
                <div className="text-sm text-muted-foreground">
                  High-resolution work photography
                </div>
              </div>
              <Button variant="outline" size="sm" disabled>
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>

            <div className="flex items-center justify-between rounded-sm border p-4">
              <div>
                <div className="font-medium">One Pager</div>
                <div className="text-sm text-muted-foreground">
                  Collection overview and fact sheet
                </div>
              </div>
              <Button variant="outline" size="sm" disabled>
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Download links available upon request. Contact us for access.
          </p>
        </section>

        {/* Past Exhibitions */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">Exhibitions</h2>
          <div className="space-y-6">
            <div>
              <div className="font-semibold">Material Memory</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Solo Exhibition • Los Angeles, CA • Fall 2023
              </div>
            </div>
            <div>
              <div className="font-semibold">Threshold Studies</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Group Exhibition • Summer 2023
              </div>
            </div>
            <div>
              <div className="font-semibold">Archive in Progress</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Pop-up Installation • Little Rock, AR • Spring 2022
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="rounded-sm border bg-accent/30 p-8">
          <h2 className="mb-4 text-2xl font-semibold">Media Inquiries</h2>
          <p className="mb-4 text-muted-foreground">
            For interviews, features, or additional materials:
          </p>
          <p className="font-medium">press@ibg-collection.com</p>
          <p className="mt-4 text-sm text-muted-foreground">
            We typically respond within 24 hours.
          </p>
        </section>
      </div>
    </div>
  )
}
