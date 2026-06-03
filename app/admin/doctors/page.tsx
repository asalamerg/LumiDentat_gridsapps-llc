"use client"

import { useState } from "react"
import { Search, Filter, Plus, Mail, Phone, MoreHorizontal, Eye, Calendar, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch"

const doctors = [
  { id: 1, name: "Dr. Sarah Johnson", email: "sarah.johnson@centerdental.com", phone: "+1 (555) 123-4567", specialty: "General Dentistry", patients: 156, rating: 4.9, revenue: "$12,450", status: "active", accepting: true },
  { id: 2, name: "Dr. Michael Chen", email: "michael.chen@centerdental.com", phone: "+1 (555) 234-5678", specialty: "Orthodontics", patients: 98, rating: 4.8, revenue: "$15,200", status: "active", accepting: true },
  { id: 3, name: "Dr. Emily Rodriguez", email: "emily.rodriguez@centerdental.com", phone: "+1 (555) 345-6789", specialty: "Cosmetic Dentistry", patients: 87, rating: 4.9, revenue: "$18,300", status: "active", accepting: false },
  { id: 4, name: "Dr. James Wilson", email: "james.wilson@centerdental.com", phone: "+1 (555) 456-7890", specialty: "Oral Surgery", patients: 64, rating: 4.7, revenue: "$22,100", status: "active", accepting: true },
  { id: 5, name: "Dr. Amanda Lee", email: "amanda.lee@centerdental.com", phone: "+1 (555) 567-8901", specialty: "Pediatric Dentistry", patients: 120, rating: 4.9, revenue: "$9,800", status: "active", accepting: true },
  { id: 6, name: "Dr. Robert Kim", email: "robert.kim@centerdental.com", phone: "+1 (555) 678-9012", specialty: "Endodontics", patients: 45, rating: 4.6, revenue: "$16,500", status: "on-leave", accepting: false },
]

function getStatusColor(status: string) {
  switch (status) {
    case "active": return "bg-green-100 text-green-800"
    case "on-leave": return "bg-yellow-100 text-yellow-800"
    case "inactive": return "bg-gray-100 text-gray-800"
    default: return "bg-gray-100 text-gray-800"
  }
}

export default function AdminDoctorsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterSpecialty, setFilterSpecialty] = useState("all")

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSpecialty = filterSpecialty === "all" || doctor.specialty === filterSpecialty
    return matchesSearch && matchesSpecialty
  })

  const totalRevenue = doctors.reduce((sum, d) => sum + parseInt(d.revenue.replace(/[$,]/g, "")), 0)
  const totalPatients = doctors.reduce((sum, d) => sum + d.patients, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Doctors</h1>
          <p className="text-muted-foreground">Manage clinic staff and schedules</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Doctor
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{doctors.length}</p>
              <p className="text-sm text-muted-foreground">Total Doctors</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">
                {doctors.filter(d => d.status === "active").length}
              </p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">{totalPatients}</p>
              <p className="text-sm text-muted-foreground">Total Patients</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-purple-600">${totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Monthly Revenue</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>All Doctors</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search doctors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full sm:w-[250px]"
                />
              </div>
              <Select value={filterSpecialty} onValueChange={setFilterSpecialty}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  <SelectItem value="General Dentistry">General Dentistry</SelectItem>
                  <SelectItem value="Orthodontics">Orthodontics</SelectItem>
                  <SelectItem value="Cosmetic Dentistry">Cosmetic Dentistry</SelectItem>
                  <SelectItem value="Oral Surgery">Oral Surgery</SelectItem>
                  <SelectItem value="Pediatric Dentistry">Pediatric Dentistry</SelectItem>
                  <SelectItem value="Endodontics">Endodontics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="flex flex-col gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {doctor.name.split(" ").slice(1).map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{doctor.name}</p>
                      <Badge className={getStatusColor(doctor.status)}>
                        {doctor.status === "on-leave" ? "On Leave" : doctor.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-primary">{doctor.specialty}</p>
                    <div className="flex flex-wrap gap-3 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {doctor.email}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="text-muted-foreground">Patients</p>
                    <p className="font-semibold">{doctor.patients}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Rating</p>
                    <p className="font-semibold flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {doctor.rating}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground">Revenue</p>
                    <p className="font-semibold text-green-600">{doctor.revenue}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Accepting</span>
                    <Switch checked={doctor.accepting} />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Profile</DropdownMenuItem>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>View Schedule</DropdownMenuItem>
                      <DropdownMenuItem>View Patients</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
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
