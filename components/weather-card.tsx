"use client"

import { Sun, Cloud, CloudSun, CloudFog, Droplets, Wind } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TravelDestination } from "@/lib/travel-data"

interface WeatherCardProps {
  weather: TravelDestination["weather"]
}

const weatherIcons: Record<string, React.ReactNode> = {
  sun: <Sun className="h-12 w-12 text-warning" />,
  cloud: <Cloud className="h-12 w-12 text-muted-foreground" />,
  "cloud-sun": <CloudSun className="h-12 w-12 text-warning" />,
  "cloud-fog": <CloudFog className="h-12 w-12 text-muted-foreground" />,
}

export function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <Sun className="h-5 w-5 text-primary" />
          Current Weather
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-4xl font-bold">{weather.temperature}°C</div>
            <div className="text-muted-foreground mt-1">{weather.condition}</div>
          </div>
          <div className="p-4 bg-muted/50 rounded-xl">
            {weatherIcons[weather.icon] || weatherIcons.sun}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Droplets className="h-4 w-4 text-primary" />
            <span>Humidity: {weather.humidity}%</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Wind className="h-4 w-4 text-accent" />
            <span>Wind: {weather.windSpeed} km/h</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
