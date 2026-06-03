"use client"

import { useState } from "react"
import { Calendar, Clock, User, Search, Filter, CheckCircle, XCircle, Clock3, MoreHorizontal, Phone, Video, MapPin, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const appointments = [
  {
    id: 1,
    patient: "John Doe",
    patientEmail: "john.doe@email.com",
    date: "2024-01-15",
    time: "09:00 AM",
    type: "Routine Checkup",
    status: "confirmed",
    duration: 30,
    room: "101",
    isVirtual: false,
    notes: "Annual checkup",
  },
  {
    id: 2,
    patient: "Sarah Wilson",
    patientEmail: "sarah.w@email.com",
    date: "2024-01-15",
    time: "10:30 AM",
    type: "Teeth Cleaning",
    status: "confirmed",
    duration: 45,
    room: "101",
    isVirtual: false,
    notes: "Regular cleaning",
  },
  {
    id: 3,
    patient: "Michael Brown",
    patientEmail: "m.brown@email.com",
    date: "2024-01-15",
    time: "12:00 PM",
    type: "Root Canal - Follow Up",
    status: "pending",
    duration: 60,
    room: "102",
    isVirtual: false,
    notes: "Post-procedure checkup",
  },
  {
    id: 4,
    patient: "Emily Davis",
    patientEmail: "emily.d@email.com",
    date: "2024-01-15",
    time: "02:30 PM",
    type: "Consultation",
    status: "confirmed",
    duration: 30,
    room: "Virtual",
    isVirtual: true,
    notes: "Discussing whitening options",
  },
  {
    id: 5,
    patient: "Robert Martinez",
    patientEmail: "r.martinez@email.com",
    date: "2024-01-16",
    time: "09:00 AM",
    type: "Crown Fitting",
    status: "confirmed",
    duration: 60,
    room: "103",
    isVirtual: false,
    notes: "Final crown placement",
  },
  {
    id: 6,
    patient: "Lisa Anderson",
    patientEmail: "l.anderson@email.com",
    date: "2024-01-16",
    time: "11:00 AM",
    type: "Filling",
    status: "cancelled",
    duration: 45,
    room: "101",
    isVirtual: false,
    notes: "Cavity filling",
  },
  {
    id: 7,
    patient: "David Thompson",
    patientEmail: "d.thompson@email.com",
    date: "2024-01-17",
    time: "10:00 AM",
    type: "Extraction",
    status: "pending",
    duration: 45,
    room: "102",
    isVirtual: false,
    notes: "Wisdom tooth extraction",
  },
]

const appointmentRequests = [
  {
    id: 101,
    patient: "Jennifer White",
    patientEmail: "j.white@email.com",
    requestedDate: "2024-01-18",
    preferredTime: "Morning",
    type: "Checkup",
    message: "I'd like to schedule a routine checkup. Morning times work best for me.",
    submittedAt: "2024-01-12",
  },
  {
    id: 102,
    patient: "Mark Johnson",
    patientEmail: "m.johnson@email.com",
    requestedDate: "2024-01-19",
    preferredTime: "Afternoon",
    type: "Emergency",
    message: "Experiencing tooth pain. Need to see the doctor as soon as possible.",
    submittedAt: "2024-01-13",
  },
]

function getStatusColor(status: string) {
  switch (status) {
    case "confirmed":
      return "bg-green-100 text-green-800"
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    case "cancelled":
      return "bg-red-100 text-red-800"
    case "completed":
      return "bg-blue-100 text-blue-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "confirmed":
      return <CheckCircle className="h-4 w-4" />
    case "pending":
      return <Clock3 className="h-4 w-4" />
    case "cancelled":
      return <XCircle className="h-4 w-4" />
    default:
      return <Clock3 className="h-4 w-4" />
  }
}

export default function DoctorAppointmentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterDate, setFilterDate] = useState("all")

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch = apt.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.type.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || apt.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const todayAppointments = filteredAppointments.filter(apt => apt.date === "2024-01-15")
  const upcomingAppointments = filteredAppointments.filter(apt => apt.date > "2024-01-15")

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
          <p className="text-muted-foreground">Manage and view all appointments</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Appointment
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{todayAppointments.length}</p>
              <p className="text-sm text-muted-foreground">Today</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">
                {appointments.filter(a => a.status === "confirmed").length}
              </p>
              <p className="text-sm text-muted-foreground">Confirmed</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-yellow-600">
                {appointments.filter(a => a.status === "pending").length}
              </p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">
                {appointmentRequests.length}
              </p>
              <p className="text-sm text-muted-foreground">Requests</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="appointments" className="space-y-4">
        <TabsList>
          <TabsTrigger value="appointments">All Appointments</TabsTrigger>
          <TabsTrigger value="requests">
            Requests
            {appointmentRequests.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {appointmentRequests.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="appointments" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle>Appointment List</CardTitle>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-full sm:w-[200px]"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full sm:w-[150px]">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex flex-col gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback>
                          {appointment.patient.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold">{appointment.patient}</h3>
                          <Badge className={getStatusColor(appointment.status)}>
                            {getStatusIcon(appointment.status)}
                            <span className="ml-1 capitalize">{appointment.status}</span>
                          </Badge>
                        </div>
                        <p className="text-sm font-medium">{appointment.type}</p>
                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(appointment.date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {appointment.time} ({appointment.duration} min)
                          </span>
                          <span className="flex items-center gap-1">
                            {appointment.isVirtual ? (
                              <Video className="h-3 w-3" />
                            ) : (
                              <MapPin className="h-3 w-3" />
                            )}
                            {appointment.room}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {appointment.status === "pending" && (
                        <>
                          <Button size="sm" variant="outline">
                            Confirm
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive">
                            Decline
                          </Button>
                        </>
                      )}
                      {appointment.status === "confirmed" && (
                        <>
                          {appointment.isVirtual && (
                            <Button size="sm">
                              <Video className="mr-2 h-4 w-4" />
                              Start Call
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            Check In
                          </Button>
                        </>
                      )}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Reschedule</DropdownMenuItem>
                          <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                          <DropdownMenuItem>View Patient Profile</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Cancel Appointment
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Appointment Requests</CardTitle>
              <CardDescription>Review and respond to appointment requests</CardDescription>
            </CardHeader>
            <CardContent>
              {appointmentRequests.length === 0 ? (
                <div className="text-center py-8">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">All Caught Up!</h3>
                  <p className="text-muted-foreground">No pending appointment requests</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {appointmentRequests.map((request) => (
                    <div
                      key={request.id}
                      className="p-4 border rounded-lg space-y-4"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback>
                              {request.patient.split(" ").map(n => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold">{request.patient}</h3>
                            <p className="text-sm text-muted-foreground">{request.patientEmail}</p>
                            <div className="flex flex-wrap gap-3 mt-2 text-sm">
                              <Badge variant="secondary">{request.type}</Badge>
                              <span className="text-muted-foreground">
                                Requested: {new Date(request.requestedDate).toLocaleDateString()}
                              </span>
                              <span className="text-muted-foreground">
                                Preferred: {request.preferredTime}
                              </span>
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Submitted: {new Date(request.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <p className="text-sm">{request.message}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button className="flex-1">Accept & Schedule</Button>
                        <Button variant="outline" className="flex-1">
                          Suggest Alternative
                        </Button>
                        <Button variant="ghost" className="text-destructive">
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
