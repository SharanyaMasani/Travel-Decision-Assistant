"use client"

import { Shield, AlertTriangle, CheckCircle, Info } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TravelDestination } from "@/lib/travel-data"

interface SafetyCardProps {
  safety: TravelDestination["safety"]
}

const safetyConfig = {
  safe: {
    icon: <CheckCircle className="h-5 w-5 text-success" />,
    badge: "bg-success/20 text-success border-success/30",
    label: "Safe",
  },
  moderate: {
    icon: <Info className="h-5 w-5 text-warning" />,
    badge: "bg-warning/20 text-warning border-warning/30",
    label: "Moderate",
  },
  caution: {
    icon: <AlertTriangle className="h-5 w-5 text-destructive" />,
    badge: "bg-destructive/20 text-destructive border-destructive/30",
    label: "Caution",
  },
}

export function SafetyCard({ safety }: SafetyCardProps) {
  const config = safetyConfig[safety.level]

  return (
    <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Safety & Advisory
          </div>
          <Badge className={config.badge}>
            {config.icon}
            <span className="ml-1">{config.label}</span>
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {safety.advisory}
        </p>
        <div className="space-y-2">
          <p className="text-sm font-medium mb-2">Travel Tips:</p>
          <ul className="space-y-2">
            {safety.tips.map((tip, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="text-primary mt-1">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
