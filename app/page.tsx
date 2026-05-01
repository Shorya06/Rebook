import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BookOpen, Gift, Shuffle, ShoppingCart, TrendingUp, Users, Award, Leaf, Star, ArrowRight, Sparkles } from 'lucide-react'

export default function Home() {
  const featuredBooks = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      condition: 'Like New',
      price: 8.99,
      color: 'from-amber-900/80 to-amber-700/60',
      accent: '#d4a853',
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      condition: 'Good',
      price: 6.99,
      color: 'from-stone-800/80 to-stone-600/60',
      accent: '#a08060',
    },
    {
      id: 3,
      title: '1984',
      author: 'George Orwell',
      condition: 'Like New',
      price: 9.99,
      color: 'from-slate-900/80 to-slate-700/60',
      accent: '#8090b0',
    },
    {
      id: 4,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      condition: 'Good',
      price: 7.99,
      color: 'from-rose-900/70 to-rose-700/50',
      accent: '#c08870',
    },
  ]

  const features = [
    {
      icon: ShoppingCart,
      title: 'Buy Books',
      desc: 'Browse thousands of books from fellow readers at unbeatable prices',
      href: '/browse',
      label: 'Browse Now',
      gradient: 'from-amber-500/20 to-amber-700/10',
      border: 'border-amber-500/20',
    },
    {
      icon: TrendingUp,
      title: 'Sell Books',
      desc: 'Earn money by listing books you no longer need in minutes',
      href: '/sell',
      label: 'Start Selling',
      gradient: 'from-stone-500/20 to-stone-700/10',
      border: 'border-stone-500/20',
    },
    {
      icon: Gift,
      title: 'Donate Books',
      desc: 'Give your books new life by donating to those who need them',
      href: '/donate',
      label: 'Donate Now',
      gradient: 'from-amber-400/20 to-amber-600/10',
      border: 'border-amber-400/20',
    },
    {
      icon: Shuffle,
      title: 'Exchange Books',
      desc: 'Swap books with other members — trade what you have for what you want',
      href: '/exchange',
      label: 'Start Swapping',
      gradient: 'from-stone-400/20 to-stone-600/10',
      border: 'border-stone-400/20',
    },
  ]

  return (
    <div className="flex-1 overflow-hidden">

      {/* ═══════════════════════════════════════════
          HERO — Cinematic Library Scene
      ═══════════════════════════════════════════ */}
      <section className="hero-section">
        {/* Parallax background */}
        <div className="hero-bg" aria-hidden="true" />
        {/* Dark overlay */}
        <div className="hero-overlay" aria-hidden="true" />
        {/* Vignette */}
        <div className="hero-vignette" aria-hidden="true" />
        {/* Light rays */}
        <div className="light-rays" aria-hidden="true" />

        {/* Floating particles */}
        <div aria-hidden="true">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${10 + i * 12}%`,
                width: `${2 + (i % 3)}px`,
                height: `${2 + (i % 3)}px`,
                animationDuration: `${15 + i * 4}s`,
                animationDelay: `${i * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div
              className="inline-flex items-center gap-2 glass-warm rounded-full px-4 py-2 mb-8 animate-fade-in"
              style={{ animationDelay: '0.1s', opacity: 0 }}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-amber-200/90 text-xs font-semibold tracking-widest uppercase">
                Premium Book Marketplace
              </span>
            </div>

            {/* Main heading */}
            <h1
              className="hero-title text-5xl md:text-6xl lg:text-7xl text-white mb-6 animate-fade-up"
              style={{ animationDelay: '0.2s', opacity: 0 }}
            >
              Give Books{' '}
              <span className="gold-text italic">a Second</span>
              <br />
              <span className="gold-text">Life</span>
            </h1>

            {/* Subtitle */}
            <p
              className="text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-xl animate-fade-up"
              style={{ animationDelay: '0.4s', opacity: 0 }}
            >
              A community-driven marketplace where readers buy, sell, donate, and exchange
              books. Sustainable reading for students, educators, and bibliophiles.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-up"
              style={{ animationDelay: '0.55s', opacity: 0 }}
            >
              <Button
                asChild
                size="lg"
                className="bg-amber-600 hover:bg-amber-500 text-white font-semibold h-14 px-8 text-base rounded-xl shadow-lg shadow-amber-900/40 hover:shadow-amber-700/50 transition-all duration-300 hover:scale-[1.03]"
              >
                <Link href="/browse">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Explore Library
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm h-14 px-8 text-base rounded-xl font-semibold transition-all duration-300 hover:scale-[1.03]"
              >
                <Link href="/add-book">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  List a Book
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-3 gap-6 animate-fade-up"
              style={{ animationDelay: '0.7s', opacity: 0 }}
            >
              {[
                { val: '50K+', label: 'Active Members' },
                { val: '500K+', label: 'Books Listed' },
                { val: '2M+', label: 'Books Reused' },
              ].map(({ val, label }) => (
                <div key={label} className="glass-dark rounded-2xl px-4 py-5 text-center">
                  <p className="text-2xl md:text-3xl font-bold gold-text serif-heading mb-1">{val}</p>
                  <p className="text-white/50 text-xs font-medium uppercase tracking-wide">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to top, var(--background), transparent)' }}
          aria-hidden="true"
        />
      </section>

      {/* ═══════════════════════════════════════════
          HOW IT WORKS — Feature Cards
      ═══════════════════════════════════════════ */}
      <section className="relative py-24 bookshelf-bg">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Platform</p>
            <h2 className="serif-heading text-4xl md:text-5xl text-foreground mb-4">
              How Rebook Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Four ways to engage with the world's most vibrant book community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => {
              const Icon = feat.icon
              return (
                <Link
                  key={feat.title}
                  href={feat.href}
                  className={`
                    group relative rounded-2xl p-8 border ${feat.border}
                    bg-gradient-to-br ${feat.gradient}
                    backdrop-blur-sm
                    hover:shadow-xl hover:shadow-black/10
                    hover:-translate-y-2
                    transition-all duration-400
                    gold-glow-hover
                  `}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-primary/15 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/25 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="serif-heading text-xl text-foreground font-bold mb-3">{feat.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{feat.desc}</p>
                  <div className="flex items-center gap-1 text-primary text-sm font-semibold group-hover:gap-3 transition-all">
                    {feat.label}
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURED BOOKS — Premium Cards
      ═══════════════════════════════════════════ */}
      <section className="relative py-24 overflow-hidden">
        {/* Subtle ambient background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(212,168,83,0.06) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Trending</p>
              <h2 className="serif-heading text-4xl md:text-5xl text-foreground">Popular Listings</h2>
              <p className="text-muted-foreground mt-2">Books trending in the community this week</p>
            </div>
            <Link
              href="/browse"
              className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book, i) => (
              <Link
                key={book.id}
                href="/browse"
                className="book-card-premium group block"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="relative rounded-2xl overflow-hidden bg-card border border-border shadow-lg hover:shadow-2xl transition-shadow duration-500">
                  {/* Book cover */}
                  <div className={`relative h-52 bg-gradient-to-br ${book.color} flex items-center justify-center overflow-hidden`}>
                    {/* Spine effect */}
                    <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/30" />
                    {/* Title on cover */}
                    <div className="text-center px-6 z-10">
                      <p
                        className="font-serif font-bold text-lg text-white leading-tight mb-1 drop-shadow-lg"
                      >
                        {book.title}
                      </p>
                      <p className="text-white/70 text-xs">{book.author}</p>
                    </div>
                    {/* Gloss effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 pointer-events-none" />
                    {/* Hover glow */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 70% 30%, ${book.accent}22, transparent 60%)`,
                      }}
                    />
                    {/* Condition badge */}
                    <div className="absolute top-3 right-3">
                      <span className="text-xs bg-black/40 backdrop-blur-sm text-white/90 px-2.5 py-1 rounded-full font-medium border border-white/10">
                        {book.condition}
                      </span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-5">
                    <h3 className="font-bold text-foreground mb-1 line-clamp-1 serif-heading text-base">{book.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{book.author}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span
                        className="text-xl font-black"
                        style={{ color: 'var(--primary)' }}
                      >
                        ${book.price}
                      </span>
                    </div>
                  </div>

                  {/* Bottom CTA */}
                  <div className="px-5 pb-5">
                    <div className="w-full text-center py-2.5 rounded-xl bg-primary/10 text-primary text-sm font-semibold group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      View Details
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          COMMUNITY IMPACT — Split Section
      ═══════════════════════════════════════════ */}
      <section className="relative py-24 overflow-hidden bookshelf-bg">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Impact</p>
              <h2 className="serif-heading text-4xl md:text-5xl text-foreground mb-8">
                Our Community Makes a Difference
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: Leaf,
                    title: 'Eco-Friendly',
                    desc: 'Every reused book saves paper, water, and reduces carbon emissions significantly',
                    color: 'text-green-600 dark:text-green-400',
                    bg: 'bg-green-500/10',
                  },
                  {
                    icon: Users,
                    title: 'Community Driven',
                    desc: 'Support local readers and build meaningful connections through the power of books',
                    color: 'text-primary',
                    bg: 'bg-primary/10',
                  },
                  {
                    icon: Award,
                    title: 'Trust & Safety',
                    desc: 'Verified seller reviews and secure transactions protect every community member',
                    color: 'text-amber-600 dark:text-amber-400',
                    bg: 'bg-amber-500/10',
                  },
                ].map(({ icon: Icon, title, desc, color, bg }) => (
                  <div key={title} className="flex gap-4 group">
                    <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1 serif-heading">{title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                asChild
                size="lg"
                className="mt-10 h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <Link href="/register">Join the Community</Link>
              </Button>
            </div>

            {/* Right — Impact Numbers */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: '2.5M', label: 'Books rescued from waste', icon: BookOpen },
                { val: '15K', label: 'Trees saved through reuse', icon: Leaf },
                { val: '$5M+', label: 'Saved by members', icon: TrendingUp },
                { val: '50K+', label: 'Active members worldwide', icon: Users },
              ].map(({ val, label, icon: Icon }, i) => (
                <div
                  key={label}
                  className={`
                    relative rounded-2xl p-6 border border-border
                    bg-card hover:bg-card/80
                    hover:-translate-y-1 hover:shadow-lg
                    transition-all duration-300
                    gold-glow-hover
                    ${i === 1 || i === 2 ? 'mt-4' : ''}
                  `}
                >
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-4xl font-black gold-text serif-heading mb-1">{val}</p>
                  <p className="text-muted-foreground text-sm leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TESTIMONIAL BANNER
      ═══════════════════════════════════════════ */}
      <section className="relative py-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1208 0%, #2d1f08 50%, #1a1208 100%)' }}>
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url(/bookshelf-bg.png)', backgroundSize: 'cover' }} aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <blockquote className="font-serif text-xl md:text-2xl text-white/90 italic font-light leading-relaxed mb-6">
            "Rebook transformed how I think about books. I've saved hundreds of dollars and discovered titles I never would have found otherwise. This community is truly special."
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center text-white font-bold text-sm">S</div>
            <div className="text-left">
              <p className="text-white font-semibold text-sm">Sarah Chen</p>
              <p className="text-white/50 text-xs">Literature Professor · Member since 2023</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA SECTION — Cinematic Background
      ═══════════════════════════════════════════ */}
      <section className="relative py-32 overflow-hidden cta-bg-section">
        {/* Overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(250,246,240,0.92) 0%, rgba(240,232,216,0.85) 100%)',
          }}
          aria-hidden="true"
        />
        <div className="dark:hidden absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(250,246,240,0.92) 0%, rgba(240,232,216,0.85) 100%)' }} aria-hidden="true" />
        <div className="hidden dark:block absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(18,10,4,0.9) 0%, rgba(30,18,5,0.85) 100%)' }} aria-hidden="true" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">Get Started Today</p>
          <h2 className="serif-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Ready to Begin<br />Your Journey?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Join thousands of passionate readers finding their next favorite book or giving their beloved titles a new home.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="h-14 px-10 bg-amber-700 hover:bg-amber-600 text-white text-base font-semibold rounded-xl shadow-xl shadow-amber-900/30 hover:shadow-amber-700/40 hover:scale-[1.03] transition-all duration-300"
            >
              <Link href="/browse">
                <BookOpen className="w-5 h-5 mr-2" />
                Start Browsing Books
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 px-10 text-base font-semibold rounded-xl border-border hover:bg-secondary/60 hover:scale-[1.03] transition-all duration-300"
            >
              <Link href="/sell">
                <TrendingUp className="w-5 h-5 mr-2" />
                Sell Your Books
              </Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  )
}
