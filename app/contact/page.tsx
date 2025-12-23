import { ShapeRow } from '@/components/shapes'
import { ContactForm } from '@/components/forms/contact-form'

export const metadata = {
  title: 'Contact | IBG Collection',
  description: 'Get in touch with IBG Collection for inquiries, commissions, and partnerships.',
}

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <ShapeRow className="mb-6" />
        <h1 className="mb-8 text-4xl font-bold tracking-tight md:text-6xl">Contact</h1>

        <div className="mb-12">
          <p className="text-xl leading-relaxed text-muted-foreground">
            For inquiries about works, commissions, or partnerships, please use the form
            below or contact us directly.
          </p>
        </div>

        <div className="mb-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-sm border p-6">
            <h3 className="mb-2 font-semibold">Email</h3>
            <p className="text-sm text-muted-foreground">contact@ibg-collection.com</p>
          </div>
          <div className="rounded-sm border p-6">
            <h3 className="mb-2 font-semibold">Location</h3>
            <p className="text-sm text-muted-foreground">Los Angeles, California</p>
          </div>
        </div>

        <div className="rounded-sm border bg-accent/30 p-8">
          <h2 className="mb-6 text-2xl font-semibold">Send an Inquiry</h2>
          <ContactForm />
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>We typically respond within 24 to 48 hours.</p>
        </div>
      </div>
    </div>
  )
}
