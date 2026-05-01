import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Heart, Leaf, Users, Award } from 'lucide-react'

export default function DonatePage() {
  return (
    <div className="flex-1">      {/* Hero Section */}
      <section className="bg-gradient-to-r from-accent/10 to-primary/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Donate Your Books</h1>
          <p className="text-xl text-foreground/60 max-w-2xl">
            Give your books to readers who will cherish them. Make a real impact on literacy and sustainability.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                icon: Heart,
                title: 'Help Readers',
                description: 'Make books accessible to everyone, regardless of their budget.',
              },
              {
                icon: Leaf,
                title: 'Save the Planet',
                description: 'Every donated book saves paper, water, and reduces carbon emissions.',
              },
              {
                icon: Users,
                title: 'Build Community',
                description: 'Connect with other readers and supporters of literacy.',
              },
              {
                icon: Award,
                title: 'Get Recognition',
                description: 'Earn a badge and recognition for your contributions.',
              },
            ].map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="p-6 text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-foreground/60">{benefit.description}</p>
                </Card>
              )
            })}
          </div>

          {/* Two Column Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Left - Info */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Why Donate?</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Reduce Waste</h3>
                  <p className="text-foreground/60">
                    Instead of letting books gather dust or end up in landfills, give them to someone who will read and enjoy them.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-2">Support Literacy</h3>
                  <p className="text-foreground/60">
                    Help students, educators, and book lovers access books they might not otherwise afford.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-2">Tax Benefits</h3>
                  <p className="text-foreground/60">
                    Keep a record of your donations. You may be able to deduct charitable donations on your taxes.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-2">Make an Impact</h3>
                  <p className="text-foreground/60">
                    See how your donations impact the community. Track your contribution to literacy and sustainability.
                  </p>
                </div>
              </div>

              <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90">
                Start Donating
              </Button>
            </div>

            {/* Right - Stats */}
            <Card className="p-8 bg-gradient-to-br from-accent/10 to-primary/10">
              <h3 className="text-2xl font-bold text-foreground mb-8">Community Impact</h3>

              <div className="space-y-6">
                <div className="border-l-4 border-accent pl-6">
                  <p className="text-4xl font-bold text-accent mb-2">50K+</p>
                  <p className="text-foreground/60">Books donated</p>
                </div>

                <div className="border-l-4 border-primary pl-6">
                  <p className="text-4xl font-bold text-primary mb-2">25K+</p>
                  <p className="text-foreground/60">Readers helped</p>
                </div>

                <div className="border-l-4 border-accent pl-6">
                  <p className="text-4xl font-bold text-accent mb-2">125</p>
                  <p className="text-foreground/60">Trees saved</p>
                </div>

                <div className="border-l-4 border-primary pl-6">
                  <p className="text-4xl font-bold text-primary mb-2">2.5K</p>
                  <p className="text-foreground/60">Schools supported</p>
                </div>
              </div>
            </Card>
          </div>

          {/* How It Works */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">How to Donate</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: 1,
                  title: 'Tell Us About Your Books',
                  description: 'Create a donation listing with book details and condition information.',
                },
                {
                  step: 2,
                  title: 'Choose a Recipient',
                  description: 'Decide if you want books to go to any reader or a specific cause.',
                },
                {
                  step: 3,
                  title: 'Arrange Pickup',
                  description: 'Coordinate pickup or shipping with the recipient through the platform.',
                },
              ].map((item) => (
                <Card key={item.step} className="p-8 text-center">
                  <div className="text-5xl font-bold text-accent mb-4 opacity-20">{item.step}</div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-foreground/60">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Card className="p-12 bg-gradient-to-r from-accent/10 to-primary/5 border-accent/20 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Make a Difference Today</h2>
            <p className="text-foreground/60 mb-8 max-w-2xl mx-auto">
              Your old books could be someone&apos;s new favorite. Help spread the love of reading while protecting the environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                <Link href="/add-book?type=donate">Donate Books Now</Link>
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </Card>
        </div>
      </div>

    </div>
  )
}
