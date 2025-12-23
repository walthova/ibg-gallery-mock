import Link from 'next/link'
import { ShapeRow } from '@/components/shapes'

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4">
              <ShapeRow />
            </div>
            <p className="text-sm font-semibold">IBG Collection</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Fashion preserved as future history.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Navigate</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/relics"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Optic Relics
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/galleries"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Gallery Partnerships
                </Link>
              </li>
              <li>
                <Link
                  href="/press"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Press Kit
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Connect</h3>
            <p className="text-sm text-muted-foreground">Los Angeles, CA</p>
            <p className="mt-2 text-sm text-muted-foreground">
              contact@ibg-collection.com
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <Link
                href="/legal/privacy"
                className="block text-muted-foreground transition-colors hover:text-foreground"
              >
                Privacy Policy
              </Link>
              <Link
                href="/legal/terms"
                className="block text-muted-foreground transition-colors hover:text-foreground"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} IBG Collection. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
