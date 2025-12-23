'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Database } from '@/lib/supabase/types'
import { Search } from 'lucide-react'

type Relic = Database['public']['Tables']['relics']['Row']

interface RelicsCatalogProps {
  initialRelics: Relic[]
}

export function RelicsCatalog({ initialRelics }: RelicsCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [tierFilter, setTierFilter] = useState<string>('all')
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('all')

  const filteredRelics = useMemo(() => {
    return initialRelics.filter((relic) => {
      const matchesSearch = relic.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase())

      const matchesTier = tierFilter === 'all' || relic.tier === tierFilter

      const matchesAvailability =
        availabilityFilter === 'all' || relic.availability === availabilityFilter

      return matchesSearch && matchesTier && matchesAvailability
    })
  }, [initialRelics, searchQuery, tierFilter, availabilityFilter])

  return (
    <div>
      {/* Filters */}
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search relics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={tierFilter} onValueChange={setTierFilter}>
          <SelectTrigger>
            <SelectValue placeholder="All tiers" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All tiers</SelectItem>
            <SelectItem value="entry">Entry Tier</SelectItem>
            <SelectItem value="collector">Collector Tier</SelectItem>
          </SelectContent>
        </Select>

        <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
          <SelectTrigger>
            <SelectValue placeholder="All availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All availability</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="on_hold">On Hold</SelectItem>
            <SelectItem value="sold">Sold</SelectItem>
            <SelectItem value="exhibit_only">Exhibit Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results count */}
      <div className="mb-6 text-sm text-muted-foreground">
        {filteredRelics.length} {filteredRelics.length === 1 ? 'relic' : 'relics'}
      </div>

      {/* Grid */}
      {filteredRelics.length === 0 ? (
        <div className="rounded-sm border p-12 text-center">
          <p className="text-muted-foreground">No relics found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRelics.map((relic) => (
            <Link
              key={relic.id}
              href={`/relics/${relic.slug}`}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                <Image
                  src={relic.images[0].url}
                  alt={relic.images[0].alt}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                {relic.featured && (
                  <div className="absolute left-3 top-3 rounded-sm bg-foreground px-2 py-1 text-xs font-medium text-background">
                    Featured
                  </div>
                )}
              </div>

              <div className="mt-4">
                <h3 className="text-xl font-semibold group-hover:underline">
                  {relic.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {relic.relic_statement}
                </p>
                <div className="mt-3 flex items-center gap-3 text-sm">
                  <span className="font-medium">
                    {relic.tier === 'collector' ? 'Collector' : 'Entry'}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span
                    className={
                      relic.availability === 'available'
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                    }
                  >
                    {relic.availability === 'available' && 'Available'}
                    {relic.availability === 'on_hold' && 'On Hold'}
                    {relic.availability === 'sold' && 'Sold'}
                    {relic.availability === 'exhibit_only' && 'Exhibit Only'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
