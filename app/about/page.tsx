import { ShapeRow } from '@/components/shapes'

export const metadata = {
  title: 'About | IBG Collection',
  description: 'From Little Rock to Los Angeles. Fashion as artifact, memory, and future history.',
}

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <ShapeRow className="mb-6" />
        <h1 className="mb-8 text-4xl font-bold tracking-tight md:text-6xl">About</h1>

        {/* Origin Story */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">Origin</h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              IBG Collection began in Little Rock, Arkansas, where the founder first
              recognized the cultural weight carried by clothing. What started as personal
              collecting became a formal practice of preservation.
            </p>
            <p>
              Relocated to Los Angeles in 2022, the collection evolved from archive to
              exhibition, transforming garments into framed artifacts presented in gallery
              contexts.
            </p>
            <p>
              Built in Little Rock. Refined in Los Angeles.
            </p>
          </div>
        </section>

        {/* Philosophy */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">Philosophy</h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Fashion is artifact. Clothing carries memory, identity, and movement through
              time. By removing garments from utility and presenting them as art objects,
              we invite contemplation of materiality, cultural resonance, and the passage
              of time.
            </p>
            <p>
              Each Optic Relic is a study in preservation. The frame is both protection
              and elevation. The garment becomes sculpture, pattern becomes composition,
              wear becomes texture.
            </p>
            <p>
              This is not nostalgia. This is future history.
            </p>
          </div>
        </section>

        {/* The Motif */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">Triangle. Circle. Square.</h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              The IBG motif is three fundamental shapes. Triangle, circle, square. These
              forms appear throughout the collection as visual punctuation, quiet geometry
              that grounds the work.
            </p>
            <p>
              The shapes represent reduction to essentials. They are elemental, universal,
              and timeless. They appear in our framing, our documentation, and our
              exhibition design.
            </p>
          </div>
          <div className="mt-8 flex justify-center gap-12">
            <svg width="60" height="60" viewBox="0 0 60 60">
              <polygon points="30,10 50,50 10,50" fill="currentColor" />
            </svg>
            <svg width="60" height="60" viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="20" fill="currentColor" />
            </svg>
            <svg width="60" height="60" viewBox="0 0 60 60">
              <rect x="10" y="10" width="40" height="40" fill="currentColor" />
            </svg>
          </div>
        </section>

        {/* Milestones */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold">Milestones</h2>
          <div className="space-y-6">
            <div className="border-l-2 border-foreground pl-4">
              <div className="text-sm font-semibold">2024</div>
              <div className="mt-1 text-muted-foreground">
                Expanded collection to include Entry Tier works. Established registry system.
              </div>
            </div>
            <div className="border-l-2 border-muted-foreground pl-4">
              <div className="text-sm font-semibold">2023</div>
              <div className="mt-1 text-muted-foreground">
                First public exhibition. Launch of Collector Tier program.
              </div>
            </div>
            <div className="border-l-2 border-muted-foreground pl-4">
              <div className="text-sm font-semibold">2022</div>
              <div className="mt-1 text-muted-foreground">
                Relocation to Los Angeles. Formalization of framing methodology.
              </div>
            </div>
            <div className="border-l-2 border-muted-foreground pl-4">
              <div className="text-sm font-semibold">2020</div>
              <div className="mt-1 text-muted-foreground">
                Collection founded in Little Rock, Arkansas.
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="rounded-sm border bg-accent/30 p-8 text-center">
          <p className="text-lg font-medium">Questions about the collection?</p>
          <p className="mt-2 text-muted-foreground">
            We welcome inquiries from collectors, curators, and institutions.
          </p>
        </section>
      </div>
    </div>
  )
}
