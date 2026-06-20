"use client"

import { Plane, Train, Bus, Car, Clock, IndianRupee } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TravelDestination } from "@/lib/travel-data"

interface TransportCardProps {
  transport: TravelDestination["transport"]
}

const transportIcons: Record<string, React.ReactNode> = {
  flight: <Plane className="h-5 w-5" />,
  train: <Train className="h-5 w-5" />,
  "train + toy train": <Train className="h-5 w-5" />,
  bus: <Bus className="h-5 w-5" />,
  car: <Car className="h-5 w-5" />,
}

export function TransportCard({ transport }: TransportCardProps) {
  return (
    <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <Plane className="h-5 w-5 text-primary" />
          Transport Options
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transport.options.map((option, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border transition-all duration-300 ${
                option.available
                  ? "bg-muted/30 border-border/30 hover:bg-muted/50"
                  : "bg-muted/10 border-border/10 opacity-50"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {transportIcons[option.type.toLowerCase()] || <Plane className="h-5 w-5" />}
                  </div>
                  <div>
                    <p className="font-medium">{option.type}</p>
                    {!option.available && (
                      <Badge variant="secondary" className="text-xs">
                        Not Available
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              {option.available && (
                <div className="flex items-center gap-4 text-sm text-muted-foreground ml-13">
                  <div className="flex items-center gap-1">
                    <IndianRupee className="h-3 w-3" />
                    <span>{option.estimatedCost}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{option.duration}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
