"use client"

import { 
  MapPin, 
  Calendar, 
  Backpack, 
  Lightbulb, 
  Star, 
  UtensilsCrossed, 
  Wallet,
  ChevronDown,
  ChevronUp
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TravelDestination } from "@/lib/travel-data"
import { useState } from "react"

interface DetailedSuggestionProps {
  suggestion: TravelDestination["detailedSuggestion"]
  destinationName: string
}

export function DetailedSuggestion({ suggestion, destinationName }: DetailedSuggestionProps) {
  const [expandedDay, setExpandedDay] = useState<number | null>(1)

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div>
            <Badge variant="secondary" className="mb-3 bg-primary/10 text-primary border-0">
              Personalized Travel Guide
            </Badge>
            <CardTitle className="text-xl md:text-2xl">{suggestion.title}</CardTitle>
          </div>
          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <MapPin className="h-6 w-6 text-primary" />
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed mt-4">
          {suggestion.overview}
        </p>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Itinerary Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-lg">Suggested Itinerary</h3>
          </div>
          <div className="space-y-3">
            {suggestion.itinerary.map((day) => (
              <div
                key={day.day}
                className="border border-border/50 rounded-lg overflow-hidden bg-background/50"
              >
                <button
                  onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-medium">
                      {day.day}
                    </span>
                    <span className="font-medium">{day.title}</span>
                  </div>
                  {expandedDay === day.day ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </button>
                {expandedDay === day.day && (
                  <div className="px-4 pb-4 pt-2 border-t border-border/30">
                    <ul className="space-y-2">
                      {day.activities.map((activity, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Grid of Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Best Experiences */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              <h3 className="font-semibold">Must-Do Experiences</h3>
            </div>
            <ul className="space-y-2">
              {suggestion.bestExperiences.map((exp, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-yellow-500 mt-2 shrink-0" />
                  {exp}
                </li>
              ))}
            </ul>
          </div>

          {/* Food Recommendations */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="h-5 w-5 text-orange-500" />
              <h3 className="font-semibold">Food to Try</h3>
            </div>
            <ul className="space-y-2">
              {suggestion.foodRecommendations.map((food, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                  {food}
                </li>
              ))}
            </ul>
          </div>

          {/* Packing List */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Backpack className="h-5 w-5 text-blue-500" />
              <h3 className="font-semibold">Packing Essentials</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestion.packingList.map((item, idx) => (
                <Badge key={idx} variant="outline" className="text-xs font-normal">
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          {/* Budget Tips */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-green-500" />
              <h3 className="font-semibold">Budget Tips</h3>
            </div>
            <ul className="space-y-2">
              {suggestion.budgetTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Local Tips */}
        <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Local Insider Tips</h3>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestion.localTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
