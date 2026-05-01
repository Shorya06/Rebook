import { BookCard } from '@/components/book-card'
import { Search, BookX, SlidersHorizontal, Sparkles } from 'lucide-react'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await searchParams

  const page = typeof resolvedParams.page === 'string' ? Number(resolvedParams.page) : 1
  const limit = 12
  const search = typeof resolvedParams.search === 'string' ? resolvedParams.search : ''
  const type = typeof resolvedParams.type === 'string' ? resolvedParams.type : ''

  const where: any = {}
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { author: { contains: search } },
      { description: { contains: search } },
    ]
  }
  if (type && type !== 'all') {
    where.type = type
  }

  const [books, total] = await Promise.all([
    prisma.book.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true } } },
    }),
    prisma.book.count({ where }),
  ])

  const totalPages = Math.ceil(total / limit)

  const typeFilters = [
    { value: '', label: 'All Books', emoji: '📚' },
    { value: 'sell', label: 'Buy', emoji: '🛒' },
    { value: 'donate', label: 'Free', emoji: '🎁' },
    { value: 'exchange', label: 'Exchange', emoji: '🔄' },
  ]

  return (
    <div className="flex-1">
      {/* ── BROWSE HERO HEADER ── */}
      <div
        className="relative py-16 overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, oklch(0.14 0.018 52) 0%, oklch(0.18 0.015 55) 100%)',
        }}
      >
        {/* Bookshelf texture overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'url(/bookshelf-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 60% 50%, rgba(212,168,83,0.08) 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400/80 text-xs font-semibold tracking-widest uppercase">
              Discover Your Next Read
            </span>
          </div>
          <h1
            className="font-serif text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Browse Books
          </h1>

          {/* Search */}
          <form action="/browse" className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 w-5 h-5" />
            <input
              type="text"
              name="search"
              defaultValue={search}
              placeholder="Search by title, author, or keyword…"
              className="w-full pl-12 h-14 text-base rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl px-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/40 transition-all"
            />
            {type && <input type="hidden" name="type" value={type} />}
            <button type="submit" className="hidden">Search</button>
          </form>

          {/* Type Filters */}
          <div className="flex flex-wrap gap-2">
            {typeFilters.map(({ value, label, emoji }) => {
              const isActive = (value === '' && !type) || (value !== '' && type === value)
              return (
                <Link
                  key={value}
                  href={`/browse${value ? `?type=${value}` : ''}${search ? `${value ? '&' : '?'}search=${search}` : ''}`}
                  className={`
                    flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold
                    border transition-all duration-200 hover:scale-[1.03]
                    ${isActive
                      ? 'text-white border-amber-500/60'
                      : 'bg-white/8 border-white/15 text-white/70 hover:bg-white/15 hover:text-white'}
                  `}
                  style={isActive ? {
                    background: 'linear-gradient(135deg, #8b6914 0%, #d4a853 100%)',
                    boxShadow: '0 2px 12px rgba(212,168,83,0.35)',
                  } : {}}
                >
                  <span>{emoji}</span>
                  {label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── RESULTS AREA ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Results meta */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <p className="text-muted-foreground text-sm">
            Showing{' '}
            <span className="font-semibold text-foreground">{total}</span>{' '}
            book{total !== 1 ? 's' : ''}
            {search && (
              <> matching <span className="font-semibold text-primary italic">"{search}"</span></>
            )}
          </p>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            <select
              className="text-sm bg-secondary/50 border border-border/60 rounded-lg px-3 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              defaultValue="newest"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
            </select>
          </div>
        </div>

        {books.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {books.map((book) => (
                <BookCard
                  key={book.id}
                  id={book.id}
                  title={book.title}
                  author={book.author}
                  price={book.price}
                  condition={book.condition}
                  seller={book.user.name}
                  type={book.type}
                  images={book.images ? book.images.split(',') : []}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-14 flex justify-center items-center gap-2">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className={`rounded-xl h-10 px-5 font-semibold transition-all ${page <= 1 ? 'opacity-40 pointer-events-none' : 'hover:scale-[1.02]'}`}
                >
                  <Link href={page <= 1 ? '#' : `/browse?page=${page - 1}${search ? `&search=${search}` : ''}${type ? `&type=${type}` : ''}`}>
                    ← Previous
                  </Link>
                </Button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    const p = i + 1
                    return (
                      <Link
                        key={p}
                        href={`/browse?page=${p}${search ? `&search=${search}` : ''}${type ? `&type=${type}` : ''}`}
                        className={`
                          w-9 h-9 flex items-center justify-center rounded-lg text-sm font-semibold transition-all
                          ${p === page
                            ? 'text-white shadow-md'
                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'}
                        `}
                        style={p === page ? {
                          background: 'linear-gradient(135deg, #8b6914, #d4a853)',
                        } : {}}
                      >
                        {p}
                      </Link>
                    )
                  })}
                </div>

                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className={`rounded-xl h-10 px-5 font-semibold transition-all ${page >= totalPages ? 'opacity-40 pointer-events-none' : 'hover:scale-[1.02]'}`}
                >
                  <Link href={page >= totalPages ? '#' : `/browse?page=${page + 1}${search ? `&search=${search}` : ''}${type ? `&type=${type}` : ''}`}>
                    Next →
                  </Link>
                </Button>
              </div>
            )}
          </>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
              style={{ background: 'linear-gradient(135deg, rgba(139,105,20,0.15), rgba(212,168,83,0.1))' }}
            >
              <BookX className="w-10 h-10 text-primary/60" />
            </div>
            <h3
              className="font-serif text-2xl font-bold text-foreground mb-3"
            >
              No books found
            </h3>
            <p className="text-muted-foreground max-w-sm mb-8">
              We couldn't find any books matching your search. Try different keywords or clear the filters.
            </p>
            {(search || type) && (
              <Button asChild variant="outline" className="rounded-xl h-11 px-6 hover:scale-[1.02] transition-transform">
                <Link href="/browse">Clear All Filters</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
