export const metadata = {
  title: 'Terms of Service | IBG Collection',
  description: 'Terms of service for IBG Collection.',
}

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">Terms of Service</h1>

        <div className="prose prose-neutral max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm">Last updated: {new Date().toLocaleDateString()}</p>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Acceptance of Terms
            </h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by the
              terms and conditions of this agreement.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">Use of Website</h2>
            <p>
              This website is provided for informational purposes regarding IBG Collection
              works, exhibitions, and services. You may not use this site for any unlawful
              purpose or in any way that could damage or impair the site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Intellectual Property
            </h2>
            <p>
              All content on this website, including but not limited to images, text, and
              designs, is the property of IBG Collection and is protected by copyright
              laws. Unauthorized use is prohibited.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Work Availability
            </h2>
            <p>
              All works displayed on this site are subject to prior sale. Pricing and
              availability are subject to change without notice. Inquiries do not
              constitute a commitment to purchase or sell.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Limitation of Liability
            </h2>
            <p>
              IBG Collection shall not be liable for any indirect, incidental, or
              consequential damages arising out of the use or inability to use this
              website.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Changes to Terms
            </h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use of the
              site constitutes acceptance of modified terms.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">Contact</h2>
            <p>
              For questions about these terms, please contact us at legal@ibg-collection.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
