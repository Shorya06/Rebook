import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Star, Heart, Share2, ShoppingCart, BookOpen, AlertCircle, Image as ImageIcon } from 'lucide-react'
import Link from 'next/link'
import prisma from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { BookCard } from '@/components/book-card'

export default async function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  
  const book = await prisma.book.findUnique({
    where: { id: resolvedParams.id },
    include: {
      user: {
        select: {
          name: true,
          createdAt: true,
        }
      }
    }
  })

  if (!book) {
    notFound()
  }

  const relatedBooks = await prisma.book.findMany({
    where: {
      category: book.category,
      id: { not: book.id }
    },
    take: 3,
    include: { user: { select: { name: true } } }
  })

  const images = book.images ? book.images.split(',') : []
  const coverImage = images.length > 0 ? images[0] : null

  return (
    <div className="flex-1">
      {/* Breadcrumb */}
      <div className="bg-secondary/20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-primary hover:underline">Home</Link>
            <span className="text-foreground/40">/</span>
            <Link href="/browse" className="text-primary hover:underline">Browse</Link>
            <span className="text-foreground/40">/</span>
            <span className="text-foreground/60">{book.title}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left - Book Image */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl shadow-xl overflow-hidden mb-6 sticky top-24 border border-border">
                {coverImage ? (
                  <img src={coverImage} alt={book.title} className="w-full object-cover" />
                ) : (
                  <div className="h-[500px] flex flex-col items-center justify-center text-primary/40">
                    <ImageIcon className="w-24 h-24 mb-4" />
                    <span className="text-lg font-medium">No cover provided</span>
                  </div>
                )}
                <div className="absolute top-4 left-4">
                   <span className="text-sm bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-full font-bold shadow-lg">
                      {book.type.toUpperCase()}
                   </span>
                </div>
              </div>
              <div className="flex gap-4">
                <Button className="flex-1 bg-primary mb-3 h-12 shadow-md hover:shadow-lg transition-all" variant="default">
                  <Heart className="w-5 h-5 mr-2" />
                  Save
                </Button>
                <Button variant="outline" className="flex-1 h-12 shadow-sm hover:shadow-md transition-all border-border">
                  <Share2 className="w-5 h-5 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Center - Book Details */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-8 border-b border-border pb-8">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-4">
                  <div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-3">{book.title}</h1>
                    <p className="text-2xl text-foreground/70 font-medium mb-4">{book.author}</p>
                    <div className="flex flex-wrap items-center gap-3">
                       <span className="px-3 py-1 bg-secondary rounded-md text-sm font-medium">{book.category}</span>
                       <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm font-medium">{book.condition}</span>
                       <span className="px-3 py-1 bg-accent/10 text-accent rounded-md text-sm font-medium">{book.location}</span>
                    </div>
                  </div>
                  <div className="text-left md:text-right">
                    {book.price !== null && (
                      <p className="text-5xl font-black text-primary mb-2">${book.price.toFixed(2)}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20 shadow-md mb-10 rounded-2xl">
                {book.type === 'sell' && (
                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 h-16 mb-4 text-lg font-bold shadow-lg hover:scale-[1.02] transition-transform">
                    <ShoppingCart className="w-6 h-6 mr-3" />
                    Buy Now
                  </Button>
                )}
                {book.type === 'donate' && (
                  <Button size="lg" className="w-full bg-accent hover:bg-accent/90 h-16 mb-4 text-lg font-bold shadow-lg hover:scale-[1.02] transition-transform">
                    <Heart className="w-6 h-6 mr-3" />
                    Request Donation
                  </Button>
                )}
                {book.type === 'exchange' && (
                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 h-16 mb-4 text-lg font-bold shadow-lg hover:scale-[1.02] transition-transform">
                    <BookOpen className="w-6 h-6 mr-3" />
                    Propose Exchange
                  </Button>
                )}
                <Button size="lg" variant="outline" className="w-full h-14 font-medium border-border hover:bg-secondary/50 transition-colors">
                  Contact {book.user.name}
                </Button>
              </Card>

              {/* Description */}
              <div className="mb-10">
                <h3 className="text-2xl font-bold text-foreground mb-6">About This Book</h3>
                <p className="text-foreground/80 leading-relaxed text-lg whitespace-pre-wrap">{book.description}</p>
              </div>

              {/* Seller Info */}
              <Card className="p-8 mb-10 bg-card border-border shadow-sm rounded-2xl">
                <h3 className="text-xl font-bold text-foreground mb-6">Seller Information</h3>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-primary font-bold text-2xl shadow-inner">
                    {book.user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground mb-1">{book.user.name}</p>
                    <p className="text-foreground/60">Member since {new Date(book.user.createdAt).getFullYear()}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Related Books Section */}
          {relatedBooks.length > 0 && (
            <div className="mt-20 border-t border-border pt-16">
              <h2 className="text-3xl font-bold text-foreground mb-8">You Might Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedBooks.map((relatedBook) => (
                  <BookCard
                    key={relatedBook.id}
                    id={relatedBook.id}
                    title={relatedBook.title}
                    author={relatedBook.author}
                    price={relatedBook.price}
                    condition={relatedBook.condition}
                    seller={relatedBook.user.name}
                    images={relatedBook.images ? relatedBook.images.split(',') : []}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
