export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      relics: {
        Row: {
          id: string
          slug: string
          title: string
          tier: 'entry' | 'collector'
          availability: 'available' | 'on_hold' | 'sold' | 'exhibit_only'
          price_display: string | null
          dimensions: string
          materials: string
          year: number | null
          description: string
          relic_statement: string
          story: string
          tags: string[]
          featured: boolean
          images: RelicImage[]
          created_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          tier: 'entry' | 'collector'
          availability: 'available' | 'on_hold' | 'sold' | 'exhibit_only'
          price_display?: string | null
          dimensions: string
          materials: string
          year?: number | null
          description: string
          relic_statement: string
          story: string
          tags?: string[]
          featured?: boolean
          images: RelicImage[]
          created_at?: string
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          tier?: 'entry' | 'collector'
          availability?: 'available' | 'on_hold' | 'sold' | 'exhibit_only'
          price_display?: string | null
          dimensions?: string
          materials?: string
          year?: number | null
          description?: string
          relic_statement?: string
          story?: string
          tags?: string[]
          featured?: boolean
          images?: RelicImage[]
          created_at?: string
        }
      }
      inquiries: {
        Row: {
          id: string
          type: 'collector' | 'gallery' | 'general' | 'viewing'
          name: string
          email: string
          phone: string | null
          message: string
          relic_slug: string | null
          budget_range: string | null
          city: string | null
          created_at: string
        }
        Insert: {
          id?: string
          type: 'collector' | 'gallery' | 'general' | 'viewing'
          name: string
          email: string
          phone?: string | null
          message: string
          relic_slug?: string | null
          budget_range?: string | null
          city?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          type?: 'collector' | 'gallery' | 'general' | 'viewing'
          name?: string
          email?: string
          phone?: string | null
          message?: string
          relic_slug?: string | null
          budget_range?: string | null
          city?: string | null
          created_at?: string
        }
      }
      waitlist: {
        Row: {
          id: string
          email: string
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          created_at?: string
        }
      }
    }
  }
}

export interface RelicImage {
  url: string
  alt: string
}
