"use client"

import { useState } from "react"
import { Search, Filter, FileText, Download, Eye, Plus, Calendar, User, Image, File, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const medicalRecords = [
  {
    id: 1,
    patient: "John Doe",
    patientId: "P-001",
    title: "Annual Dental Examination",
    date: "2024-01-08",
    type: "examination",
    category: "General",
    summary: "Complete dental examination performed. All teeth healthy, no cavities detected.",
    files: ["examination-report.pdf", "dental-chart.pdf"],
  },
  {
    id: 2,
    patient: "Sarah Wilson",
    patientId: "P-002",
    title: "Braces Adjustment - Week 8",
    date: "2024-01-10",
    type: "treatment",
    category: "Orthodontics",
    summary: "Regular braces adjustment. Progress on track. Next adjustment in 2 weeks.",
    files: ["adjustment-notes.pdf", "progress-photos.jpg"],
  },
  {
    id: 3,
    patient: "Michael Brown",
    patientId: "P-003",
    title: "Root Canal Procedure",
    date: "2024-01-05",
    type: "procedure",
    category: "Endodontics",
    summary: "Root canal treatment on tooth #14 completed successfully. Crown recommended.",
    files: ["procedure-report.pdf", "xray-post-op.jpg"],
  },
  {
    id: 4,
    patient: "Emily Davis",
    patientId: "P-004",
    title: "Teeth Whitening Consultation",
    date: "2024-01-12",
    type: "consultation",
    category: "Cosmetic",
    summary: "Discussed whitening options. Patient opted for in-office treatment.",
    files: ["consultation-notes.pdf"],
  },
  {
    id: 5,
    patient: "Robert Martinez",
    patientId: "P-005",
    title: "Wisdom Tooth Extraction",
    date: "2023-12-20",
    type: "procedure",
    category: "Oral Surgery",
    summary: "Lower left wisdom tooth extracted. Healing progressing well.",
    files: ["extraction-report.pdf", "post-op-instructions.pdf", "xray-pre-op.jpg"],
  },
  {
    id: 6,
    patient: "Lisa Anderson",
    patientId: "P-006",
    title: "Professional Cleaning",
    date: "2024-01-02",
    type: "treatment",
    category: "Preventive",
    summary: "Professional cleaning completed. Minor tartar buildup removed. Gum health excellent.",
    files: ["cleaning-summary.pdf"],
  },
]

function getTypeIcon(type: string) {
  switch (type) {
    case "examination":
      return <FileText className="h-4 w-4" />
    case "treatment":
      return <File className="h-4 w-4" />
    case "procedure":
      return <FolderOpen className="h-4 w-4" />
    case "consultation":
      return <User className="h-4 w-4" />
    case "imaging":
      return <Image className="h-4 w-4" />
    default:
      return <FileText className="h-4 w-4" />
  }
}

function getTypeColor(type: string) {
  switch (type) {
    case "examination":
      return "bg-blue-100 text-blue-800"
    case "treatment":
      return "bg-green-100 text-green-800"
    case "procedure":
      return "bg-orange-100 text-orange-800"
    case "consultation":
      return "bg-purple-100 text-purple-800"
    case "imaging":
      return "bg-pink-100 text-pink-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function DoctorRecordsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [isAddingRecord, setIsAddingRecord] = useState(false)

  const filteredRecords = medicalRecords.filter((record) => {
    const matchesSearch = record.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filterType === "all" || record.type === filterType
    return matchesSearch && matchesType
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Medical Records</h1>
          <p className="text-muted-foreground">View and manage patient medical records</p>
        </div>
        <Dialog open={isAddingRecord} onOpenChange={setIsAddingRecord}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Record
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create Medical Record</DialogTitle>
              <DialogDescription>Add a new medical record for a patient</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="patient">Patient</Label>
                <Select>
                  <SelectTrigger id="patient">
                    <SelectValue placeholder="Select patient" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="john">John Doe</SelectItem>
                    <SelectItem value="sarah">Sarah Wilson</SelectItem>
                    <SelectItem value="michael">Michael Brown</SelectItem>
                    <SelectItem value="emily">Emily Davis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Record Title</Label>
                <Input id="title" placeholder="e.g., Annual Checkup, Root Canal Treatment" />
              </div>
              <div className="grid gap-4 grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <Select>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="examination">Examination</SelectItem>
                      <SelectItem value="treatment">Treatment</SelectItem>
                      <SelectItem value="procedure">Procedure</SelectItem>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="imaging">Imaging</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="orthodontics">Orthodontics</SelectItem>
                      <SelectItem value="endodontics">Endodontics</SelectItem>
                      <SelectItem value="cosmetic">Cosmetic</SelectItem>
                      <SelectItem value="preventive">Preventive</SelectItem>
                      <SelectItem value="oral-surgery">Oral Surgery</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="summary">Summary</Label>
                <Textarea
                  id="summary"
                  placeholder="Enter detailed notes about the visit..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="space-y-2">
                <Label>Attachments</Label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Drag and drop files here, or click to upload
                  </p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Browse Files
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" onClick={() => setIsAddingRecord(false)}>
                  Save Record
                </Button>
                <Button variant="outline" onClick={() => setIsAddingRecord(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{medicalRecords.length}</p>
              <p className="text-sm text-muted-foreground">Total Records</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">
                {medicalRecords.filter(r => r.type === "examination").length}
              </p>
              <p className="text-sm text-muted-foreground">Examinations</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">
                {medicalRecords.filter(r => r.type === "treatment").length}
              </p>
              <p className="text-sm text-muted-foreground">Treatments</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-orange-600">
                {medicalRecords.filter(r => r.type === "procedure").length}
              </p>
              <p className="text-sm text-muted-foreground">Procedures</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Recent Records</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search records..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full sm:w-[250px]"
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="examination">Examination</SelectItem>
                  <SelectItem value="treatment">Treatment</SelectItem>
                  <SelectItem value="procedure">Procedure</SelectItem>
                  <SelectItem value="consultation">Consultation</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredRecords.map((record) => (
              <div
                key={record.id}
                className="flex flex-col gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors lg:flex-row lg:items-start lg:justify-between"
              >
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {record.patient.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold">{record.title}</h3>
                      <Badge className={getTypeColor(record.type)}>
                        {getTypeIcon(record.type)}
                        <span className="ml-1 capitalize">{record.type}</span>
                      </Badge>
                      <Badge variant="outline">{record.category}</Badge>
                    </div>
                    <p className="text-sm font-medium">{record.patient}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{record.summary}</p>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(record.date).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {record.files.length} file(s)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{record.title}</DialogTitle>
                        <DialogDescription>
                          {record.patient} - {new Date(record.date).toLocaleDateString()}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <div className="flex gap-2">
                          <Badge className={getTypeColor(record.type)}>
                            {record.type}
                          </Badge>
                          <Badge variant="outline">{record.category}</Badge>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Summary</h4>
                          <p className="text-muted-foreground">{record.summary}</p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Attached Files</h4>
                          <div className="space-y-2">
                            {record.files.map((file, index) => (
                              <div
                                key={index}
                                className="flex items-center justify-between p-3 bg-muted rounded-lg"
                              >
                                <div className="flex items-center gap-2">
                                  <FileText className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{file}</span>
                                </div>
                                <Button size="sm" variant="ghost">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" className="flex-1">
                            Edit Record
                          </Button>
                          <Button variant="outline" className="flex-1">
                            <Download className="mr-2 h-4 w-4" />
                            Export PDF
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
