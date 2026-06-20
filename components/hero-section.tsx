"use client"

import { Compass, TrendingUp, Globe, MapPin, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface HeroSectionProps {
  onSelectDestination: (destination: string) => void
}

const popularDestinations = [
  { name: "Goa", description: "Beach Paradise", color: "from-amber-500/80 to-orange-600/80" },
  { name: "Manali", description: "Mountain Escape", color: "from-sky-500/80 to-blue-600/80" },
  { name: "Kerala", description: "Backwaters", color: "from-emerald-500/80 to-green-600/80" },
  { name: "Jaipur", description: "Royal Heritage", color: "from-pink-500/80 to-rose-600/80" },
  { name: "Udaipur", description: "City of Lakes", color: "from-violet-500/80 to-purple-600/80" },
  { name: "Rishikesh", description: "Yoga & Adventure", color: "from-teal-500/80 to-cyan-600/80" },
  { name: "Ooty", description: "Hill Station", color: "from-lime-500/80 to-green-600/80" },
  { name: "Varanasi", description: "Spiritual Heart", color: "from-orange-500/80 to-amber-600/80" },
]

const features = [
  {
    icon: <TrendingUp className="h-5 w-5" />,
    title: "Smart Travel Score",
    description: "AI-powered ratings",
  },
  {
    icon: <Globe className="h-5 w-5" />,
    title: "Real-time Weather",
    description: "Current conditions",
  },
  {
    icon: <MapPin className="h-5 w-5" />,
    title: "Budget Insights",
    description: "Cost estimates",
  },
]

export function HeroSection({ onSelectDestination }: HeroSectionProps) {
  return (
    <div className="relative min-h-[90vh] flex flex-col">
      {/* Full-width Hero Background Image */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-bg.jpeg"
          alt="Magical flying adventure - explore the world"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        {/* Very light overlay at top, gradually darkening towards bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-30% to-[#0a0a14]" />
        {/* Subtle vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.3)_100%)]" />
      </div>

      {/* Hero Content */}
      <div className="flex-1 flex flex-col justify-center text-center pt-12 pb-8 px-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-background/60 backdrop-blur-md rounded-full text-primary text-sm font-medium mb-6 mx-auto border border-primary/20 shadow-lg">
          <Sparkles className="h-4 w-4" />
          Your Dream Adventure Awaits
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance drop-shadow-lg">
          <span className="text-foreground">Soar Beyond</span>
          <span className="text-primary block mt-2">Boundaries</span>
        </h1>
        
        <p className="text-lg md:text-xl text-foreground/90 max-w-2xl mx-auto mb-8 leading-relaxed text-pretty drop-shadow-md font-medium">
          Discover hidden gems, plan perfect itineraries, and create unforgettable memories with our intelligent travel companion.
        </p>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-5 py-3 bg-background/70 backdrop-blur-md rounded-xl border border-border/50 shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              <div className="text-primary">{feature.icon}</div>
              <div className="text-left">
                <p className="text-sm font-semibold">{feature.title}</p>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 text-muted-foreground animate-bounce mt-4">
          <span className="text-sm">Explore Destinations</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      {/* Popular Destinations Section */}
      <div className="relative z-10 bg-background/95 backdrop-blur-sm py-12 px-4 border-t border-border/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-8">
            <Compass className="h-5 w-5 text-primary" />
            <p className="text-lg font-semibold">Popular Destinations</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {popularDestinations.map((dest) => (
              <Card
                key={dest.name}
                className="cursor-pointer border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card hover:shadow-xl hover:shadow-primary/10 hover:border-primary/40 transition-all duration-300 group overflow-hidden hover:-translate-y-1"
                onClick={() => onSelectDestination(dest.name)}
              >
                <CardContent className="p-5 text-center relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${dest.color} opacity-0 group-hover:opacity-15 transition-opacity duration-300`} />
                  <p className="font-bold text-lg group-hover:text-primary transition-colors">{dest.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">{dest.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
