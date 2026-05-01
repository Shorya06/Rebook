import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { User, Package, LogOut, Heart, Settings, Award, BarChart3 } from 'lucide-react'

interface ProfileSidebarProps {
  activeTab: string
}

export function ProfileSidebar({ activeTab }: ProfileSidebarProps) {
  const menuItems = [
    {
      id: 'overview',
      label: 'Dashboard',
      icon: BarChart3,
      href: '/profile',
    },
    {
      id: 'listings',
      label: 'My Listings',
      icon: Package,
      href: '/profile/listings',
    },
    {
      id: 'purchases',
      label: 'Purchases',
      icon: Package,
      href: '/profile/purchases',
    },
    {
      id: 'wishlist',
      label: 'Wishlist',
      icon: Heart,
      href: '/profile/wishlist',
    },
    {
      id: 'reviews',
      label: 'Reviews',
      icon: Award,
      href: '/profile/reviews',
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      href: '/profile/settings',
    },
  ]

  return (
    <Card className="p-6 h-fit sticky top-20">
      {/* User Info */}
      <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
          <User className="w-8 h-8 text-primary-foreground" />
        </div>
        <div>
          <p className="font-semibold text-foreground">John Doe</p>
          <p className="text-sm text-foreground/60">Member since 2022</p>
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-4 mb-8 pb-8 border-b border-border">
        <div>
          <p className="text-sm text-foreground/60 mb-1">Rating</p>
          <p className="text-2xl font-bold text-primary">4.8 ★</p>
        </div>
        <div>
          <p className="text-sm text-foreground/60 mb-1">Reviews</p>
          <p className="text-2xl font-bold text-foreground">47</p>
        </div>
        <div>
          <p className="text-sm text-foreground/60 mb-1">Books Traded</p>
          <p className="text-2xl font-bold text-foreground">156</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mb-8">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Link key={item.id} href={item.href}>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground/70 hover:bg-secondary'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <button className="w-full flex items-center gap-3 px-4 py-3 text-foreground/70 hover:bg-destructive/10 hover:text-destructive rounded-lg transition-colors">
        <LogOut className="w-4 h-4" />
        <span className="text-sm font-medium">Sign Out</span>
      </button>
    </Card>
  )
}
