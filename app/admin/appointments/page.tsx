"use client"

import { useState } from "react"
import { Search, Filter, Plus, Calendar, Clock, User, MoreHorizontal, CheckCircle, XCircle, Clock3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const appointments = [
  { id: 1, patient: "John Doe", doctor: "Dr. Sarah Johnson", date: "2024-01-15", time: "09:00 AM", type: "Checkup", status: "confirmed", room: "101" },
  { id: 2, patient: "Sarah Wilson", doctor: "Dr. Sarah Johnson", date: "2024-01-15", time: "10:30 AM", type: "Cleaning", status: "confirmed", room: "101" },
  { id: 3, patient: "Michael Brown", doctor: "Dr. James Wilson", date: "2024-01-15", time: "11:00 AM", type: "Root Canal", status: "in-progress", room: "102" },
  { id: 4, patient: "Emily Davis", doctor: "Dr. Michael Chen", date: "2024-01-15", time: "02:00 PM", type: "Consultation", status: "pending", room: "103" },
  { id: 5, patient: "Robert Martinez", doctor: "Dr. Emily Rodriguez", date: "2024-01-15", time: "03:30 PM", type: "Crown", status: "confirmed", room: "104" },
  { id: 6, patient: "Lisa Anderson", doctor: "Dr. Sarah Johnson", date: "2024-01-16", time: "09:00 AM", type: "Filling", status: "confirmed", room: "101" },
  { id: 7, patient: "David Thompson", doctor: "Dr. James Wilson", date: "2024-01-16", time: "10:00 AM", type: "Extraction", status: "pending", room: "102" },
  { id: 8, patient: "Jennifer White", doctor: "Dr. Michael Chen", date: "2024-01-16", time: "11:30 AM", type: "Whitening", status: "cancelled", room: "103" },
]

function getStatusColor(status: string) {
  switch (status) {
    case "confirmed": return "bg-green-100 text-green-800"
    case "pending": return "bg-yellow-100 text-yellow-800"
    case "in-progress": return "bg-blue-100 text-blue-800"
    case "completed": return "bg-gray-100 text-gray-800"
    case "cancelled": return "bg-red-100 text-red-800"
    default: return "bg-gray-100 text-gray-800"
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "confirmed": return <CheckCircle className="h-4 w-4" />
    case "pending": return <Clock3 className="h-4 w-4" />
    case "cancelled": return <XCircle className="h-4 w-4" />
    default: return <Clock3 className="h-4 w-4" />
  }
}

export default function AdminAppointmentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterDoctor, setFilterDoctor] = useState("all")

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch = apt.patient.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || apt.status === filterStatus
    const matchesDoctor = filterDoctor === "all" || apt.doctor.includes(filterDoctor)
    return matchesSearch && matchesStatus && matchesDoctor
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
          <p className="text-muted-foreground">Manage all clinic appointments</p>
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
              <p className="text-3xl font-bold text-primary">{appointments.length}</p>
              <p className="text-sm text-muted-foreground">Total</p>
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
              <p className="text-3xl font-bold text-red-600">
                {appointments.filter(a => a.status === "cancelled").length}
              </p>
              <p className="text-sm text-muted-foreground">Cancelled</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>All Appointments</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search patients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full sm:w-[200px]"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterDoctor} onValueChange={setFilterDoctor}>
                <SelectTrigger className="w-full sm:w-[160px]">
                  <SelectValue placeholder="Doctor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Doctors</SelectItem>
                  <SelectItem value="Sarah">Dr. Sarah Johnson</SelectItem>
                  <SelectItem value="Michael">Dr. Michael Chen</SelectItem>
                  <SelectItem value="Emily">Dr. Emily Rodriguez</SelectItem>
                  <SelectItem value="James">Dr. James Wilson</SelectItem>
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
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback>
                      {appointment.patient.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{appointment.patient}</p>
                    <p className="text-sm text-muted-foreground">{appointment.type}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <User className="h-4 w-4" />
                    {appointment.doctor}
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {new Date(appointment.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {appointment.time}
                  </div>
                  <Badge variant="outline">Room {appointment.room}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(appointment.status)}>
                    {getStatusIcon(appointment.status)}
                    <span className="ml-1 capitalize">{appointment.status}</span>
                  </Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Reschedule</DropdownMenuItem>
                      <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Cancel</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
