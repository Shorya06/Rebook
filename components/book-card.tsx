'use client'

import { Button } from '@/components/ui/button'
import { Star, Heart, Eye, BookOpen } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface BookCardProps {
  id: string
  title: string
  author: string
  price?: number | null
  condition: string
  rating?: number
  reviews?: number
  seller?: string
  images?: string[]
  type?: string
}

export function BookCard({
  id,
  title,
  author,
  price,
  condition,
  rating = 4.5,
  reviews = 12,
  seller = 'Anonymous',
  images = [],
  type = 'sell',
}: BookCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const coverImage = images.length > 0 ? images[0] : null

  // Pick a deterministic cover color from title
  const colors = [
    { from: 'rgb(69,26,3)', to: 'rgb(139,80,20)', accent: 'rgba(212,168,83,0.4)' },
    { from: 'rgb(15,30,55)', to: 'rgb(30,60,100)', accent: 'rgba(130,170,220,0.4)' },
    { from: 'rgb(40,15,15)', to: 'rgb(90,30,30)', accent: 'rgba(220,130,130,0.4)' },
    { from: 'rgb(10,35,20)', to: 'rgb(20,75,40)', accent: 'rgba(120,200,130,0.4)' },
    { from: 'rgb(35,15,45)', to: 'rgb(75,30,90)', accent: 'rgba(180,130,220,0.4)' },
  ]
  const colorIdx = title.charCodeAt(0) % colors.length
  const cover = colors[colorIdx]

  const typeLabel = type === 'sell' ? 'For Sale' : type === 'donate' ? 'Free' : 'Exchange'
  const typeBg =
    type === 'sell'
      ? 'bg-amber-500/20 text-amber-700 dark:text-amber-400 border-amber-500/30'
      : type === 'donate'
      ? 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30'
      : 'bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-500/30'

  return (
    <div className="group relative book-card-premium w-full">
      <Link href={`/book/${id}`} className="block">
        <div
          className="relative rounded-2xl overflow-hidden bg-card border border-border/80 shadow-lg transition-all duration-500"
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
        >

          {/* Book Cover */}
          <div
            className="relative h-56 overflow-hidden"
            style={{
              background: coverImage
                ? undefined
                : `linear-gradient(160deg, ${cover.from} 0%, ${cover.to} 100%)`,
            }}
          >
            {coverImage ? (
              <img
                src={coverImage}
                alt={title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
            ) : (
              <>
                {/* Spine */}
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-black/30 flex items-center justify-center" aria-hidden="true">
                  <div className="w-0.5 h-full bg-white/10" />
                </div>
                {/* Cover content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center z-10">
                  <BookOpen className="w-8 h-8 text-white/30 mb-3" />
                  <p
                    className="font-serif text-white font-bold text-base leading-snug line-clamp-3 drop-shadow-lg"
                  >
                    {title}
                  </p>
                  <p className="text-white/50 text-xs mt-1.5 font-light">{author}</p>
                </div>
                {/* Gloss effect */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 50%, rgba(0,0,0,0.15) 100%)',
                  }}
                  aria-hidden="true"
                />
              </>
            )}

            {/* Hover ambient glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: `radial-gradient(circle at 70% 30%, ${cover.accent}, transparent 60%)` }}
              aria-hidden="true"
            />

            {/* Top badges */}
            <div className="absolute top-3 left-3 right-3 flex items-start justify-between z-20">
              {/* Condition */}
              <span className="text-xs bg-black/50 backdrop-blur-sm text-white/90 px-2.5 py-1 rounded-full font-medium border border-white/10">
                {condition}
              </span>

              {/* Wishlist */}
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsWishlisted(!isWishlisted) }}
                className={`
                  p-2 rounded-full backdrop-blur-sm border transition-all duration-300 hover:scale-110
                  ${isWishlisted
                    ? 'bg-red-500/90 border-red-400/50 text-white'
                    : 'bg-black/50 border-white/10 text-white/80 hover:bg-black/70'}
                `}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Price tag */}
            {price !== null && price !== undefined && (
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-3 z-10"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}
              >
                <div className="flex items-end justify-between">
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${typeBg}`}>
                    {typeLabel}
                  </span>
                  <span className="font-serif text-2xl font-black text-white drop-shadow-md">
                    ${price.toFixed(2)}
                  </span>
                </div>
              </div>
            )}

            {/* Free tag */}
            {(price === null || price === undefined) && (
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-3 z-10"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}
              >
                <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${typeBg}`}>
                  {typeLabel}
                </span>
              </div>
            )}
          </div>

          {/* Card Body */}
          <div className="p-4">
            <h3
              className="font-serif font-bold text-foreground line-clamp-1 mb-0.5 text-base group-hover:text-primary transition-colors duration-200"
            >
              {title}
            </h3>
            <p className="text-muted-foreground text-sm mb-3 line-clamp-1">{author}</p>

            {/* Stars */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < Math.floor(rating) ? 'fill-amber-400 text-amber-400' : 'text-border fill-border'}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground ml-1">({reviews})</span>
              </div>
              <span className="text-xs text-muted-foreground truncate max-w-[80px]">{seller}</span>
            </div>

            {/* CTA Button */}
            <div
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300
                bg-primary/8 text-primary border border-primary/20
                group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:shadow-lg"
              style={{ transitionProperty: 'background-color, color, box-shadow, border-color' }}
            >
              <Eye className="w-3.5 h-3.5" />
              View Details
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}
