'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ChevronDown } from 'lucide-react'

interface FilterSidebarProps {
  onFilterChange?: (filters: any) => void
}

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState({
    genre: true,
    condition: true,
    price: true,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const genres = ['Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Self-Help', 'Romance', 'Mystery']
  const conditions = ['Like New', 'Very Good', 'Good', 'Fair', 'Poor']

  return (
    <div className="space-y-4">
      {/* Genre Filter */}
      <Card className="p-4">
        <button
          onClick={() => toggleSection('genre')}
          className="flex items-center justify-between w-full mb-4"
        >
          <h3 className="font-semibold text-foreground">Genre</h3>
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.genre ? 'rotate-180' : ''}`} />
        </button>
        {expandedSections.genre && (
          <div className="space-y-3">
            {genres.map((genre) => (
              <label key={genre} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-border bg-background"
                  onChange={() => onFilterChange?.({ genre })}
                />
                <span className="text-sm text-foreground/70">{genre}</span>
              </label>
            ))}
          </div>
        )}
      </Card>

      {/* Condition Filter */}
      <Card className="p-4">
        <button
          onClick={() => toggleSection('condition')}
          className="flex items-center justify-between w-full mb-4"
        >
          <h3 className="font-semibold text-foreground">Condition</h3>
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.condition ? 'rotate-180' : ''}`} />
        </button>
        {expandedSections.condition && (
          <div className="space-y-3">
            {conditions.map((condition) => (
              <label key={condition} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-border bg-background"
                  onChange={() => onFilterChange?.({ condition })}
                />
                <span className="text-sm text-foreground/70">{condition}</span>
              </label>
            ))}
          </div>
        )}
      </Card>

      {/* Price Filter */}
      <Card className="p-4">
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full mb-4"
        >
          <h3 className="font-semibold text-foreground">Price Range</h3>
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.price ? 'rotate-180' : ''}`} />
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-foreground/70">Min Price</label>
              <Input type="number" placeholder="$0" defaultValue="0" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-foreground/70">Max Price</label>
              <Input type="number" placeholder="$100" defaultValue="100" />
            </div>
          </div>
        )}
      </Card>

      {/* Reset Button */}
      <Button variant="outline" className="w-full">
        Reset Filters
      </Button>
    </div>
  )
}
