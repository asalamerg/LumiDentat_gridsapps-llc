"use client"

import { useState } from "react"
import { Search, Filter, Plus, User, Phone, Mail, Calendar, FileText, MoreHorizontal, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const patients = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+1 (555) 123-4567",
    dob: "1985-05-15",
    lastVisit: "2024-01-08",
    nextVisit: "2024-07-08",
    status: "active",
    treatments: ["Checkup", "Cleaning", "Filling"],
    insurance: "Delta Dental PPO",
    notes: "No known allergies. Prefers morning appointments.",
  },
  {
    id: 2,
    name: "Sarah Wilson",
    email: "sarah.w@email.com",
    phone: "+1 (555) 234-5678",
    dob: "1990-08-22",
    lastVisit: "2024-01-10",
    nextVisit: "2024-01-24",
    status: "active",
    treatments: ["Orthodontics", "Braces"],
    insurance: "Cigna Dental",
    notes: "Currently in braces treatment. Adjustment every 2 weeks.",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "m.brown@email.com",
    phone: "+1 (555) 345-6789",
    dob: "1978-12-03",
    lastVisit: "2024-01-05",
    nextVisit: "2024-01-15",
    status: "treatment",
    treatments: ["Root Canal", "Crown"],
    insurance: "MetLife Dental",
    notes: "Root canal completed. Needs crown fitting.",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.d@email.com",
    phone: "+1 (555) 456-7890",
    dob: "1995-03-18",
    lastVisit: "2024-01-12",
    nextVisit: null,
    status: "active",
    treatments: ["Teeth Whitening"],
    insurance: "Aetna Dental",
    notes: "Interested in cosmetic procedures.",
  },
  {
    id: 5,
    name: "Robert Martinez",
    email: "r.martinez@email.com",
    phone: "+1 (555) 567-8901",
    dob: "1982-07-30",
    lastVisit: "2023-12-20",
    nextVisit: "2024-01-20",
    status: "followup",
    treatments: ["Extraction", "Implant Consultation"],
    insurance: "Guardian Dental",
    notes: "Wisdom tooth extraction healing well. Considering implant.",
  },
  {
    id: 6,
    name: "Lisa Anderson",
    email: "l.anderson@email.com",
    phone: "+1 (555) 678-9012",
    dob: "1988-11-12",
    lastVisit: "2024-01-02",
    nextVisit: "2024-04-02",
    status: "active",
    treatments: ["Checkup", "Cleaning"],
    insurance: "Delta Dental PPO",
    notes: "Regular 3-month cleanings due to gum sensitivity.",
  },
]

function getStatusColor(status: string) {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800"
    case "treatment":
      return "bg-blue-100 text-blue-800"
    case "followup":
      return "bg-yellow-100 text-yellow-800"
    case "inactive":
      return "bg-gray-100 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function DoctorPatientsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedPatient, setSelectedPatient] = useState<typeof patients[0] | null>(null)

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
          <h1 className="text-2xl font-bold text-foreground">My Patients</h1>
          <p className="text-muted-foreground">Manage and view patient information</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add New Patient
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
              <p className="text-3xl font-bold text-yellow-600">
                {patients.filter(p => p.status === "followup").length}
              </p>
              <p className="text-sm text-muted-foreground">Need Follow-up</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Patient List</CardTitle>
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
                  <SelectValue placeholder="Filter" />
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
                className="flex flex-col gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {patient.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{patient.name}</h3>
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
                <div className="flex items-center gap-4">
                  <div className="text-right text-sm">
                    <p className="text-muted-foreground">Last Visit</p>
                    <p className="font-medium">
                      {new Date(patient.lastVisit).toLocaleDateString()}
                    </p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => setSelectedPatient(patient)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{patient.name}</DialogTitle>
                        <DialogDescription>Patient Profile</DialogDescription>
                      </DialogHeader>
                      <Tabs defaultValue="info" className="mt-4">
                        <TabsList>
                          <TabsTrigger value="info">Information</TabsTrigger>
                          <TabsTrigger value="history">History</TabsTrigger>
                          <TabsTrigger value="notes">Notes</TabsTrigger>
                        </TabsList>
                        <TabsContent value="info" className="space-y-4 mt-4">
                          <div className="grid gap-4 md:grid-cols-2">
                            <div>
                              <p className="text-sm text-muted-foreground">Email</p>
                              <p className="font-medium">{patient.email}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Phone</p>
                              <p className="font-medium">{patient.phone}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Date of Birth</p>
                              <p className="font-medium">
                                {new Date(patient.dob).toLocaleDateString()}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Insurance</p>
                              <p className="font-medium">{patient.insurance}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Last Visit</p>
                              <p className="font-medium">
                                {new Date(patient.lastVisit).toLocaleDateString()}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Next Visit</p>
                              <p className="font-medium">
                                {patient.nextVisit
                                  ? new Date(patient.nextVisit).toLocaleDateString()
                                  : "Not scheduled"}
                              </p>
                            </div>
                          </div>
                        </TabsContent>
                        <TabsContent value="history" className="mt-4">
                          <div>
                            <p className="text-sm text-muted-foreground mb-2">Treatment History</p>
                            <div className="flex flex-wrap gap-2">
                              {patient.treatments.map((treatment, index) => (
                                <Badge key={index} variant="secondary">
                                  {treatment}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </TabsContent>
                        <TabsContent value="notes" className="mt-4">
                          <div className="p-4 bg-muted rounded-lg">
                            <p className="text-sm">{patient.notes}</p>
                          </div>
                        </TabsContent>
                      </Tabs>
                      <div className="flex gap-2 mt-4">
                        <Button className="flex-1">Book Appointment</Button>
                        <Button variant="outline" className="flex-1">
                          <FileText className="mr-2 h-4 w-4" />
                          View Records
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Book Appointment</DropdownMenuItem>
                      <DropdownMenuItem>View Records</DropdownMenuItem>
                      <DropdownMenuItem>Send Message</DropdownMenuItem>
                      <DropdownMenuItem>Edit Profile</DropdownMenuItem>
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
