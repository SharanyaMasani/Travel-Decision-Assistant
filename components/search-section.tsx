"use client"

import { useState } from "react"
import { Search, MapPin, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { searchDestinations } from "@/lib/travel-data"

interface SearchSectionProps {
  onSearch: (destination: string) => void
  isLoading: boolean
}

export function SearchSection({ onSearch, isLoading }: SearchSectionProps) {
  const [query, setQuery] = useState("")
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleInputChange = (value: string) => {
    setQuery(value)
    if (value.length > 0) {
      const results = searchDestinations(value)
      setSuggestions(results)
      setShowSuggestions(results.length > 0)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion)
    setShowSuggestions(false)
    onSearch(suggestion)
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <div className="absolute left-4 text-muted-foreground">
            <MapPin className="h-5 w-5" />
          </div>
          <Input
            type="text"
            placeholder="Enter destination (e.g., Goa, Kerala, Udaipur, Rishikesh...)"
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            className="pl-12 pr-32 py-6 text-lg bg-card border-border rounded-xl shadow-lg focus:ring-2 focus:ring-primary/50 transition-all duration-300"
          />
          <Button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-2 px-6 py-2 rounded-lg bg-primary hover:bg-primary/90 transition-all duration-300 flex items-center gap-2"
          >
            {isLoading ? (
              <div className="h-5 w-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : (
              <>
                <Search className="h-4 w-4" />
                <span className="hidden sm:inline">Explore</span>
              </>
            )}
          </Button>
        </div>
      </form>

      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-muted/50 transition-colors flex items-center gap-3 capitalize"
            >
              <Sparkles className="h-4 w-4 text-accent" />
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
