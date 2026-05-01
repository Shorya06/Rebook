import Link from 'next/link'
import { Mail, BookMarked, Twitter, Instagram, Github, ArrowRight } from 'lucide-react'

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t border-border/50"
      style={{ background: 'linear-gradient(180deg, var(--background) 0%, oklch(0.14 0.015 52) 100%)' }}
    >
      {/* Subtle bookshelf texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: 'url(/bookshelf-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center top' }}
        aria-hidden="true"
      />
      {/* Top gradient fade */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(212,168,83,0.4), transparent)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">

          {/* Brand column — wider */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform"
                style={{
                  background: 'linear-gradient(135deg, #8b6914 0%, #d4a853 100%)',
                  boxShadow: '0 4px 12px rgba(212,168,83,0.3)',
                }}
              >
                <BookMarked className="w-4 h-4 text-white" />
              </div>
              <span
                className="font-serif font-black text-xl"
              >
                <span className="gold-text">Re</span>
                <span className="text-foreground">book</span>
              </span>
            </Link>

            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
              Give books a second life. Join our community of readers, students, and educators building a more sustainable world through shared knowledge.
            </p>

            {/* Newsletter mini */}
            <div className="flex gap-2">
              <div className="flex items-center gap-2 bg-secondary/50 rounded-xl border border-border/60 px-3 py-2 flex-1">
                <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 outline-none w-full"
                />
              </div>
              <button
                className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 hover:scale-105 flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #8b6914, #d4a853)', color: 'white' }}
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: 'Platform',
              links: [
                { label: 'Browse Books', href: '/browse' },
                { label: 'Sell Books', href: '/sell' },
                { label: 'Donate Books', href: '/donate' },
                { label: 'Exchange Books', href: '/exchange' },
                { label: 'Add a Listing', href: '/add-book' },
              ],
            },
            {
              title: 'Company',
              links: [
                { label: 'About Us', href: '#' },
                { label: 'How It Works', href: '#' },
                { label: 'Community', href: '#' },
                { label: 'Impact Report', href: '#' },
              ],
            },
            {
              title: 'Support',
              links: [
                { label: 'Help Center', href: '#' },
                { label: 'Safety Tips', href: '#' },
                { label: 'Privacy Policy', href: '#' },
                { label: 'Terms of Service', href: '#' },
              ],
            },
          ].map(({ title, links }) => (
            <div key={title}>
              <h3
                className="font-serif font-bold text-foreground mb-4 text-sm tracking-wide"
              >
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-muted-foreground text-sm hover:text-primary transition-colors duration-200 hover:translate-x-0.5 inline-block"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="border-t border-border/40 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Rebook. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-1">
            {[
              { icon: Twitter, href: '#', label: 'Twitter' },
              { icon: Instagram, href: '#', label: 'Instagram' },
              { icon: Github, href: '#', label: 'GitHub' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="p-2.5 rounded-xl hover:bg-secondary/60 text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Gold divider line */}
          <div
            className="hidden md:block h-4 w-px mx-2"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(212,168,83,0.4), transparent)' }}
            aria-hidden="true"
          />

          <div className="flex items-center gap-4 text-xs text-muted-foreground/60">
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <span>·</span>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <span>·</span>
            <Link href="#" className="hover:text-primary transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
