import { createServerClient } from '@/lib/supabase/server'
import { RelicsCatalog } from '@/components/relics-catalog'

export const metadata = {
  title: 'Optic Relics | IBG Collection',
  description: 'Browse the complete collection of framed garments treated as art objects.',
}

export default async function RelicsPage() {
  const supabase = createServerClient()
  const { data: relics } = await supabase
    .from('relics')
    .select('*')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Optic Relics</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Fashion as artifact. Memory held in thread and grain.
        </p>
      </div>

      <RelicsCatalog initialRelics={relics || []} />
    </div>
  )
}
