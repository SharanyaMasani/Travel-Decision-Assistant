"use client"

import { Calendar, Leaf, Snowflake, Sun, CloudRain } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TravelDestination } from "@/lib/travel-data"

interface BestTimeCardProps {
  bestTime: TravelDestination["bestTimeToVisit"]
}

const seasonIcons: Record<string, React.ReactNode> = {
  winter: <Snowflake className="h-5 w-5 text-primary" />,
  spring: <Leaf className="h-5 w-5 text-success" />,
  "spring/summer": <Leaf className="h-5 w-5 text-success" />,
  summer: <Sun className="h-5 w-5 text-warning" />,
  monsoon: <CloudRain className="h-5 w-5 text-primary" />,
  "post-monsoon": <Leaf className="h-5 w-5 text-accent" />,
  "summer/post-monsoon": <Sun className="h-5 w-5 text-warning" />,
}

export function BestTimeCard({ bestTime }: BestTimeCardProps) {
  const seasonKey = bestTime.season.toLowerCase()
  const icon = seasonIcons[seasonKey] || <Calendar className="h-5 w-5 text-primary" />

  return (
    <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Best Time to Visit
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 mb-3">
          {icon}
          <span className="font-semibold text-lg">{bestTime.season}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {bestTime.months.map((month) => (
            <Badge key={month} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              {month}
            </Badge>
          ))}
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {bestTime.reason}
        </p>
      </CardContent>
    </Card>
  )
}
