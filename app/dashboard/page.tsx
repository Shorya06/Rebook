import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TrendingUp, Package, Heart, Star, BookOpen } from 'lucide-react'
import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { BookCard } from '@/components/book-card'

export default async function DashboardPage() {
  const session = await verifySession()
  if (!session?.userId) {
    redirect('/login')
  }

  const [user, myBooks, receivedRequests] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.userId } }),
    prisma.book.findMany({ 
      where: { userId: session.userId },
      orderBy: { createdAt: 'desc' }
    }),
    prisma.request.findMany({
      where: { ownerId: session.userId },
      include: { user: true, book: true },
      orderBy: { createdAt: 'desc' }
    })
  ])

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="flex-1 bg-secondary/5">
      {/* Page Header */}
      <div className="bg-background border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Welcome back, {user.name.split(' ')[0]}!</h1>
            <p className="text-foreground/60 mt-2">Here's what's happening with your books today.</p>
          </div>
          <Button asChild size="lg" className="bg-primary hidden sm:flex">
             <Link href="/add-book">List a New Book</Link>
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-6 border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
            </div>
            <h3 className="text-foreground/60 text-sm font-medium mb-1">My Active Listings</h3>
            <p className="text-3xl font-bold text-foreground">{myBooks.length}</p>
          </Card>

          <Card className="p-6 border-l-4 border-l-accent shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-accent" />
              </div>
            </div>
            <h3 className="text-foreground/60 text-sm font-medium mb-1">Incoming Requests</h3>
            <p className="text-3xl font-bold text-foreground">{receivedRequests.length}</p>
          </Card>

          <Card className="p-6 border-l-4 border-l-green-500 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-green-600" />
              </div>
            </div>
            <h3 className="text-foreground/60 text-sm font-medium mb-1">Seller Rating</h3>
            <p className="text-3xl font-bold text-foreground">5.0</p>
          </Card>
        </div>

        {/* Requests Section */}
        {receivedRequests.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">Recent Requests</h2>
            <div className="space-y-4">
              {receivedRequests.map((req) => (
                <Card key={req.id} className="p-6 flex items-center justify-between border-l-4 border-l-accent">
                  <div>
                    <p className="font-semibold text-lg">{req.user.name} wants your book</p>
                    <p className="text-muted-foreground">{req.book.title}</p>
                    <span className="text-xs font-bold text-accent uppercase tracking-wider">{req.status}</span>
                  </div>
                  <Button variant="outline">Respond</Button>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* My Listings */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">My Listings</h2>
            <Button asChild variant="outline" className="sm:hidden">
               <Link href="/add-book">List a New Book</Link>
            </Button>
          </div>
          
          {myBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {myBooks.map((book) => (
                <div key={book.id} className="relative group">
                  <BookCard
                    id={book.id}
                    title={book.title}
                    author={book.author}
                    price={book.price}
                    condition={book.condition}
                    seller={user.name}
                    images={book.images ? book.images.split(',') : []}
                  />
                  <div className="absolute top-4 left-4 right-4 flex justify-between z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                     <Button size="sm" variant="secondary" className="bg-white/80 backdrop-blur-md hover:bg-white text-black border shadow-sm">
                       Edit
                     </Button>
                     <Button size="sm" variant="destructive" className="shadow-sm">
                       Delete
                     </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-card border-2 border-dashed border-border rounded-2xl">
              <BookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">You haven't listed any books yet.</h3>
              <p className="text-muted-foreground mb-6">Start selling, donating, or exchanging your books today.</p>
              <Button asChild size="lg">
                <Link href="/add-book">Add Your First Book</Link>
              </Button>
            </div>
          )}
        </section>

      </div>
    </div>
  )
}
