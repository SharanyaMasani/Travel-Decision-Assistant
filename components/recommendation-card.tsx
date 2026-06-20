"use client"

import { Star, Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TravelDestination } from "@/lib/travel-data"

interface RecommendationCardProps {
  recommendation: TravelDestination["recommendation"]
}

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  return (
    <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <Star className="h-5 w-5 text-warning" />
          Trip Highlights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {recommendation.highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-border/30 hover:bg-muted/50 transition-colors"
            >
              <div className="h-8 w-8 rounded-full bg-success/20 flex items-center justify-center shrink-0">
                <Check className="h-4 w-4 text-success" />
              </div>
              <span className="text-sm font-medium">{highlight}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
