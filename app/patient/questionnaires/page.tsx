"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ClipboardList, Clock, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

const questionnaires = [
  {
    id: 1,
    title: "Smile Assessment",
    description: "Evaluate your smile goals and concerns",
    status: "completed",
    completedDate: "April 10, 2026",
    duration: "5 min",
    score: "92%",
  },
  {
    id: 2,
    title: "Implant Eligibility Check",
    description: "Quick assessment for dental implant candidacy",
    status: "pending",
    dueDate: "May 25, 2026",
    duration: "4 min",
  },
  {
    id: 3,
    title: "Post-Treatment Satisfaction Survey",
    description: "Share your experience after recent treatment",
    status: "available",
    duration: "3 min",
  },
  {
    id: 4,
    title: "Oral Health Habits Questionnaire",
    description: "Help us understand your daily dental care routine",
    status: "completed",
    completedDate: "March 5, 2026",
    duration: "6 min",
    score: "78%",
  },
]

export default function Questionnaires() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Questionnaires & Surveys</h1>
        <p className="text-muted-foreground">Complete these to help us provide better care</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {questionnaires.map((q) => (
          <Card key={q.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <ClipboardList className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{q.title}</CardTitle>
                    <CardDescription>{q.description}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{q.duration}</span>
                </div>

                {q.status === "completed" && (
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-700">Completed</Badge>
                    <span className="text-sm text-muted-foreground">on {q.completedDate}</span>
                    {q.score && <span className="text-sm font-medium text-green-600">• {q.score}</span>}
                  </div>
                )}

                {q.status === "pending" && (
                  <Badge variant="outline" className="border-orange-300 text-orange-600">Due {q.dueDate}</Badge>
                )}

                {q.status === "available" && (
                  <Badge variant="secondary">Ready to complete</Badge>
                )}
              </div>

              <div className="pt-4">
                {q.status === "completed" ? (
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`/patient/questionnaires/${q.id}`}>View Results</Link>
                  </Button>
                ) : (
                  <Button className="w-full" asChild>
                    <Link href={`/patient/questionnaires/${q.id}`}>
                      {q.status === "pending" ? "Start Now" : "Begin Questionnaire"}
                    </Link>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-muted/50">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div>
            <p className="font-medium">Why do we ask these questions?</p>
            <p className="text-sm text-muted-foreground">
              Your answers help us personalize your treatment plan and track your progress over time.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}