export const metadata = {
  title: 'Privacy Policy | IBG Collection',
  description: 'Privacy policy for IBG Collection.',
}

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">Privacy Policy</h1>

        <div className="prose prose-neutral max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm">Last updated: {new Date().toLocaleDateString()}</p>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Information We Collect
            </h2>
            <p>
              We collect information you provide directly to us, including name, email
              address, phone number, and any other information you choose to provide when
              you submit inquiries, join our waitlist, or request viewings.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-inside list-disc space-y-1">
              <li>Respond to your inquiries and requests</li>
              <li>Send you updates about new works and exhibitions</li>
              <li>Maintain and improve our services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">
              Information Sharing
            </h2>
            <p>
              We do not sell, trade, or otherwise transfer your personal information to
              third parties. We may share information with service providers who assist us
              in operating our website and conducting our business.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect
              your personal information against unauthorized access, alteration,
              disclosure, or destruction.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">Your Rights</h2>
            <p>
              You have the right to access, correct, or delete your personal information.
              To exercise these rights, please contact us at privacy@ibg-collection.com.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-foreground">Contact</h2>
            <p>
              For questions about this privacy policy, please contact us at
              privacy@ibg-collection.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
