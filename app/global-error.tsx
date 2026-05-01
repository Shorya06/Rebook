'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Root Layout Error:', error)
  }, [error])

  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background text-foreground min-h-screen flex flex-col items-center justify-center bg-secondary/20 p-4">
        <div className="bg-card text-card-foreground p-8 rounded-2xl shadow-xl max-w-lg w-full text-center border border-border">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="text-2xl font-bold mb-4 text-foreground">Critical Error</h2>
          <p className="text-muted-foreground mb-8">
            A critical error occurred while loading the application shell.
          </p>
          <div className="flex justify-center">
            <Button onClick={() => reset()} size="lg" className="font-semibold shadow-md">
              Try again
            </Button>
          </div>
        </div>
      </body>
    </html>
  )
}
