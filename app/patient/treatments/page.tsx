"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, FileText, Download, Eye } from "lucide-react"
import Link from "next/link"

const treatments = [
  {
    id: 1,
    name: "Professional Teeth Whitening",
    doctor: "Dr. Sarah Johnson",
    date: "April 15, 2026",
    time: "10:30 AM",
    status: "completed",
    category: "Cosmetic",
    notes: "Patient achieved 4 shades whiter. Excellent results.",
    files: ["treatment-summary.pdf", "before-after.jpg"],
  },
  {
    id: 2,
    name: "Dental Filling - Upper Right Molar",
    doctor: "Dr. Michael Chen",
    date: "March 22, 2026",
    time: "2:00 PM",
    status: "completed",
    category: "Restorative",
    notes: "Composite filling placed. No complications.",
    files: ["xray-post-treatment.jpg"],
  },
  {
    id: 3,
    name: "Root Canal Treatment",
    doctor: "Dr. Emily Rodriguez",
    date: "February 10, 2026",
    time: "11:00 AM",
    status: "completed",
    category: "Endodontics",
    notes: "Successful root canal on lower left premolar. Crown recommended.",
    files: ["root-canal-report.pdf", "xray-final.jpg"],
  },
]

export default function TreatmentHistory() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Treatment History</h1>
        <p className="text-muted-foreground">Complete record of all your dental treatments</p>
      </div>

      <div className="space-y-4">
        {treatments.map((treatment) => (
          <Card key={treatment.id} className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-xl">{treatment.name}</CardTitle>
                    <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                      {treatment.status}
                    </Badge>
                  </div>
                  <CardDescription className="mt-1 flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" /> {treatment.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" /> {treatment.time}
                    </span>
                  </CardDescription>
                </div>
                <Badge variant="secondary">{treatment.category}</Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Treating Doctor</p>
                <p className="font-medium">{treatment.doctor}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Clinical Notes</p>
                <p className="text-sm leading-relaxed text-foreground">{treatment.notes}</p>
              </div>

              {treatment.files.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Attached Files</p>
                  <div className="flex flex-wrap gap-2">
                    {treatment.files.map((file, index) => (
                      <Button key={index} variant="outline" size="sm" className="gap-2">
                        <FileText className="h-4 w-4" />
                        {file}
                        <Download className="h-3 w-3 ml-1" />
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Eye className="h-4 w-4" /> View Details
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/patient/records">View Full Record</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}