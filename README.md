# IBG Collection

A production-ready MVP website for IBG Collection that presents Optic Relics (framed garments as art objects) in a premium gallery experience.

## Tech Stack

- **Next.js 14+** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **React Three Fiber** for 3D hero scene
- **Supabase** for database and authentication
- **Zod** for validation
- **React Hook Form** for form handling
- **Vercel** deployment ready

## Features

- Cinematic 3D hero scene with fallback for non-WebGL browsers
- Full relic catalog with search and filters
- Individual relic detail pages with image galleries
- Multiple inquiry forms (general, viewing, gallery partnership)
- Waitlist subscription
- SEO optimized with metadata, sitemap, and OG images
- Fully accessible with keyboard navigation and reduced motion support
- Mobile responsive design
- Premium gallery aesthetic with triangle, circle, square motif

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier works)

### Installation

1. **Clone and install dependencies**

```bash
npm install
```

2. **Set up Supabase**

Create a new Supabase project at [supabase.com](https://supabase.com)

3. **Configure environment variables**

Copy the example env file:

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find these in your Supabase project settings under API.

### Database Setup

1. **Run the migration**

In your Supabase SQL editor, run the migration file:

```bash
# Copy the contents of supabase/migrations/001_initial_schema.sql
# Paste into Supabase SQL Editor and run
```

This creates the three tables: `relics`, `inquiries`, and `waitlist`.

2. **Seed the database**

Run the seed script to populate initial relics:

```bash
npm run seed
```

This will insert 8 relics with placeholder images.

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── actions.ts         # Server actions for forms
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── relics/            # Relics pages
│   ├── about/             # About page
│   ├── galleries/         # Gallery partnerships
│   ├── press/             # Press kit
│   ├── viewing/           # Book a viewing
│   ├── contact/           # Contact page
│   ├── legal/             # Legal pages
│   └── api/og/            # OG image generation
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── forms/            # Form components
│   ├── three/            # React Three Fiber components
│   ├── navbar.tsx        # Navigation
│   ├── footer.tsx        # Footer
│   └── shapes.tsx        # Shape motif components
├── lib/                   # Utilities
│   ├── supabase/         # Supabase client & types
│   ├── utils.ts          # Helper functions
│   ├── validations.ts    # Zod schemas
│   ├── analytics.ts      # Analytics wrapper
│   └── env.ts            # Environment validation
├── public/               # Static assets
│   └── images/relics/    # Relic placeholder images
├── scripts/              # Utility scripts
│   └── seed.ts           # Database seeding
└── supabase/             # Supabase files
    └── migrations/       # SQL migrations
```

## Pages

- **/** - Home with 3D hero, manifesto, featured relics, collection tiers
- **/relics** - Full catalog with filters and search
- **/relics/[slug]** - Individual relic detail page
- **/about** - Brand story and philosophy
- **/galleries** - Gallery partnership information and inquiry form
- **/press** - Press kit with brand facts and downloads
- **/viewing** - Book a viewing form
- **/contact** - General inquiry form
- **/legal/privacy** - Privacy policy
- **/legal/terms** - Terms of service

## Database Schema

### relics

- Stores all relic artwork data
- Fields: title, slug, tier, availability, dimensions, materials, images, etc.
- RLS enabled with public read access

### inquiries

- Stores all form submissions
- Types: collector, gallery, general, viewing
- RLS enabled with anonymous insert

### waitlist

- Email collection for updates
- Unique email constraint
- RLS enabled with anonymous insert

## Forms

All forms include:
- Client-side validation with Zod
- Server-side processing with server actions
- Honeypot spam protection
- Premium success states
- Inline error messages

## 3D Hero Scene

- Built with React Three Fiber
- Features floating frames in gallery space
- Automatic rotation with orbit controls
- Graceful fallback for:
  - Non-WebGL browsers
  - Users with prefers-reduced-motion
- Dynamically loaded to avoid blocking LCP

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

The site is optimized for Vercel with:
- Automatic edge caching
- Image optimization
- Server-side rendering where needed

### Other Platforms

The site can be deployed to any platform that supports Next.js 14+:
- Netlify
- Railway
- Digital Ocean App Platform

Just ensure you set the environment variables.

## SEO

- Metadata for all pages
- Open Graph images
- Dynamic sitemap.xml
- robots.txt
- Structured data ready

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Focus visible states
- Reduced motion support
- Proper heading hierarchy
- Alt text for all images

## Performance

- Dynamic imports for heavy components
- Image optimization with next/image
- Minimal client-side JavaScript
- Server components where possible
- Lazy loading for images

## Brand Guidelines

- **Motif**: Triangle, Circle, Square
- **Palette**: Gallery white, deep charcoal, warm neutral accent
- **Typography**: Clean hierarchy with generous whitespace
- **Tone**: Elevated, minimal, intentional

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with relics

## Environment Variables

Required:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key

Optional:
- `NEXT_PUBLIC_ANALYTICS_ID` - Analytics tracking ID

## License

All rights reserved. IBG Collection.

## Support

For questions or issues, contact: contact@ibg-collection.com
