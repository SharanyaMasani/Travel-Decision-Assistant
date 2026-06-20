"use client"

import { Building2, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TravelDestination } from "@/lib/travel-data"

interface StaysCardProps {
  stays: TravelDestination["stays"]
}

export function StaysCard({ stays }: StaysCardProps) {
  return (
    <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <Building2 className="h-5 w-5 text-primary" />
          Nearby Stays
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {stays.map((stay, index) => (
            <div
              key={index}
              className="p-4 rounded-lg bg-muted/30 border border-border/30 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium">{stay.name}</p>
                  <Badge variant="secondary" className="text-xs mt-1 bg-secondary/50">
                    {stay.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-warning">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-sm font-medium">{stay.rating}</span>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                {stay.priceRange}/night
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
