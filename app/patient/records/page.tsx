"use client"

import { useState } from "react"
import { FileText, Download, Eye, Calendar, User, Search, Filter, FolderOpen, Image, File, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const medicalRecords = [
  {
    id: 1,
    title: "Annual Dental Examination",
    date: "2024-01-08",
    doctor: "Dr. Sarah Johnson",
    type: "examination",
    category: "General",
    summary: "Complete dental examination performed. All teeth healthy, no cavities detected. Recommended continued regular brushing and flossing.",
    files: ["examination-report.pdf", "dental-chart.pdf"],
  },
  {
    id: 2,
    title: "Dental X-Ray - Full Mouth",
    date: "2024-01-08",
    doctor: "Dr. Sarah Johnson",
    type: "imaging",
    category: "Radiology",
    summary: "Full mouth X-ray series completed. No abnormalities detected. Wisdom teeth development normal.",
    files: ["xray-full-mouth.jpg", "xray-report.pdf"],
  },
  {
    id: 3,
    title: "Teeth Whitening Treatment",
    date: "2023-12-15",
    doctor: "Dr. Emily Rodriguez",
    type: "treatment",
    category: "Cosmetic",
    summary: "Professional teeth whitening procedure completed. Patient achieved 4 shades whiter. Post-treatment care instructions provided.",
    files: ["treatment-summary.pdf", "before-after.jpg"],
  },
  {
    id: 4,
    title: "Root Canal Procedure",
    date: "2023-11-20",
    doctor: "Dr. James Wilson",
    type: "procedure",
    category: "Endodontics",
    summary: "Root canal treatment on tooth #14 completed successfully. Crown recommended within 2 weeks.",
    files: ["procedure-report.pdf", "post-op-instructions.pdf"],
  },
  {
    id: 5,
    title: "Orthodontic Evaluation",
    date: "2023-10-05",
    doctor: "Dr. Michael Chen",
    type: "examination",
    category: "Orthodontics",
    summary: "Initial orthodontic evaluation. Mild crowding noted. Treatment options discussed including Invisalign and traditional braces.",
    files: ["evaluation-report.pdf", "treatment-plan.pdf"],
  },
  {
    id: 6,
    title: "Dental Cleaning",
    date: "2023-09-15",
    doctor: "Dr. Sarah Johnson",
    type: "treatment",
    category: "Preventive",
    summary: "Professional dental cleaning completed. Minor tartar buildup removed. Gum health excellent.",
    files: ["cleaning-summary.pdf"],
  },
]

const prescriptions = [
  {
    id: 1,
    medication: "Amoxicillin 500mg",
    date: "2023-11-20",
    doctor: "Dr. James Wilson",
    dosage: "1 capsule 3 times daily",
    duration: "7 days",
    refills: 0,
    status: "completed",
  },
  {
    id: 2,
    medication: "Ibuprofen 400mg",
    date: "2023-11-20",
    doctor: "Dr. James Wilson",
    dosage: "1 tablet every 6 hours as needed",
    duration: "5 days",
    refills: 1,
    status: "active",
  },
  {
    id: 3,
    medication: "Chlorhexidine Mouthwash",
    date: "2023-12-15",
    doctor: "Dr. Emily Rodriguez",
    dosage: "Rinse twice daily",
    duration: "2 weeks",
    refills: 0,
    status: "completed",
  },
]

function getTypeIcon(type: string) {
  switch (type) {
    case "imaging":
      return <Image className="h-4 w-4" />
    case "examination":
      return <FileText className="h-4 w-4" />
    case "treatment":
      return <File className="h-4 w-4" />
    case "procedure":
      return <FolderOpen className="h-4 w-4" />
    default:
      return <FileText className="h-4 w-4" />
  }
}

function getTypeColor(type: string) {
  switch (type) {
    case "imaging":
      return "bg-purple-100 text-purple-800"
    case "examination":
      return "bg-blue-100 text-blue-800"
    case "treatment":
      return "bg-green-100 text-green-800"
    case "procedure":
      return "bg-orange-100 text-orange-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function PatientRecordsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [selectedRecord, setSelectedRecord] = useState<typeof medicalRecords[0] | null>(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Medical Records</h1>
        <p className="text-muted-foreground">Access and download your dental health records</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-blue-100 p-3">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{medicalRecords.length}</p>
                <p className="text-sm text-muted-foreground">Total Records</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-purple-100 p-3">
                <Image className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {medicalRecords.filter((r) => r.type === "imaging").length}
                </p>
                <p className="text-sm text-muted-foreground">X-Rays & Scans</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-green-100 p-3">
                <FolderOpen className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {medicalRecords.filter((r) => r.type === "treatment" || r.type === "procedure").length}
                </p>
                <p className="text-sm text-muted-foreground">Treatments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-orange-100 p-3">
                <File className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{prescriptions.length}</p>
                <p className="text-sm text-muted-foreground">Prescriptions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="records" className="space-y-4">
        <TabsList>
          <TabsTrigger value="records">Medical Records</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
        </TabsList>

        <TabsContent value="records" className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search records..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="general">General</SelectItem>
                <SelectItem value="radiology">Radiology</SelectItem>
                <SelectItem value="cosmetic">Cosmetic</SelectItem>
                <SelectItem value="endodontics">Endodontics</SelectItem>
                <SelectItem value="orthodontics">Orthodontics</SelectItem>
                <SelectItem value="preventive">Preventive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4">
            {medicalRecords.map((record) => (
              <Card key={record.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row md:items-center">
                    <div className="flex-1 p-6">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-lg">{record.title}</h3>
                            <Badge className={getTypeColor(record.type)}>
                              <span className="mr-1">{getTypeIcon(record.type)}</span>
                              {record.type}
                            </Badge>
                            <Badge variant="outline">{record.category}</Badge>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(record.date).toLocaleDateString("en-US", {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              {record.doctor}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{record.summary}</p>
                        </div>
                        <div className="flex gap-2 mt-4 sm:mt-0">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setSelectedRecord(record)}
                              >
                                <Eye className="mr-2 h-4 w-4" />
                                View
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>{record.title}</DialogTitle>
                                <DialogDescription>
                                  {record.category} - {new Date(record.date).toLocaleDateString()}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-medium mb-2">Summary</h4>
                                  <p className="text-muted-foreground">{record.summary}</p>
                                </div>
                                <div>
                                  <h4 className="font-medium mb-2">Doctor</h4>
                                  <p className="text-muted-foreground">{record.doctor}</p>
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
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Prescription History</CardTitle>
              <CardDescription>View all your dental prescriptions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {prescriptions.map((prescription) => (
                  <div
                    key={prescription.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{prescription.medication}</h4>
                        <Badge
                          variant={prescription.status === "active" ? "default" : "secondary"}
                        >
                          {prescription.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{prescription.dosage}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span>Duration: {prescription.duration}</span>
                        <span>Refills remaining: {prescription.refills}</span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end gap-2">
                      <p className="text-sm text-muted-foreground">
                        Prescribed: {new Date(prescription.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-muted-foreground">{prescription.doctor}</p>
                      {prescription.refills > 0 && (
                        <Button size="sm">Request Refill</Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
