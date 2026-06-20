"use client"

import { useState } from "react"
import { SearchX } from "lucide-react"
import { Header } from "@/components/header"
import { SearchSection } from "@/components/search-section"
import { HeroSection } from "@/components/hero-section"
import { TravelDashboard } from "@/components/travel-dashboard"
import { getDestination, type TravelDestination } from "@/lib/travel-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [destination, setDestination] = useState<TravelDestination | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (query: string) => {
    setIsLoading(true)
    setError(null)
    setHasSearched(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    const result = getDestination(query)
    
    if (result) {
      setDestination(result)
      setError(null)
    } else {
      setDestination(null)
      setError(`We couldn't find travel data for "${query}". Try searching for Goa, Manali, Ooty, Hyderabad, or Jaipur.`)
    }

    setIsLoading(false)
  }

  const handleReset = () => {
    setDestination(null)
    setError(null)
    setHasSearched(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Search Section - Always visible */}
        <div className="mb-12">
          {!hasSearched && (
            <HeroSection onSelectDestination={handleSearch} />
          )}
          
          {hasSearched && (
            <div className="text-center mb-8">
              <Button
                variant="ghost"
                onClick={handleReset}
                className="mb-4 text-muted-foreground hover:text-foreground"
              >
                ← Back to home
              </Button>
            </div>
          )}
          
          <SearchSection onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-12 w-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
            <p className="text-muted-foreground animate-pulse">Analyzing destination...</p>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <Card className="max-w-lg mx-auto border-border/50 bg-card/80">
            <CardContent className="py-12 text-center">
              <div className="h-16 w-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
                <SearchX className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Destination Not Found</h3>
              <p className="text-muted-foreground text-sm">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Results Dashboard */}
        {destination && !isLoading && (
          <TravelDashboard destination={destination} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Journey Explorer - Travel Decision Assistant</p>
          <p className="mt-1">Built with care for travelers everywhere</p>
        </div>
      </footer>
    </div>
  )
}
