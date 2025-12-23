import { Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ShapeRow } from '@/components/shapes'
import { WaitlistForm } from '@/components/forms/waitlist-form'
import { createServerClient } from '@/lib/supabase/server'
import dynamic from 'next/dynamic'

const HeroScene = dynamic(() => import('@/components/three/hero-scene'), {
  ssr: false,
  loading: () => <HeroFallback />,
})

function HeroFallback() {
  return (
    <div className="grain relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-gradient-to-br from-stone-200 via-neutral-100 to-stone-100">
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <svg width="800" height="800" viewBox="0 0 200 200">
          <polygon points="100,40 160,140 40,140" fill="currentColor" />
          <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="60" y="60" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <div className="relative z-10 text-center">
        <ShapeRow className="mb-6 justify-center opacity-60" />
        <h1 className="text-5xl font-bold tracking-tight md:text-7xl">IBG Collection</h1>
        <p className="mt-4 text-lg text-muted-foreground md:text-xl">
          Fashion preserved as future history.
        </p>
      </div>
    </div>
  )
}

async function FeaturedRelics() {
  try {
    const supabase = createServerClient()
    const { data: relics } = await supabase
      .from('relics')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(3)

    if (!relics || relics.length === 0) {
      return null
    }

    return (
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <ShapeRow className="mb-4 justify-center" />
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Featured Relics</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {relics.map((relic) => (
              <Link
                key={relic.id}
                href={`/relics/${relic.slug}`}
                className="group block transition-opacity hover:opacity-80"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <Image
                    src={relic.images[0].url}
                    alt={relic.images[0].alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-xl font-semibold">{relic.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{relic.relic_statement}</p>
                  <p className="mt-2 text-sm font-medium">{relic.tier === 'collector' ? 'Collector Tier' : 'Entry Tier'}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/relics">
              <Button variant="outline" size="lg">
                View All Relics
              </Button>
            </Link>
          </div>
        </div>
      </section>
    )
  } catch (error) {
    console.error('Error fetching relics:', error)
    return null
  }
}

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <Suspense fallback={<HeroFallback />}>
        <HeroScene />
      </Suspense>

      {/* Manifesto Section */}
      <section className="border-b py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <ShapeRow className="mb-8 justify-center" />
            <p className="text-2xl leading-relaxed tracking-tight md:text-3xl">
              Optic Relics are framed garments, treated as artifacts.
              <br />
              <br />
              Clothing carries memory, identity, and cultural weight.
              <br />
              <br />
              We preserve fashion as future history.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Relics */}
      <Suspense fallback={null}>
        <FeaturedRelics />
      </Suspense>

      {/* Collection Tiers Section */}
      <section className="border-b bg-accent/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">The Collection</h2>
          </div>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div className="rounded-sm border bg-background p-8">
              <h3 className="mb-4 text-2xl font-semibold">Entry Tier</h3>
              <p className="mb-4 text-muted-foreground">
                Accessible works for new collectors. Single garment pieces, smaller formats,
                and studies. Prices range from $950 to $1,500.
              </p>
              <ul className="space-y-2 text-sm">
                <li>• Standard framing and glass</li>
                <li>• Certificate of authenticity</li>
                <li>• Installation guidelines</li>
              </ul>
            </div>

            <div className="rounded-sm border bg-background p-8">
              <h3 className="mb-4 text-2xl font-semibold">Collector Tier</h3>
              <p className="mb-4 text-muted-foreground">
                Museum-quality works for serious collectors. Complex compositions, premium
                materials, and larger formats. Pricing upon inquiry.
              </p>
              <ul className="space-y-2 text-sm">
                <li>• Museum-grade framing and glass</li>
                <li>• Provenance documentation</li>
                <li>• White glove installation available</li>
                <li>• Registry inclusion</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-sm border p-8 text-center">
                <h3 className="mb-4 text-2xl font-semibold">Inquire About a Work</h3>
                <p className="mb-6 text-muted-foreground">
                  Connect with us regarding pricing, availability, or commissions.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="w-full">
                    Submit Inquiry
                  </Button>
                </Link>
              </div>

              <div className="rounded-sm border p-8 text-center">
                <h3 className="mb-4 text-2xl font-semibold">Book a Viewing</h3>
                <p className="mb-6 text-muted-foreground">
                  Schedule a private viewing in Los Angeles or request a virtual tour.
                </p>
                <Link href="/viewing">
                  <Button size="lg" variant="outline" className="w-full">
                    Request Viewing
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="border-t bg-accent/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-md">
            <div className="text-center">
              <ShapeRow className="mb-4 justify-center" />
              <h2 className="mb-4 text-2xl font-semibold">Join the List</h2>
              <p className="mb-8 text-muted-foreground">
                Receive updates on new releases, exhibitions, and partnership opportunities.
              </p>
            </div>
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  )
}
