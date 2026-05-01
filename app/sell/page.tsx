import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CheckCircle, BookOpen, DollarSign, Zap } from 'lucide-react'

export default function SellPage() {
  const steps = [
    {
      number: 1,
      title: 'Add Your Book',
      description: 'Search our database or manually add your book details',
      icon: BookOpen,
    },
    {
      number: 2,
      title: 'Set Your Price',
      description: 'Choose your price based on condition and market value',
      icon: DollarSign,
    },
    {
      number: 3,
      title: 'List & Sell',
      description: 'Your book goes live and starts earning you money',
      icon: Zap,
    },
  ]

  return (
    <div className="flex-1">      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Sell Your Books</h1>
          <p className="text-xl text-foreground/60 max-w-2xl">
            Turn your books into cash. List your collection and reach thousands of readers in our community.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* How It Works */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">How It Works</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step) => {
                const Icon = step.icon
                return (
                  <div key={step.number} className="relative">
                    {/* Connector Line */}
                    {step.number !== 3 && (
                      <div className="hidden md:block absolute top-24 left-[calc(50%+2rem)] right-[calc(-2rem)] h-0.5 bg-gradient-to-r from-primary to-accent" />
                    )}

                    <Card className="p-8 text-center relative z-10">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <div className="text-4xl font-bold text-primary mb-4">{step.number}</div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                      <p className="text-foreground/60">{step.description}</p>
                    </Card>
                  </div>
                )
              })}
            </div>
          </div>

          {/* CTA Section */}
          <Card className="p-12 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20 text-center mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Start Selling?</h2>
            <p className="text-foreground/60 mb-8 max-w-2xl mx-auto">
              Sign up or log in to your account to list your first book. It takes less than 5 minutes!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/add-book?type=sell">Start Selling Now</Link>
              </Button>
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </div>
          </Card>

          {/* Why Sell With Rebook */}
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Why Sell With Rebook?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Easy Listing Process',
                description: 'Add books in seconds with our simple form. Include photos, condition details, and set your price.',
              },
              {
                title: 'Fair Pricing',
                description: 'Keep 85% of your sale price. We only charge a small fee to keep the platform running.',
              },
              {
                title: 'Secure Transactions',
                description: 'All payments are protected. Buyers pay through our secure system and funds go directly to you.',
              },
              {
                title: 'Reach More Buyers',
                description: 'Access thousands of active buyers looking for quality used books.',
              },
              {
                title: 'Professional Tools',
                description: 'Track sales, manage inventory, and communicate with buyers from your dashboard.',
              },
              {
                title: 'Make an Impact',
                description: 'Every book you sell prevents waste and helps readers save money on books.',
              },
            ].map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-foreground/60">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Pricing Info */}
          <Card className="p-8 mt-20 bg-secondary/20">
            <h3 className="text-2xl font-bold text-foreground mb-6">Transparent Pricing</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-foreground/70">Book Sale Price</span>
                <span className="font-medium text-foreground">$10.00</span>
              </div>
              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-foreground/70">Your Earnings (85%)</span>
                  <span className="text-lg font-bold text-primary">$8.50</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-foreground/70">Rebook Fee (15%)</span>
                  <span className="text-foreground/60">$1.50</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-foreground/60 mt-6">
              Plus optional: Shipping fees (if you offer shipping). Buyers can arrange local pickup or choose shipping options at checkout.
            </p>
          </Card>
        </div>
      </div>

    </div>
  )
}
