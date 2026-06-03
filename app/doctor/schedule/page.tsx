"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Plus, Clock, User, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const timeSlots = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
]

const appointments = [
  { id: 1, day: 1, time: "09:00 AM", patient: "John Doe", type: "Checkup", duration: 1, color: "bg-blue-100 border-blue-300 text-blue-800" },
  { id: 2, day: 1, time: "11:00 AM", patient: "Sarah Wilson", type: "Cleaning", duration: 1, color: "bg-green-100 border-green-300 text-green-800" },
  { id: 3, day: 2, time: "10:00 AM", patient: "Michael Brown", type: "Root Canal", duration: 2, color: "bg-orange-100 border-orange-300 text-orange-800" },
  { id: 4, day: 2, time: "02:00 PM", patient: "Emily Davis", type: "Consultation", duration: 1, color: "bg-purple-100 border-purple-300 text-purple-800" },
  { id: 5, day: 3, time: "09:00 AM", patient: "Robert Martinez", type: "Crown", duration: 2, color: "bg-pink-100 border-pink-300 text-pink-800" },
  { id: 6, day: 4, time: "11:00 AM", patient: "Lisa Anderson", type: "Filling", duration: 1, color: "bg-cyan-100 border-cyan-300 text-cyan-800" },
  { id: 7, day: 4, time: "03:00 PM", patient: "David Thompson", type: "Extraction", duration: 1, color: "bg-red-100 border-red-300 text-red-800" },
  { id: 8, day: 5, time: "10:00 AM", patient: "Jennifer White", type: "Whitening", duration: 1, color: "bg-yellow-100 border-yellow-300 text-yellow-800" },
]

function getWeekDates(date: Date) {
  const week = []
  const startOfWeek = new Date(date)
  startOfWeek.setDate(date.getDate() - date.getDay())
  
  for (let i = 0; i < 7; i++) {
    const day = new Date(startOfWeek)
    day.setDate(startOfWeek.getDate() + i)
    week.push(day)
  }
  return week
}

export default function DoctorSchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<"week" | "day">("week")
  
  const weekDates = getWeekDates(currentDate)
  
  const navigateWeek = (direction: number) => {
    const newDate = new Date(currentDate)
    newDate.setDate(currentDate.getDate() + (direction * 7))
    setCurrentDate(newDate)
  }

  const getAppointmentsForSlot = (dayIndex: number, time: string) => {
    return appointments.filter(apt => apt.day === dayIndex && apt.time === time)
  }

  const formatDateRange = () => {
    const start = weekDates[0]
    const end = weekDates[6]
    const startMonth = start.toLocaleDateString('en-US', { month: 'short' })
    const endMonth = end.toLocaleDateString('en-US', { month: 'short' })
    const year = start.getFullYear()
    
    if (startMonth === endMonth) {
      return `${startMonth} ${start.getDate()} - ${end.getDate()}, ${year}`
    }
    return `${startMonth} ${start.getDate()} - ${endMonth} ${end.getDate()}, ${year}`
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Schedule</h1>
          <p className="text-muted-foreground">Manage your appointments and availability</p>
        </div>
        <div className="flex gap-2">
          <Select value={view} onValueChange={(v) => setView(v as "week" | "day")}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Week View</SelectItem>
              <SelectItem value="day">Day View</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Block Time
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" onClick={() => navigateWeek(-1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-lg font-semibold">{formatDateRange()}</h2>
              <Button variant="outline" size="icon" onClick={() => navigateWeek(1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline" onClick={() => setCurrentDate(new Date())}>
              Today
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header */}
              <div className="grid grid-cols-8 border-b">
                <div className="p-3 text-center text-sm font-medium text-muted-foreground border-r">
                  Time
                </div>
                {weekDates.map((date, index) => {
                  const isToday = date.toDateString() === new Date().toDateString()
                  return (
                    <div
                      key={index}
                      className={`p-3 text-center border-r last:border-r-0 ${
                        isToday ? "bg-primary/5" : ""
                      }`}
                    >
                      <p className="text-sm font-medium text-muted-foreground">
                        {weekDays[index]}
                      </p>
                      <p className={`text-lg font-bold ${isToday ? "text-primary" : ""}`}>
                        {date.getDate()}
                      </p>
                    </div>
                  )
                })}
              </div>

              {/* Time Slots */}
              {timeSlots.map((time, timeIndex) => (
                <div key={time} className="grid grid-cols-8 border-b last:border-b-0">
                  <div className="p-3 text-center text-sm text-muted-foreground border-r">
                    {time}
                  </div>
                  {weekDates.map((date, dayIndex) => {
                    const dayAppointments = getAppointmentsForSlot(dayIndex, time)
                    const isToday = date.toDateString() === new Date().toDateString()
                    return (
                      <div
                        key={dayIndex}
                        className={`min-h-[60px] p-1 border-r last:border-r-0 ${
                          isToday ? "bg-primary/5" : ""
                        }`}
                      >
                        {dayAppointments.map((apt) => (
                          <div
                            key={apt.id}
                            className={`p-2 rounded text-xs border cursor-pointer hover:shadow-md transition-shadow ${apt.color}`}
                            style={{ minHeight: apt.duration > 1 ? `${apt.duration * 60}px` : "auto" }}
                          >
                            <p className="font-semibold truncate">{apt.patient}</p>
                            <p className="truncate">{apt.type}</p>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Appointment Types</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-100 border border-blue-300"></div>
              <span className="text-sm">Checkup</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-100 border border-green-300"></div>
              <span className="text-sm">Cleaning</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-orange-100 border border-orange-300"></div>
              <span className="text-sm">Root Canal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-purple-100 border border-purple-300"></div>
              <span className="text-sm">Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-pink-100 border border-pink-300"></div>
              <span className="text-sm">Crown</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-cyan-100 border border-cyan-300"></div>
              <span className="text-sm">Filling</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-red-100 border border-red-300"></div>
              <span className="text-sm">Extraction</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-yellow-100 border border-yellow-300"></div>
              <span className="text-sm">Whitening</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
