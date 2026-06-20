"use client"

import { 
  History, 
  MapPin, 
  Star, 
  Navigation, 
  ExternalLink,
  Landmark,
  Mountain,
  TreePine,
  Building2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { TravelDestination } from "@/lib/travel-data"

interface HistoryAttractionsProps {
  destination: TravelDestination
}

function getAttractionIcon(type: string) {
  const lowerType = type.toLowerCase()
  if (lowerType.includes("temple") || lowerType.includes("heritage") || lowerType.includes("palace") || lowerType.includes("fort") || lowerType.includes("monument")) {
    return <Landmark className="h-4 w-4" />
  }
  if (lowerType.includes("mountain") || lowerType.includes("peak") || lowerType.includes("hill") || lowerType.includes("viewpoint")) {
    return <Mountain className="h-4 w-4" />
  }
  if (lowerType.includes("garden") || lowerType.includes("wildlife") || lowerType.includes("natural")) {
    return <TreePine className="h-4 w-4" />
  }
  return <Building2 className="h-4 w-4" />
}

function openGoogleMaps(lat: number, lng: number, name: string) {
  const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${encodeURIComponent(name)}`
  window.open(url, '_blank')
}

function openGoogleSearch(query: string) {
  const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`
  window.open(url, '_blank')
}

export function HistoryAttractions({ destination }: HistoryAttractionsProps) {
  return (
    <div className="space-y-6">
      {/* History Card */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div>
              <Badge variant="secondary" className="mb-3 bg-amber-500/10 text-amber-600 border-0">
                Rich Heritage
              </Badge>
              <CardTitle className="text-xl flex items-center gap-2">
                <History className="h-5 w-5 text-amber-500" />
                {destination.history.title}
              </CardTitle>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => openGoogleSearch(`${destination.name} India history`)}
            >
              Learn More
              <ExternalLink className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            {destination.history.content}
          </p>
          <div className="flex items-center gap-2 text-sm">
            <Badge variant="outline" className="bg-amber-500/5">
              {destination.history.established}
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
            {destination.history.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                {highlight}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Popular Attractions Card */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              Popular Attractions
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => openGoogleMaps(destination.coordinates.lat, destination.coordinates.lng, destination.name)}
            >
              <MapPin className="h-3 w-3 mr-1" />
              Open in Maps
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {destination.popularAttractions.map((attraction, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-background hover:border-primary/30 transition-all group cursor-pointer"
                onClick={() => window.open(attraction.googleMapsUrl, '_blank')}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      {getAttractionIcon(attraction.type)}
                    </div>
                    <div>
                      <h4 className="font-semibold group-hover:text-primary transition-colors">
                        {attraction.name}
                      </h4>
                      <Badge variant="secondary" className="text-xs mt-1">
                        {attraction.type}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm font-medium">{attraction.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {attraction.description}
                </p>
                <div className="flex items-center gap-1 text-xs text-primary mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Navigation className="h-3 w-3" />
                  View on Google Maps
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Nearby Places Card */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl flex items-center gap-2">
              <Navigation className="h-5 w-5 text-blue-500" />
              Nearby Tourist Spots
            </CardTitle>
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 border-0">
              Day Trips
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {destination.nearbyPlaces.map((place, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-3 rounded-lg border border-border/50 bg-background/50 hover:bg-background hover:border-blue-500/30 transition-all cursor-pointer group"
                onClick={() => openGoogleSearch(`${place.name} ${destination.country} tourism`)}
              >
                <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold truncate group-hover:text-blue-500 transition-colors">
                      {place.name}
                    </h4>
                    <Badge variant="outline" className="text-xs shrink-0 ml-2">
                      {place.distance}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {place.type} - {place.description}
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Google Maps Embed */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-red-500" />
            Location on Map
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="relative w-full h-[300px] md:h-[400px]">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d50000!2d${destination.coordinates.lng}!3d${destination.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1&q=${encodeURIComponent(destination.name + ', India')}`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map of ${destination.name}`}
              className="rounded-b-lg"
            />
          </div>
          <div className="p-4 bg-background/80 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Coordinates: {destination.coordinates.lat.toFixed(4)}, {destination.coordinates.lng.toFixed(4)}
            </div>
            <Button
              variant="default"
              size="sm"
              onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination.coordinates.lat},${destination.coordinates.lng}`, '_blank')}
            >
              <Navigation className="h-4 w-4 mr-2" />
              Get Directions
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
