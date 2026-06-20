"use client"

import { Wallet, CreditCard } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TravelDestination } from "@/lib/travel-data"

interface BudgetCardProps {
  budget: TravelDestination["budget"]
}

const budgetColors = {
  low: "bg-success/20 text-success border-success/30",
  medium: "bg-warning/20 text-warning border-warning/30",
  high: "bg-destructive/20 text-destructive border-destructive/30",
}

export function BudgetCard({ budget }: BudgetCardProps) {
  return (
    <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            Budget Estimate
          </div>
          <Badge className={`${budgetColors[budget.level]} capitalize`}>
            {budget.level}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="text-3xl font-bold">
            {budget.currency} {budget.dailyEstimate.min.toLocaleString()} - {budget.dailyEstimate.max.toLocaleString()}
          </div>
          <div className="text-muted-foreground text-sm">per day</div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Accommodation
            </span>
            <span className="font-medium">{budget.breakdown.accommodation}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Food</span>
            <span className="font-medium">{budget.breakdown.food}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Transport</span>
            <span className="font-medium">{budget.breakdown.transport}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Activities</span>
            <span className="font-medium">{budget.breakdown.activities}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
