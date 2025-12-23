import { createClient } from '@supabase/supabase-js'
import type { Database } from '../lib/supabase/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables')
  process.exit(1)
}

const supabase = createClient<Database>(supabaseUrl, supabaseKey)

const relicsData: Database['public']['Tables']['relics']['Insert'][] = [
  {
    slug: 'threshold-of-light',
    title: 'Threshold of Light',
    tier: 'collector',
    availability: 'available',
    price_display: 'Upon inquiry',
    dimensions: '36" × 48" × 2.5"',
    materials: 'Vintage denim, museum glass, white oak frame, archival mount',
    year: 2023,
    description:
      'A preserved denim jacket from the early 2000s streetwear era, suspended in a floating frame. The garment captures the intersection of utility and identity.',
    relic_statement:
      'Clothing as artifact. Memory held in thread and grain.',
    story:
      'This piece originated from a collection discovered in Little Rock, Arkansas. The jacket was worn during a pivotal cultural moment, now frozen in time. Each frayed edge and faded patch tells a story of movement, community, and transformation. Presented as a relic, it invites contemplation on the objects we carry and the histories they preserve.',
    tags: ['light', 'threshold', 'archive', 'unity'],
    featured: true,
    images: [
      {
        url: '/images/relics/threshold-of-light-1.jpg',
        alt: 'Threshold of Light - front view in white oak frame',
      },
      {
        url: '/images/relics/threshold-of-light-2.jpg',
        alt: 'Threshold of Light - detail of denim texture',
      },
      {
        url: '/images/relics/threshold-of-light-3.jpg',
        alt: 'Threshold of Light - installation view',
      },
    ],
  },
  {
    slug: 'geometry-of-motion',
    title: 'Geometry of Motion',
    tier: 'collector',
    availability: 'on_hold',
    price_display: 'Upon inquiry',
    dimensions: '30" × 40" × 2.5"',
    materials:
      'Vintage athletic wear, low-iron glass, powder-coated steel frame',
    year: 2023,
    description:
      'A vintage track jacket preserved within a minimal steel frame. The geometric patterns speak to movement frozen in perpetuity.',
    relic_statement: 'Form follows motion. Pattern holds time.',
    story:
      'Discovered in Los Angeles, this track jacket represents the golden age of athletic aesthetic meeting street culture. The bold geometric patterns and color blocking are signatures of an era when sportswear became a canvas for identity. Now presented as a wall-mounted sculpture, it exists between fashion artifact and contemporary art object.',
    tags: ['geometry', 'relic', 'unity', 'shadow'],
    featured: true,
    images: [
      {
        url: '/images/relics/geometry-of-motion-1.jpg',
        alt: 'Geometry of Motion - front view',
      },
      {
        url: '/images/relics/geometry-of-motion-2.jpg',
        alt: 'Geometry of Motion - pattern detail',
      },
      {
        url: '/images/relics/geometry-of-motion-3.jpg',
        alt: 'Geometry of Motion - side profile showing frame depth',
      },
    ],
  },
  {
    slug: 'ocean-archive',
    title: 'Ocean Archive',
    tier: 'entry',
    availability: 'available',
    price_display: '$1,200',
    dimensions: '24" × 32" × 2"',
    materials: 'Vintage cotton tee, acrylic glazing, birch frame',
    year: 2024,
    description:
      'A faded ocean-themed graphic tee from the 1990s, mounted in a simple birch frame. Subtle color shifts and wear patterns create unintentional abstract compositions.',
    relic_statement: 'Fade as form. Memory in pigment.',
    story:
      'This t-shirt was part of a batch of vintage finds sourced from coastal California. The oceanic graphics have faded unevenly over decades, creating gradients and textures that feel more like watercolor paintings than printed fabric. It represents the beauty found in degradation and the poetry of everyday objects elevated to art.',
    tags: ['ocean', 'archive', 'light', 'relic'],
    featured: false,
    images: [
      {
        url: '/images/relics/ocean-archive-1.jpg',
        alt: 'Ocean Archive - full view',
      },
      {
        url: '/images/relics/ocean-archive-2.jpg',
        alt: 'Ocean Archive - faded graphic detail',
      },
      {
        url: '/images/relics/ocean-archive-3.jpg',
        alt: 'Ocean Archive - texture closeup',
      },
    ],
  },
  {
    slug: 'stone-and-shadow',
    title: 'Stone and Shadow',
    tier: 'collector',
    availability: 'available',
    price_display: 'Upon inquiry',
    dimensions: '42" × 54" × 3"',
    materials:
      'Vintage military field jacket, anti-reflective glass, blackened steel frame',
    year: 2023,
    description:
      'A military surplus jacket from the 1980s, presented in a deep shadow box frame. The muted earth tones and utilitarian design speak to function refined by time.',
    relic_statement: 'Utility as sculpture. Function transcends purpose.',
    story:
      'Sourced from a military surplus depot, this field jacket carries the weight of its original purpose while being liberated from it. The heavy canvas, reinforced stitching, and precise pockets are engineering solutions now appreciated purely for their form. Mounted in a blackened steel frame, it becomes a meditation on durability, design, and the transformation of the ordinary into the iconic.',
    tags: ['stone', 'shadow', 'archive', 'geometry'],
    featured: true,
    images: [
      {
        url: '/images/relics/stone-and-shadow-1.jpg',
        alt: 'Stone and Shadow - front view in blackened frame',
      },
      {
        url: '/images/relics/stone-and-shadow-2.jpg',
        alt: 'Stone and Shadow - detail of canvas texture',
      },
      {
        url: '/images/relics/stone-and-shadow-3.jpg',
        alt: 'Stone and Shadow - pocket detail',
      },
    ],
  },
  {
    slug: 'gold-hour-archive',
    title: 'Gold Hour Archive',
    tier: 'entry',
    availability: 'available',
    price_display: '$950',
    dimensions: '20" × 28" × 2"',
    materials: 'Vintage gold-toned hoodie fragment, UV glass, maple frame',
    year: 2024,
    description:
      'A section of a vintage gold hoodie preserved in a clean maple frame. The warm metallic sheen catches light like a painting.',
    relic_statement: 'Light held in fabric. Time suspended in gold.',
    story:
      'This piece is a fragment rather than a complete garment, focusing attention on texture, color, and materiality. The gold fabric, likely from the early 2000s, has a unique synthetic sheen that shifts with viewing angle. By isolating a portion, the work invites close looking and reveals the garment as pure surface and light.',
    tags: ['gold', 'light', 'archive', 'threshold'],
    featured: false,
    images: [
      {
        url: '/images/relics/gold-hour-archive-1.jpg',
        alt: 'Gold Hour Archive - full view',
      },
      {
        url: '/images/relics/gold-hour-archive-2.jpg',
        alt: 'Gold Hour Archive - light reflection detail',
      },
      {
        url: '/images/relics/gold-hour-archive-3.jpg',
        alt: 'Gold Hour Archive - weave pattern',
      },
    ],
  },
  {
    slug: 'unity-vest',
    title: 'Unity Vest',
    tier: 'entry',
    availability: 'sold',
    price_display: null,
    dimensions: '28" × 36" × 2"',
    materials: 'Vintage puffer vest, standard glass, ash frame',
    year: 2023,
    description:
      'A vibrant puffer vest from the 1990s outdoor wear boom, preserved in a neutral ash frame. Bold color blocking creates an almost totemic presence.',
    relic_statement: 'Color as language. Form as unity.',
    story:
      'This vest represents a moment when outdoor gear entered mainstream fashion, bringing technical fabrics and bold aesthetics to everyday wear. The quilted construction and saturated colors are preserved here not for warmth, but as a study in form and cultural memory. The piece has found a permanent home with a collector in San Francisco.',
    tags: ['unity', 'geometry', 'relic', 'threshold'],
    featured: false,
    images: [
      {
        url: '/images/relics/unity-vest-1.jpg',
        alt: 'Unity Vest - full frontal view',
      },
      {
        url: '/images/relics/unity-vest-2.jpg',
        alt: 'Unity Vest - quilting detail',
      },
      {
        url: '/images/relics/unity-vest-3.jpg',
        alt: 'Unity Vest - color block study',
      },
    ],
  },
  {
    slug: 'threshold-study-002',
    title: 'Threshold Study 002',
    tier: 'entry',
    availability: 'available',
    price_display: '$1,100',
    dimensions: '22" × 30" × 2"',
    materials: 'Vintage graphic tee, museum glass, walnut frame',
    year: 2024,
    description:
      'Part of the Threshold Study series. A vintage band tee with sun-faded graphics creating abstract compositions through natural degradation.',
    relic_statement: 'Wear as abstraction. Age as artist.',
    story:
      'The Threshold Studies focus on garments at the edge of legibility. This concert tee has been worn and washed so many times that the original graphics have become ghostly impressions. What remains is a study in texture, faded color, and the beauty of impermanence. Each piece in this series asks viewers to find meaning in what is barely there.',
    tags: ['threshold', 'light', 'shadow', 'archive'],
    featured: false,
    images: [
      {
        url: '/images/relics/threshold-study-002-1.jpg',
        alt: 'Threshold Study 002 - full view',
      },
      {
        url: '/images/relics/threshold-study-002-2.jpg',
        alt: 'Threshold Study 002 - faded graphic detail',
      },
      {
        url: '/images/relics/threshold-study-002-3.jpg',
        alt: 'Threshold Study 002 - fabric grain',
      },
    ],
  },
  {
    slug: 'relic-of-velocity',
    title: 'Relic of Velocity',
    tier: 'collector',
    availability: 'exhibit_only',
    price_display: 'Not for sale',
    dimensions: '38" × 50" × 3"',
    materials:
      'Vintage racing jacket, anti-reflective glass, brushed aluminum frame',
    year: 2023,
    description:
      'A motorsport-inspired jacket from the 1990s, mounted in a floating frame. Sponsor patches and racing stripes become a study in graphic design and cultural signifiers.',
    relic_statement: 'Speed arrested. Motion held eternal.',
    story:
      'This racing jacket represents an era of maximalist branding and bold graphic identity. Every patch, stripe, and logo is a time capsule of corporate aesthetics and sporting culture. Preserved in a floating mount, the jacket is both tribute and critique, celebrating its visual power while questioning the consumption and identity tied to such objects. Currently part of a traveling exhibition.',
    tags: ['relic', 'geometry', 'shadow', 'unity'],
    featured: false,
    images: [
      {
        url: '/images/relics/relic-of-velocity-1.jpg',
        alt: 'Relic of Velocity - full view',
      },
      {
        url: '/images/relics/relic-of-velocity-2.jpg',
        alt: 'Relic of Velocity - sponsor patch detail',
      },
      {
        url: '/images/relics/relic-of-velocity-3.jpg',
        alt: 'Relic of Velocity - racing stripe composition',
      },
    ],
  },
]

async function seed() {
  console.log('Starting seed process...')

  // Check if relics already exist
  const { data: existingRelics, error: checkError } = await supabase
    .from('relics')
    .select('id')
    .limit(1)

  if (checkError) {
    console.error('Error checking existing relics:', checkError)
    process.exit(1)
  }

  if (existingRelics && existingRelics.length > 0) {
    console.log('Relics already exist. Skipping seed.')
    console.log('To re-seed, manually delete existing relics from Supabase.')
    process.exit(0)
  }

  // Insert relics
  const { data, error } = await supabase.from('relics').insert(relicsData).select()

  if (error) {
    console.error('Error seeding relics:', error)
    process.exit(1)
  }

  console.log(`Successfully seeded ${data?.length || 0} relics`)
  console.log('Seed complete')
}

seed()
