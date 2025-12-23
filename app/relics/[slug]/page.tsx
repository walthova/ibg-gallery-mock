import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createServerClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { ShapeRow } from '@/components/shapes'
import { RelicGallery } from '@/components/relic-gallery'
import type { Metadata } from 'next'

interface RelicPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({
  params,
}: RelicPageProps): Promise<Metadata> {
  const supabase = createServerClient()
  const { data: relic } = await supabase
    .from('relics')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!relic) {
    return {
      title: 'Relic Not Found',
    }
  }

  return {
    title: `${relic.title} | IBG Collection`,
    description: relic.relic_statement,
    openGraph: {
      title: relic.title,
      description: relic.relic_statement,
      images: [relic.images[0].url],
    },
  }
}

export default async function RelicPage({ params }: RelicPageProps) {
  const supabase = createServerClient()
  const { data: relic } = await supabase
    .from('relics')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!relic) {
    notFound()
  }

  // Fetch related relics
  const { data: relatedRelics } = await supabase
    .from('relics')
    .select('*')
    .neq('slug', params.slug)
    .eq('tier', relic.tier)
    .limit(3)

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="mb-8 text-sm text-muted-foreground">
        <Link href="/relics" className="hover:text-foreground">
          Relics
        </Link>
        <span className="mx-2">/</span>
        <span>{relic.title}</span>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <RelicGallery images={relic.images} title={relic.title} />
        </div>

        {/* Details */}
        <div>
          <ShapeRow className="mb-4" />
          <h1 className="text-4xl font-bold tracking-tight">{relic.title}</h1>

          {/* Availability Badge */}
          <div className="mt-4">
            <span
              className={`inline-block rounded-sm px-3 py-1 text-sm font-medium ${
                relic.availability === 'available'
                  ? 'bg-foreground text-background'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {relic.availability === 'available' && 'Available'}
              {relic.availability === 'on_hold' && 'On Hold'}
              {relic.availability === 'sold' && 'Sold'}
              {relic.availability === 'exhibit_only' && 'Exhibit Only'}
            </span>
          </div>

          {/* Relic Statement */}
          <p className="mt-6 text-xl italic leading-relaxed">
            {relic.relic_statement}
          </p>

          {/* Specs */}
          <div className="mt-8 space-y-4 border-y py-6">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="font-medium">Tier</div>
              <div className="col-span-2 text-muted-foreground">
                {relic.tier === 'collector' ? 'Collector' : 'Entry'}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="font-medium">Dimensions</div>
              <div className="col-span-2 text-muted-foreground">{relic.dimensions}</div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="font-medium">Materials</div>
              <div className="col-span-2 text-muted-foreground">{relic.materials}</div>
            </div>

            {relic.year && (
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="font-medium">Year</div>
                <div className="col-span-2 text-muted-foreground">{relic.year}</div>
              </div>
            )}

            {relic.price_display && (
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="font-medium">Price</div>
                <div className="col-span-2 text-muted-foreground">
                  {relic.price_display}
                </div>
              </div>
            )}
          </div>

          {/* Story */}
          <div className="mt-8">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider">
              Story
            </h2>
            <p className="leading-relaxed text-muted-foreground">{relic.story}</p>
          </div>

          {/* Tags */}
          {relic.tags && relic.tags.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider">
                Tags
              </h2>
              <div className="flex flex-wrap gap-2">
                {relic.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border px-3 py-1 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Provenance Placeholder */}
          <div className="mt-8 rounded-sm border p-6">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider">
              Provenance
            </h2>
            <p className="text-sm text-muted-foreground">
              Exhibition history and registry information available upon inquiry.
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-8 space-y-3">
            <Link href="/contact">
              <Button size="lg" className="w-full">
                Inquire About This Relic
              </Button>
            </Link>
            <Link href="/viewing">
              <Button size="lg" variant="outline" className="w-full">
                Book a Viewing
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Related Relics */}
      {relatedRelics && relatedRelics.length > 0 && (
        <div className="mt-24">
          <h2 className="mb-8 text-2xl font-bold">Related Relics</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedRelics.map((related) => (
              <Link
                key={related.id}
                href={`/relics/${related.slug}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <Image
                    src={related.images[0].url}
                    alt={related.images[0].alt}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-semibold group-hover:underline">
                    {related.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {related.relic_statement}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
