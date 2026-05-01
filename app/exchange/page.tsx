import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shuffle, Users, Zap, Smile } from 'lucide-react'

export default function ExchangePage() {
  return (
    <div className="flex-1">      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Exchange Books</h1>
          <p className="text-xl text-foreground/60 max-w-2xl">
            Trade books with other readers in our community. Get the books you want for free, just swap what you don&apos;t need.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Why Exchange */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                icon: Shuffle,
                title: 'Free Trading',
                description: 'Exchange books without spending money.',
              },
              {
                icon: Users,
                title: 'Connect Readers',
                description: 'Meet other book lovers and share recommendations.',
              },
              {
                icon: Zap,
                title: 'Instant Swaps',
                description: 'Find matches and arrange exchanges quickly.',
              },
              {
                icon: Smile,
                title: 'Win-Win',
                description: 'Everyone gets books they want without payment.',
              },
            ].map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-foreground/60">{benefit.description}</p>
                </Card>
              )
            })}
          </div>

          {/* Two Column Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Left */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">How Exchanges Work</h2>

              <div className="space-y-8">
                {[
                  {
                    step: 1,
                    title: 'Add to Your Library',
                    description: 'List books you want to trade. Tell us the title, author, and condition.',
                  },
                  {
                    step: 2,
                    title: 'Find Matches',
                    description: 'Browse other members\' libraries and find books you\'d like to get.',
                  },
                  {
                    step: 3,
                    title: 'Propose Trade',
                    description: 'Send a trade proposal and wait for the other member to accept.',
                  },
                  {
                    step: 4,
                    title: 'Arrange & Ship',
                    description: 'Discuss shipping details and exchange your books locally or by mail.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold">
                        {item.step}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-foreground/60 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Tips */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Exchange Tips</h2>

              <div className="space-y-4">
                <Card className="p-6 border-primary/20 bg-primary/5">
                  <h3 className="font-semibold text-foreground mb-2">Be Clear About Condition</h3>
                  <p className="text-sm text-foreground/60">
                    Detailed condition descriptions help you find perfect matches and build trust.
                  </p>
                </Card>

                <Card className="p-6 border-accent/20 bg-accent/5">
                  <h3 className="font-semibold text-foreground mb-2">Update Regularly</h3>
                  <p className="text-sm text-foreground/60">
                    Keep your library fresh by removing books you no longer want to trade.
                  </p>
                </Card>

                <Card className="p-6 border-primary/20 bg-primary/5">
                  <h3 className="font-semibold text-foreground mb-2">Communicate Well</h3>
                  <p className="text-sm text-foreground/60">
                    Respond promptly and discuss shipping options before finalizing a trade.
                  </p>
                </Card>

                <Card className="p-6 border-accent/20 bg-accent/5">
                  <h3 className="font-semibold text-foreground mb-2">Rate Your Trades</h3>
                  <p className="text-sm text-foreground/60">
                    Leave reviews to help other members know you&apos;re a reliable trader.
                  </p>
                </Card>
              </div>
            </div>
          </div>

          {/* Exchange Stats */}
          <Card className="p-12 bg-gradient-to-r from-primary/10 to-accent/10 mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Active Exchange Community</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { stat: '15K+', label: 'Active Members' },
                { stat: '50K+', label: 'Available Books' },
                { stat: '25K+', label: 'Successful Trades' },
                { stat: '4.8★', label: 'Avg. Rating' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">{item.stat}</p>
                  <p className="text-foreground/60">{item.label}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* FAQ-style Content */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Common Questions</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  q: 'Do I have to trade books of equal value?',
                  a: 'Not necessarily. You can negotiate directly with other members. Some people trade multiple books for one, depending on condition and preference.',
                },
                {
                  q: 'Who pays for shipping?',
                  a: 'That&apos;s up to you to arrange with the other member. Some do cost-splitting, others arrange local pickup, or you can negotiate.',
                },
                {
                  q: 'What if a book doesn\'t arrive?',
                  a: 'Our platform has a dispute resolution system. Rate your experience honestly and contact support if there are issues.',
                },
                {
                  q: 'Can I exchange with someone locally?',
                  a: 'Absolutely! Use our location feature to find nearby members and arrange local meetups to exchange books.',
                },
              ].map((faq, index) => (
                <Card key={index} className="p-6">
                  <h3 className="font-semibold text-foreground mb-3">{faq.q}</h3>
                  <p className="text-foreground/60 text-sm">{faq.a}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Card className="p-12 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Start Exchanging Today</h2>
            <p className="text-foreground/60 mb-8 max-w-2xl mx-auto">
              Join our vibrant exchange community and discover a world of books without spending a penny.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/add-book?type=exchange">Create Your Library</Link>
              </Button>
              <Button size="lg" variant="outline">
                Browse Available Books
              </Button>
            </div>
          </Card>
        </div>
      </div>

    </div>
  )
}
