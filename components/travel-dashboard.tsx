"use client"

import { MapPin } from "lucide-react"
import type { TravelDestination } from "@/lib/travel-data"
import { WeatherCard } from "./weather-card"
import { BudgetCard } from "./budget-card"
import { BestTimeCard } from "./best-time-card"
import { TravelScoreCard } from "./travel-score-card"
import { RecommendationCard } from "./recommendation-card"
import { SafetyCard } from "./safety-card"
import { TransportCard } from "./transport-card"
import { StaysCard } from "./stays-card"
import { HistoryAttractions } from "./history-attractions"
import { DetailedSuggestion } from "./detailed-suggestion"
import { FeedbackSection } from "./feedback-section"

interface TravelDashboardProps {
  destination: TravelDestination
}

export function TravelDashboard({ destination }: TravelDashboardProps) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <MapPin className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">{destination.name}</h2>
          <p className="text-muted-foreground">{destination.country}</p>
        </div>
      </div>

      {/* Main Grid - Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Row 1: Weather, Budget, Best Time */}
        <WeatherCard weather={destination.weather} />
        <BudgetCard budget={destination.budget} />
        <BestTimeCard bestTime={destination.bestTimeToVisit} />

        {/* Row 2: Travel Score (spans 2 columns on lg) */}
        <div className="md:col-span-2">
          <TravelScoreCard
            score={destination.travelScore}
            recommendation={destination.recommendation}
          />
        </div>
        <RecommendationCard recommendation={destination.recommendation} />

        {/* Row 3: Safety, Transport, Stays */}
        <SafetyCard safety={destination.safety} />
        <TransportCard transport={destination.transport} />
        <StaysCard stays={destination.stays} />
      </div>

      {/* History, Attractions & Nearby Places Section */}
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 text-sm">
            1
          </span>
          History & Must-Visit Places
        </h3>
        <HistoryAttractions destination={destination} />
      </div>

      {/* Detailed Travel Guide Section */}
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm">
            2
          </span>
          Complete Travel Guide
        </h3>
        <DetailedSuggestion 
          suggestion={destination.detailedSuggestion} 
          destinationName={destination.name}
        />
      </div>

      {/* Feedback Section */}
      <div>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500 text-sm">
            3
          </span>
          Share Your Feedback
        </h3>
        <FeedbackSection destination={destination.name} />
      </div>
    </div>
  )
}
