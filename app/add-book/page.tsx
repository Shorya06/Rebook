'use client'

import { useActionState } from 'react'
import { addBook } from '@/app/actions/book'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useSearchParams } from 'next/navigation'

import { Suspense } from 'react'

function AddBookForm() {
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type') || 'sell'
  const [state, formAction, isPending] = useActionState(addBook, undefined)

  return (
    <div className="flex-1 bg-secondary/10 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <Card className="shadow-2xl border-0 ring-1 ring-border/50">
          <CardHeader className="bg-card border-b border-border/50 pb-8 pt-8 px-8">
            <CardTitle className="text-3xl font-bold">Add a Book</CardTitle>
            <CardDescription className="text-base mt-2">
              Fill out the details below to list your book for sale, donation, or exchange.
            </CardDescription>
          </CardHeader>
          <form action={formAction} className="px-8 py-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label htmlFor="title" className="text-sm font-semibold">Title</Label>
                <Input id="title" name="title" required className="h-12" placeholder="e.g. The Great Gatsby" />
                {state?.errors?.title && <p className="text-sm text-destructive">{state.errors.title[0]}</p>}
              </div>
              <div className="space-y-3">
                <Label htmlFor="author" className="text-sm font-semibold">Author</Label>
                <Input id="author" name="author" required className="h-12" placeholder="e.g. F. Scott Fitzgerald" />
                {state?.errors?.author && <p className="text-sm text-destructive">{state.errors.author[0]}</p>}
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="description" className="text-sm font-semibold">Description</Label>
              <Textarea id="description" name="description" required rows={5} className="resize-none" placeholder="Provide a brief description of the book..." />
              {state?.errors?.description && <p className="text-sm text-destructive">{state.errors.description[0]}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label htmlFor="category" className="text-sm font-semibold">Category</Label>
                <Select name="category" defaultValue="fiction">
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fiction">Fiction</SelectItem>
                    <SelectItem value="non-fiction">Non-Fiction</SelectItem>
                    <SelectItem value="textbook">Textbook</SelectItem>
                    <SelectItem value="children">Children's Books</SelectItem>
                    <SelectItem value="sci-fi">Sci-Fi & Fantasy</SelectItem>
                    <SelectItem value="mystery">Mystery & Thriller</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label htmlFor="condition" className="text-sm font-semibold">Condition</Label>
                <Select name="condition" defaultValue="good">
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="like-new">Like New</SelectItem>
                    <SelectItem value="good">Good</SelectItem>
                    <SelectItem value="fair">Fair</SelectItem>
                    <SelectItem value="poor">Poor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label htmlFor="type" className="text-sm font-semibold">Listing Type</Label>
                <Select name="type" defaultValue={typeParam}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sell">Sell</SelectItem>
                    <SelectItem value="donate">Donate</SelectItem>
                    <SelectItem value="exchange">Exchange</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label htmlFor="price" className="text-sm font-semibold">Price (Optional)</Label>
                <Input id="price" name="price" type="number" step="0.01" min="0" className="h-12" placeholder="0.00" />
                {state?.errors?.price && <p className="text-sm text-destructive">{state.errors.price[0]}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label htmlFor="location" className="text-sm font-semibold">Location</Label>
                <Input id="location" name="location" required className="h-12" placeholder="e.g. New York, NY" />
                {state?.errors?.location && <p className="text-sm text-destructive">{state.errors.location[0]}</p>}
              </div>
              <div className="space-y-3">
                <Label htmlFor="images" className="text-sm font-semibold">Image URLs (comma separated)</Label>
                <Input id="images" name="images" required className="h-12" placeholder="https://..., https://..." />
                {state?.errors?.images && <p className="text-sm text-destructive">{state.errors.images[0]}</p>}
              </div>
            </div>

            <CardFooter className="px-0 pt-8 border-t border-border/50 flex-col gap-4">
              {state?.errors?._form && (
                <div className="w-full rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
                  {(state.errors._form as string[]).map((err: string) => (
                    <p key={err}>{err}</p>
                  ))}
                </div>
              )}
              <Button type="submit" size="lg" className="w-full text-lg h-14 bg-primary hover:bg-primary/90" disabled={isPending}>
                {isPending ? 'Publishing...' : 'List Book'}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default function AddBookPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading form...</div>}>
      <AddBookForm />
    </Suspense>
  )
}
