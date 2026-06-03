"use client"

import { useState } from "react"
import { Search, Filter, Plus, Mail, Phone, MoreHorizontal, Eye, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const patients = [
  { id: 1, name: "John Doe", email: "john.doe@email.com", phone: "+1 (555) 123-4567", lastVisit: "2024-01-08", nextVisit: "2024-07-08", status: "active", totalVisits: 12, balance: 0 },
  { id: 2, name: "Sarah Wilson", email: "sarah.w@email.com", phone: "+1 (555) 234-5678", lastVisit: "2024-01-10", nextVisit: "2024-01-24", status: "active", totalVisits: 8, balance: 120 },
  { id: 3, name: "Michael Brown", email: "m.brown@email.com", phone: "+1 (555) 345-6789", lastVisit: "2024-01-05", nextVisit: "2024-01-15", status: "treatment", totalVisits: 15, balance: 595 },
  { id: 4, name: "Emily Davis", email: "emily.d@email.com", phone: "+1 (555) 456-7890", lastVisit: "2024-01-12", nextVisit: null, status: "active", totalVisits: 3, balance: 0 },
  { id: 5, name: "Robert Martinez", email: "r.martinez@email.com", phone: "+1 (555) 567-8901", lastVisit: "2023-12-20", nextVisit: "2024-01-20", status: "followup", totalVisits: 7, balance: 0 },
  { id: 6, name: "Lisa Anderson", email: "l.anderson@email.com", phone: "+1 (555) 678-9012", lastVisit: "2024-01-02", nextVisit: "2024-04-02", status: "active", totalVisits: 20, balance: 0 },
  { id: 7, name: "David Thompson", email: "d.thompson@email.com", phone: "+1 (555) 789-0123", lastVisit: "2023-11-15", nextVisit: null, status: "inactive", totalVisits: 5, balance: 250 },
  { id: 8, name: "Jennifer White", email: "j.white@email.com", phone: "+1 (555) 890-1234", lastVisit: "2024-01-11", nextVisit: "2024-01-18", status: "active", totalVisits: 9, balance: 0 },
]

function getStatusColor(status: string) {
  switch (status) {
    case "active": return "bg-green-100 text-green-800"
    case "treatment": return "bg-blue-100 text-blue-800"
    case "followup": return "bg-yellow-100 text-yellow-800"
    case "inactive": return "bg-gray-100 text-gray-800"
    default: return "bg-gray-100 text-gray-800"
  }
}

export default function AdminPatientsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || patient.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Patients</h1>
          <p className="text-muted-foreground">Manage patient records and information</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Patient
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{patients.length}</p>
              <p className="text-sm text-muted-foreground">Total Patients</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">
                {patients.filter(p => p.status === "active").length}
              </p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">
                {patients.filter(p => p.status === "treatment").length}
              </p>
              <p className="text-sm text-muted-foreground">In Treatment</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-orange-600">
                ${patients.reduce((sum, p) => sum + p.balance, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Outstanding Balance</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>All Patients</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search patients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full sm:w-[250px]"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="treatment">In Treatment</SelectItem>
                  <SelectItem value="followup">Follow-up</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPatients.map((patient) => (
              <div
                key={patient.id}
                className="flex flex-col gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {patient.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{patient.name}</p>
                      <Badge className={getStatusColor(patient.status)}>
                        {patient.status}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {patient.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {patient.phone}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div>
                    <p className="text-muted-foreground">Last Visit</p>
                    <p className="font-medium">{new Date(patient.lastVisit).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Visits</p>
                    <p className="font-medium">{patient.totalVisits}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Balance</p>
                    <p className={`font-medium ${patient.balance > 0 ? "text-red-600" : "text-green-600"}`}>
                      ${patient.balance}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar className="mr-2 h-4 w-4" />
                    Book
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
                      <DropdownMenuItem>View Records</DropdownMenuItem>
                      <DropdownMenuItem>Send Message</DropdownMenuItem>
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
