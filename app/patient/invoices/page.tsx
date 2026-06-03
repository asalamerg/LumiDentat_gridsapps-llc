"use client"

import { useState } from "react"
import { CreditCard, Download, Eye, Calendar, DollarSign, Search, Filter, CheckCircle, Clock, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"

const invoices = [
  {
    id: "INV-2024-001",
    date: "2024-01-08",
    dueDate: "2024-02-08",
    description: "Annual Dental Examination",
    services: [
      { name: "Comprehensive Oral Exam", amount: 150 },
      { name: "Full Mouth X-Ray", amount: 200 },
      { name: "Professional Cleaning", amount: 120 },
    ],
    subtotal: 470,
    insurance: 350,
    total: 120,
    status: "pending",
    doctor: "Dr. Sarah Johnson",
  },
  {
    id: "INV-2023-012",
    date: "2023-12-15",
    dueDate: "2024-01-15",
    description: "Teeth Whitening Treatment",
    services: [
      { name: "Professional Teeth Whitening", amount: 500 },
      { name: "Post-Treatment Kit", amount: 75 },
    ],
    subtotal: 575,
    insurance: 0,
    total: 575,
    status: "paid",
    doctor: "Dr. Emily Rodriguez",
  },
  {
    id: "INV-2023-011",
    date: "2023-11-20",
    dueDate: "2023-12-20",
    description: "Root Canal Procedure",
    services: [
      { name: "Root Canal Treatment", amount: 1200 },
      { name: "Temporary Crown", amount: 150 },
      { name: "Post-Op Medication", amount: 45 },
    ],
    subtotal: 1395,
    insurance: 800,
    total: 595,
    status: "paid",
    doctor: "Dr. James Wilson",
  },
  {
    id: "INV-2023-010",
    date: "2023-10-05",
    dueDate: "2023-11-05",
    description: "Orthodontic Evaluation",
    services: [
      { name: "Initial Consultation", amount: 100 },
      { name: "Dental Impressions", amount: 150 },
      { name: "Treatment Plan Development", amount: 200 },
    ],
    subtotal: 450,
    insurance: 300,
    total: 150,
    status: "paid",
    doctor: "Dr. Michael Chen",
  },
  {
    id: "INV-2023-009",
    date: "2023-09-15",
    dueDate: "2023-10-15",
    description: "Dental Cleaning",
    services: [
      { name: "Professional Cleaning", amount: 120 },
      { name: "Fluoride Treatment", amount: 30 },
    ],
    subtotal: 150,
    insurance: 150,
    total: 0,
    status: "paid",
    doctor: "Dr. Sarah Johnson",
  },
]

const paymentMethods = [
  { id: 1, type: "visa", last4: "4242", expiry: "12/25", isDefault: true },
  { id: 2, type: "mastercard", last4: "8888", expiry: "06/26", isDefault: false },
]

function getStatusIcon(status: string) {
  switch (status) {
    case "paid":
      return <CheckCircle className="h-4 w-4 text-green-600" />
    case "pending":
      return <Clock className="h-4 w-4 text-yellow-600" />
    case "overdue":
      return <AlertCircle className="h-4 w-4 text-red-600" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case "paid":
      return "bg-green-100 text-green-800"
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    case "overdue":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function PatientInvoicesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const totalOutstanding = invoices
    .filter((inv) => inv.status === "pending" || inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.total, 0)

  const totalPaid = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.total, 0)

  const pendingInvoices = invoices.filter((inv) => inv.status === "pending" || inv.status === "overdue")
  const paidInvoices = invoices.filter((inv) => inv.status === "paid")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Billing & Invoices</h1>
        <p className="text-muted-foreground">Manage your payments and view billing history</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-yellow-100 p-3">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">${totalOutstanding}</p>
                <p className="text-sm text-muted-foreground">Outstanding Balance</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-green-100 p-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">${totalPaid}</p>
                <p className="text-sm text-muted-foreground">Paid This Year</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-blue-100 p-3">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">$1,600</p>
                <p className="text-sm text-muted-foreground">Insurance Saved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-purple-100 p-3">
                <CreditCard className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{invoices.length}</p>
                <p className="text-sm text-muted-foreground">Total Invoices</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {totalOutstanding > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <AlertCircle className="h-8 w-8 text-yellow-600" />
                <div>
                  <h3 className="font-semibold text-yellow-900">Payment Due</h3>
                  <p className="text-sm text-yellow-800">
                    You have ${totalOutstanding} in outstanding balance. Pay now to avoid late fees.
                  </p>
                </div>
              </div>
              <Button>Pay Now</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending">
            Pending ({pendingInvoices.length})
          </TabsTrigger>
          <TabsTrigger value="paid">
            Paid ({paidInvoices.length})
          </TabsTrigger>
          <TabsTrigger value="payment-methods">Payment Methods</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search invoices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {pendingInvoices.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="text-lg font-semibold mb-2">All Caught Up!</h3>
                <p className="text-muted-foreground text-center">
                  You have no pending invoices. Great job staying on top of your payments!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {pendingInvoices.map((invoice) => (
                <Card key={invoice.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="font-semibold text-lg">{invoice.id}</h3>
                          <Badge className={getStatusColor(invoice.status)}>
                            {getStatusIcon(invoice.status)}
                            <span className="ml-1 capitalize">{invoice.status}</span>
                          </Badge>
                        </div>
                        <p className="font-medium">{invoice.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Invoice Date: {new Date(invoice.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            Due: {new Date(invoice.dueDate).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Services: </span>
                          {invoice.services.map((s) => s.name).join(", ")}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Amount Due</p>
                          <p className="text-2xl font-bold">${invoice.total}</p>
                          {invoice.insurance > 0 && (
                            <p className="text-sm text-green-600">
                              Insurance covered: ${invoice.insurance}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-lg">
                              <DialogHeader>
                                <DialogTitle>Invoice {invoice.id}</DialogTitle>
                                <DialogDescription>{invoice.description}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="space-y-2">
                                  {invoice.services.map((service, index) => (
                                    <div key={index} className="flex justify-between">
                                      <span>{service.name}</span>
                                      <span>${service.amount}</span>
                                    </div>
                                  ))}
                                  <div className="border-t pt-2 mt-2">
                                    <div className="flex justify-between">
                                      <span>Subtotal</span>
                                      <span>${invoice.subtotal}</span>
                                    </div>
                                    {invoice.insurance > 0 && (
                                      <div className="flex justify-between text-green-600">
                                        <span>Insurance Coverage</span>
                                        <span>-${invoice.insurance}</span>
                                      </div>
                                    )}
                                    <div className="flex justify-between font-bold text-lg mt-2">
                                      <span>Total Due</span>
                                      <span>${invoice.total}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button size="sm">Pay Now</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="paid" className="space-y-4">
          <div className="grid gap-4">
            {paidInvoices.map((invoice) => (
              <Card key={invoice.id} className="overflow-hidden opacity-80">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="font-semibold">{invoice.id}</h3>
                        <Badge className={getStatusColor(invoice.status)}>
                          {getStatusIcon(invoice.status)}
                          <span className="ml-1 capitalize">{invoice.status}</span>
                        </Badge>
                      </div>
                      <p className="font-medium">{invoice.description}</p>
                      <p className="text-sm text-muted-foreground">
                        Paid on {new Date(invoice.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-lg font-bold">${invoice.total}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Receipt
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="payment-methods" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Saved Payment Methods</CardTitle>
              <CardDescription>Manage your payment methods for faster checkout</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-muted p-3">
                      <CreditCard className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-medium capitalize">
                        {method.type} ending in {method.last4}
                        {method.isDefault && (
                          <Badge variant="secondary" className="ml-2">Default</Badge>
                        )}
                      </p>
                      <p className="text-sm text-muted-foreground">Expires {method.expiry}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!method.isDefault && (
                      <Button variant="outline" size="sm">Set as Default</Button>
                    )}
                    <Button variant="ghost" size="sm" className="text-destructive">
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <CreditCard className="mr-2 h-4 w-4" />
                Add New Payment Method
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Insurance Information</CardTitle>
              <CardDescription>Your dental insurance details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Insurance Provider</p>
                    <p className="font-medium">Delta Dental PPO</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Member ID</p>
                    <p className="font-medium">DD-123456789</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Group Number</p>
                    <p className="font-medium">GRP-98765</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Coverage Type</p>
                    <p className="font-medium">Family Plan</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Annual Benefits Used</p>
                  <Progress value={65} className="h-2" />
                  <p className="text-sm text-muted-foreground mt-1">
                    $1,600 of $2,500 used (65%)
                  </p>
                </div>
                <Button variant="outline">Update Insurance Information</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
