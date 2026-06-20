"use client"

import { TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TravelDestination } from "@/lib/travel-data"

interface TravelScoreCardProps {
  score: TravelDestination["travelScore"]
  recommendation: TravelDestination["recommendation"]
}

export function TravelScoreCard({ score, recommendation }: TravelScoreCardProps) {
  const getScoreColor = (value: number) => {
    if (value >= 8) return "text-success"
    if (value >= 6) return "text-warning"
    return "text-destructive"
  }

  const getScoreBarColor = (value: number) => {
    if (value >= 8) return "bg-success"
    if (value >= 6) return "bg-warning"
    return "bg-destructive"
  }

  const scoreCategories = [
    { label: "Weather", value: score.weather },
    { label: "Budget", value: score.budget },
    { label: "Safety", value: score.safety },
    { label: "Seasonal", value: score.seasonal },
    { label: "Conditions", value: score.conditions },
  ]

  return (
    <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Travel Score
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6 mb-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center border-4 border-primary/30">
              <div className="text-center">
                <div className={`text-3xl font-bold ${getScoreColor(score.overall)}`}>
                  {score.overall}
                </div>
                <div className="text-xs text-muted-foreground">/10</div>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-sm text-foreground font-medium mb-1">Recommendation</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {recommendation.summary}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {scoreCategories.map(({ label, value }) => (
            <div key={label} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className={`font-medium ${getScoreColor(value)}`}>{value}/10</span>
              </div>
              <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getScoreBarColor(value)} rounded-full transition-all duration-500`}
                  style={{ width: `${value * 10}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
