'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ShapeRow } from '@/components/shapes'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/relics', label: 'Relics' },
  { href: '/about', label: 'About' },
  { href: '/galleries', label: 'Galleries' },
  { href: '/press', label: 'Press' },
  { href: '/viewing', label: 'Book a Viewing' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-lg font-semibold tracking-tight transition-opacity hover:opacity-70"
          >
            <ShapeRow />
            <span>IBG Collection</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-muted-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact">
              <Button size="sm">Inquire</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            'overflow-hidden transition-all duration-300 md:hidden',
            isOpen ? 'max-h-96 pb-4' : 'max-h-0'
          )}
        >
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-muted-foreground"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              <Button size="sm" className="w-full">
                Inquire
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
