"use client"

import { useState } from "react"
import { MessageSquare, Send, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface FeedbackSectionProps {
  destination: string
}

export function FeedbackSection({ destination }: FeedbackSectionProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [helpful, setHelpful] = useState<boolean | null>(null)
  const [suggestion, setSuggestion] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    // In a real app, this would send feedback to an API
    console.log({ destination, rating, helpful, suggestion })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm">
        <CardContent className="py-8 text-center">
          <div className="h-16 w-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="h-8 w-8 text-success" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Thank You!</h3>
          <p className="text-muted-foreground">
            Your feedback helps us improve our recommendations.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          Feedback
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <p className="text-sm font-medium mb-3">Was this recommendation useful?</p>
          <div className="flex gap-3">
            <Button
              variant={helpful === true ? "default" : "outline"}
              size="sm"
              onClick={() => setHelpful(true)}
              className={helpful === true ? "bg-success hover:bg-success/90" : ""}
            >
              Yes, helpful!
            </Button>
            <Button
              variant={helpful === false ? "default" : "outline"}
              size="sm"
              onClick={() => setHelpful(false)}
              className={helpful === false ? "bg-destructive hover:bg-destructive/90" : ""}
            >
              Not really
            </Button>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-3">Rate your experience (1-5)</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="p-1 transition-transform hover:scale-110"
              >
                <Star
                  className={`h-8 w-8 transition-colors ${
                    star <= (hoveredRating || rating)
                      ? "text-warning fill-warning"
                      : "text-muted-foreground"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-3">Any suggestions?</p>
          <Textarea
            placeholder="Tell us how we can improve..."
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            className="bg-muted/30 border-border/50 resize-none"
            rows={3}
          />
        </div>

        <Button onClick={handleSubmit} className="w-full gap-2">
          <Send className="h-4 w-4" />
          Submit Feedback
        </Button>
      </CardContent>
    </Card>
  )
}
