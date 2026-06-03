"use client"

import { Calendar, Clock, Users, DollarSign, TrendingUp, AlertCircle, CheckCircle, ArrowRight, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

const todayAppointments = [
  {
    id: 1,
    time: "09:00 AM",
    patient: "John Doe",
    type: "Routine Checkup",
    status: "completed",
    room: "101",
  },
  {
    id: 2,
    time: "10:30 AM",
    patient: "Sarah Wilson",
    type: "Teeth Cleaning",
    status: "in-progress",
    room: "101",
  },
  {
    id: 3,
    time: "12:00 PM",
    patient: "Michael Brown",
    type: "Root Canal",
    status: "upcoming",
    room: "102",
  },
  {
    id: 4,
    time: "02:30 PM",
    patient: "Emily Davis",
    type: "Consultation",
    status: "upcoming",
    room: "101",
  },
  {
    id: 5,
    time: "04:00 PM",
    patient: "Robert Martinez",
    type: "Crown Fitting",
    status: "upcoming",
    room: "103",
  },
]

const recentPatients = [
  { id: 1, name: "John Doe", lastVisit: "Today", nextVisit: "In 6 months", avatar: "JD" },
  { id: 2, name: "Sarah Wilson", lastVisit: "Today", nextVisit: "In 2 weeks", avatar: "SW" },
  { id: 3, name: "Michael Brown", lastVisit: "Yesterday", nextVisit: "Tomorrow", avatar: "MB" },
  { id: 4, name: "Emily Davis", lastVisit: "2 days ago", nextVisit: "Today", avatar: "ED" },
]

const alerts = [
  { id: 1, type: "warning", message: "Lab results pending for Michael Brown", time: "2 hours ago" },
  { id: 2, type: "info", message: "New appointment request from Lisa Anderson", time: "3 hours ago" },
  { id: 3, type: "success", message: "Treatment plan approved for Robert Martinez", time: "5 hours ago" },
]

function getStatusColor(status: string) {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800"
    case "in-progress":
      return "bg-blue-100 text-blue-800"
    case "upcoming":
      return "bg-gray-100 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

function getAlertIcon(type: string) {
  switch (type) {
    case "warning":
      return <AlertCircle className="h-4 w-4 text-yellow-600" />
    case "success":
      return <CheckCircle className="h-4 w-4 text-green-600" />
    default:
      return <AlertCircle className="h-4 w-4 text-blue-600" />
  }
}

export default function DoctorDashboard() {
  const completedAppointments = todayAppointments.filter((a) => a.status === "completed").length
  const totalAppointments = todayAppointments.length
  const progressPercentage = (completedAppointments / totalAppointments) * 100

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Good Morning, Dr. Johnson</h1>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your patients today
          </p>
        </div>
        <Button asChild>
          <Link href="/doctor/schedule">
            <Calendar className="mr-2 h-4 w-4" />
            View Full Schedule
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-blue-100 p-3">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalAppointments}</p>
                <p className="text-sm text-muted-foreground">Today&apos;s Appointments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-green-100 p-3">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">156</p>
                <p className="text-sm text-muted-foreground">Active Patients</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-purple-100 p-3">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">42</p>
                <p className="text-sm text-muted-foreground">Hours This Week</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-orange-100 p-3">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">98%</p>
                <p className="text-sm text-muted-foreground">Patient Satisfaction</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's Schedule */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Today&apos;s Schedule</CardTitle>
              <CardDescription>
                {completedAppointments} of {totalAppointments} appointments completed
              </CardDescription>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{Math.round(progressPercentage)}%</p>
              <Progress value={progressPercentage} className="w-24 h-2" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    appointment.status === "in-progress" ? "border-primary bg-primary/5" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[70px]">
                      <p className="font-semibold">{appointment.time}</p>
                      <p className="text-xs text-muted-foreground">Room {appointment.room}</p>
                    </div>
                    <div>
                      <p className="font-medium">{appointment.patient}</p>
                      <p className="text-sm text-muted-foreground">{appointment.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status === "in-progress" ? "In Progress" : appointment.status}
                    </Badge>
                    {appointment.status === "upcoming" && (
                      <Button size="sm">Start</Button>
                    )}
                    {appointment.status === "in-progress" && (
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alerts & Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Alerts & Notifications</CardTitle>
            <CardDescription>Recent updates requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex gap-3 p-3 rounded-lg bg-muted/50">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <p className="text-sm">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4">
              View All Notifications
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Patients */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Patients</CardTitle>
            <CardDescription>Patients you&apos;ve seen recently</CardDescription>
          </div>
          <Button variant="outline" asChild>
            <Link href="/doctor/patients">
              View All Patients
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {recentPatients.map((patient) => (
              <div
                key={patient.id}
                className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <Avatar>
                  <AvatarFallback>{patient.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{patient.name}</p>
                  <p className="text-xs text-muted-foreground">Last: {patient.lastVisit}</p>
                  <p className="text-xs text-muted-foreground">Next: {patient.nextVisit}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
