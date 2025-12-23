-- Create relics table
CREATE TABLE IF NOT EXISTS relics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  tier TEXT NOT NULL CHECK (tier IN ('entry', 'collector')),
  availability TEXT NOT NULL CHECK (availability IN ('available', 'on_hold', 'sold', 'exhibit_only')),
  price_display TEXT,
  dimensions TEXT NOT NULL,
  materials TEXT NOT NULL,
  year INTEGER,
  description TEXT NOT NULL,
  relic_statement TEXT NOT NULL,
  story TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}'::TEXT[],
  featured BOOLEAN DEFAULT FALSE,
  images JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('collector', 'gallery', 'general', 'viewing')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  relic_slug TEXT,
  budget_range TEXT,
  city TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_relics_slug ON relics(slug);
CREATE INDEX IF NOT EXISTS idx_relics_tier ON relics(tier);
CREATE INDEX IF NOT EXISTS idx_relics_availability ON relics(availability);
CREATE INDEX IF NOT EXISTS idx_relics_featured ON relics(featured);
CREATE INDEX IF NOT EXISTS idx_relics_tags ON relics USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_inquiries_type ON inquiries(type);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at);
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON waitlist(email);

-- Enable Row Level Security
ALTER TABLE relics ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access to relics
CREATE POLICY "Allow public read access to relics"
  ON relics FOR SELECT
  USING (true);

-- Create policies for authenticated inserts on inquiries
CREATE POLICY "Allow anonymous insert on inquiries"
  ON inquiries FOR INSERT
  WITH CHECK (true);

-- Create policies for authenticated inserts on waitlist
CREATE POLICY "Allow anonymous insert on waitlist"
  ON waitlist FOR INSERT
  WITH CHECK (true);
