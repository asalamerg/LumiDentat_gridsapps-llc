"use client"

import { useState } from "react"
import { Search, Filter, Download, DollarSign, CheckCircle, Clock, AlertCircle, TrendingUp, ArrowUp, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

const invoices = [
  { id: "INV-001", patient: "John Doe", amount: 470, paid: 350, date: "2024-01-08", status: "partial", type: "Treatment" },
  { id: "INV-002", patient: "Sarah Wilson", amount: 575, paid: 575, date: "2024-01-10", status: "paid", type: "Cosmetic" },
  { id: "INV-003", patient: "Michael Brown", amount: 1395, paid: 800, date: "2024-01-05", status: "partial", type: "Procedure" },
  { id: "INV-004", patient: "Emily Davis", amount: 150, paid: 150, date: "2024-01-12", status: "paid", type: "Consultation" },
  { id: "INV-005", patient: "Robert Martinez", amount: 2500, paid: 0, date: "2024-01-03", status: "pending", type: "Surgery" },
  { id: "INV-006", patient: "Lisa Anderson", amount: 120, paid: 120, date: "2024-01-02", status: "paid", type: "Cleaning" },
  { id: "INV-007", patient: "David Thompson", amount: 850, paid: 0, date: "2023-12-15", status: "overdue", type: "Treatment" },
  { id: "INV-008", patient: "Jennifer White", amount: 300, paid: 300, date: "2024-01-11", status: "paid", type: "Checkup" },
]

function getStatusColor(status: string) {
  switch (status) {
    case "paid": return "bg-green-100 text-green-800"
    case "partial": return "bg-blue-100 text-blue-800"
    case "pending": return "bg-yellow-100 text-yellow-800"
    case "overdue": return "bg-red-100 text-red-800"
    default: return "bg-gray-100 text-gray-800"
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "paid": return <CheckCircle className="h-4 w-4" />
    case "pending": return <Clock className="h-4 w-4" />
    case "overdue": return <AlertCircle className="h-4 w-4" />
    default: return <Clock className="h-4 w-4" />
  }
}

export default function AdminBillingPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.paid, 0)
  const totalOutstanding = invoices.reduce((sum, inv) => sum + (inv.amount - inv.paid), 0)
  const paidInvoices = invoices.filter(inv => inv.status === "paid").length
  const overdueInvoices = invoices.filter(inv => inv.status === "overdue").length

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch = inv.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || inv.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Billing & Payments</h1>
          <p className="text-muted-foreground">Manage invoices and track payments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>Create Invoice</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">${totalRevenue.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600">+12.5%</span>
                </div>
              </div>
              <div className="rounded-full bg-green-100 p-3">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Outstanding</p>
                <p className="text-2xl font-bold">${totalOutstanding.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {invoices.filter(i => i.status !== "paid").length} invoices
                </p>
              </div>
              <div className="rounded-full bg-yellow-100 p-3">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Paid Invoices</p>
                <p className="text-2xl font-bold">{paidInvoices}</p>
                <p className="text-sm text-muted-foreground mt-1">This month</p>
              </div>
              <div className="rounded-full bg-blue-100 p-3">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{overdueInvoices}</p>
                <p className="text-sm text-muted-foreground mt-1">Needs attention</p>
              </div>
              <div className="rounded-full bg-red-100 p-3">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle>Recent Invoices</CardTitle>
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
                  <SelectTrigger className="w-full sm:w-[130px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="partial">Partial</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex flex-col gap-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback>
                        {invoice.patient.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{invoice.patient}</p>
                      <p className="text-sm text-muted-foreground">
                        {invoice.id} - {invoice.type}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-semibold">${invoice.amount}</p>
                      {invoice.paid !== invoice.amount && (
                        <p className="text-sm text-muted-foreground">
                          Paid: ${invoice.paid}
                        </p>
                      )}
                    </div>
                    <Badge className={getStatusColor(invoice.status)}>
                      {getStatusIcon(invoice.status)}
                      <span className="ml-1 capitalize">{invoice.status}</span>
                    </Badge>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
            <CardDescription>Revenue by payment type</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Insurance</span>
                <span className="font-medium">$1,850</span>
              </div>
              <Progress value={55} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Credit Card</span>
                <span className="font-medium">$875</span>
              </div>
              <Progress value={26} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Cash</span>
                <span className="font-medium">$420</span>
              </div>
              <Progress value={12} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Bank Transfer</span>
                <span className="font-medium">$250</span>
              </div>
              <Progress value={7} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
