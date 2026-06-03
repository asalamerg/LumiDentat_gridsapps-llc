"use client"

import { useState } from "react"
import { Calendar, Clock, User, MapPin, Phone, Video, MoreHorizontal, Plus, Filter, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

const appointments = [
  {
    id: 1,
    date: "2024-01-15",
    time: "09:00 AM",
    doctor: "Dr. Sarah Johnson",
    specialty: "General Dentistry",
    type: "Routine Checkup",
    status: "upcoming",
    location: "Room 101",
    isVirtual: false,
  },
  {
    id: 2,
    date: "2024-01-22",
    time: "02:30 PM",
    doctor: "Dr. Michael Chen",
    specialty: "Orthodontics",
    type: "Braces Adjustment",
    status: "upcoming",
    location: "Room 205",
    isVirtual: false,
  },
  {
    id: 3,
    date: "2024-01-08",
    time: "11:00 AM",
    doctor: "Dr. Emily Rodriguez",
    specialty: "Cosmetic Dentistry",
    type: "Teeth Whitening Consultation",
    status: "completed",
    location: "Virtual",
    isVirtual: true,
  },
  {
    id: 4,
    date: "2023-12-20",
    time: "10:30 AM",
    doctor: "Dr. Sarah Johnson",
    specialty: "General Dentistry",
    type: "Dental Cleaning",
    status: "completed",
    location: "Room 101",
    isVirtual: false,
  },
  {
    id: 5,
    date: "2023-12-05",
    time: "03:00 PM",
    doctor: "Dr. James Wilson",
    specialty: "Oral Surgery",
    type: "Wisdom Tooth Extraction",
    status: "completed",
    location: "Room 301",
    isVirtual: false,
  },
  {
    id: 6,
    date: "2023-11-15",
    time: "09:30 AM",
    doctor: "Dr. Sarah Johnson",
    specialty: "General Dentistry",
    type: "Filling Replacement",
    status: "cancelled",
    location: "Room 101",
    isVirtual: false,
  },
]

function getStatusColor(status: string) {
  switch (status) {
    case "upcoming":
      return "bg-blue-100 text-blue-800"
    case "completed":
      return "bg-green-100 text-green-800"
    case "cancelled":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function PatientAppointmentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterDoctor, setFilterDoctor] = useState("all")

  const upcomingAppointments = appointments.filter((apt) => apt.status === "upcoming")
  const pastAppointments = appointments.filter((apt) => apt.status === "completed" || apt.status === "cancelled")

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Appointments</h1>
          <p className="text-muted-foreground">Manage and view all your dental appointments</p>
        </div>
        <Button asChild>
          <Link href="/booking">
            <Plus className="mr-2 h-4 w-4" />
            Book New Appointment
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search appointments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filterDoctor} onValueChange={setFilterDoctor}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by doctor" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Doctors</SelectItem>
            <SelectItem value="sarah">Dr. Sarah Johnson</SelectItem>
            <SelectItem value="michael">Dr. Michael Chen</SelectItem>
            <SelectItem value="emily">Dr. Emily Rodriguez</SelectItem>
            <SelectItem value="james">Dr. James Wilson</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="past">
            Past ({pastAppointments.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingAppointments.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Upcoming Appointments</h3>
                <p className="text-muted-foreground text-center mb-4">
                  You don&apos;t have any scheduled appointments.
                </p>
                <Button asChild>
                  <Link href="/booking">Book an Appointment</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {upcomingAppointments.map((appointment) => (
                <Card key={appointment.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="bg-primary/5 p-6 flex flex-col items-center justify-center md:w-32">
                        <span className="text-3xl font-bold text-primary">
                          {new Date(appointment.date).getDate()}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {new Date(appointment.date).toLocaleDateString("en-US", { month: "short" })}
                        </span>
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-lg">{appointment.type}</h3>
                              <Badge className={getStatusColor(appointment.status)}>
                                {appointment.status}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <User className="h-4 w-4" />
                                {appointment.doctor}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {appointment.time}
                              </div>
                              <div className="flex items-center gap-1">
                                {appointment.isVirtual ? (
                                  <Video className="h-4 w-4" />
                                ) : (
                                  <MapPin className="h-4 w-4" />
                                )}
                                {appointment.location}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                          </div>
                          <div className="flex gap-2">
                            {appointment.isVirtual && (
                              <Button size="sm" variant="outline">
                                <Video className="mr-2 h-4 w-4" />
                                Join Call
                              </Button>
                            )}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button size="sm" variant="ghost">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>Reschedule</DropdownMenuItem>
                                <DropdownMenuItem>Add to Calendar</DropdownMenuItem>
                                <DropdownMenuItem>Get Directions</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">
                                  Cancel Appointment
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <div className="grid gap-4">
            {pastAppointments.map((appointment) => (
              <Card key={appointment.id} className="overflow-hidden opacity-80">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="bg-muted/50 p-6 flex flex-col items-center justify-center md:w-32">
                      <span className="text-3xl font-bold text-muted-foreground">
                        {new Date(appointment.date).getDate()}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {new Date(appointment.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-lg">{appointment.type}</h3>
                            <Badge className={getStatusColor(appointment.status)}>
                              {appointment.status}
                            </Badge>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              {appointment.doctor}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {appointment.time}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {appointment.status === "completed" && (
                            <>
                              <Button size="sm" variant="outline">View Notes</Button>
                              <Button size="sm" variant="outline">Book Follow-up</Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
