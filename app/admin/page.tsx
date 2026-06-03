"use client"

import { Calendar, Users, DollarSign, TrendingUp, TrendingDown, Clock, UserPlus, AlertCircle, ArrowRight, ArrowUp, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

const stats = [
  {
    title: "Total Revenue",
    value: "$48,250",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Total Patients",
    value: "1,284",
    change: "+8.2%",
    trend: "up",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Appointments Today",
    value: "32",
    change: "+4",
    trend: "up",
    icon: Calendar,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "New Patients",
    value: "28",
    change: "+15.3%",
    trend: "up",
    icon: UserPlus,
    color: "bg-orange-100 text-orange-600",
  },
]

const recentAppointments = [
  { id: 1, patient: "John Doe", doctor: "Dr. Sarah Johnson", time: "09:00 AM", status: "completed", type: "Checkup" },
  { id: 2, patient: "Sarah Wilson", doctor: "Dr. Sarah Johnson", time: "10:30 AM", status: "in-progress", type: "Cleaning" },
  { id: 3, patient: "Michael Brown", doctor: "Dr. James Wilson", time: "11:00 AM", status: "upcoming", type: "Root Canal" },
  { id: 4, patient: "Emily Davis", doctor: "Dr. Michael Chen", time: "02:00 PM", status: "upcoming", type: "Consultation" },
  { id: 5, patient: "Robert Martinez", doctor: "Dr. Emily Rodriguez", time: "03:30 PM", status: "upcoming", type: "Crown" },
]

const topDoctors = [
  { name: "Dr. Sarah Johnson", specialty: "General", patients: 156, rating: 4.9, revenue: "$12,450" },
  { name: "Dr. Michael Chen", specialty: "Orthodontics", patients: 98, rating: 4.8, revenue: "$15,200" },
  { name: "Dr. Emily Rodriguez", specialty: "Cosmetic", patients: 87, rating: 4.9, revenue: "$18,300" },
  { name: "Dr. James Wilson", specialty: "Oral Surgery", patients: 64, rating: 4.7, revenue: "$22,100" },
]

const recentPayments = [
  { patient: "Sarah Wilson", amount: 450, date: "Today", status: "completed" },
  { patient: "Michael Brown", amount: 1200, date: "Today", status: "pending" },
  { patient: "Emily Davis", amount: 575, date: "Yesterday", status: "completed" },
  { patient: "John Doe", amount: 150, date: "Yesterday", status: "completed" },
]

function getStatusColor(status: string) {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800"
    case "in-progress":
      return "bg-blue-100 text-blue-800"
    case "upcoming":
      return "bg-gray-100 text-gray-800"
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here&apos;s an overview of your clinic</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Download Report</Button>
          <Button asChild>
            <Link href="/admin/appointments">View All Appointments</Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {stat.trend === "up" ? (
                      <ArrowUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDown className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-muted-foreground">vs last month</span>
                  </div>
                </div>
                <div className={`rounded-full p-3 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's Appointments */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Today&apos;s Appointments</CardTitle>
              <CardDescription>32 appointments scheduled for today</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/appointments">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback>
                        {appointment.patient.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{appointment.patient}</p>
                      <p className="text-sm text-muted-foreground">
                        {appointment.doctor} - {appointment.type}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">{appointment.time}</span>
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status === "in-progress" ? "In Progress" : appointment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue breakdown</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center pb-4 border-b">
              <p className="text-3xl font-bold">$48,250</p>
              <p className="text-sm text-muted-foreground">This month</p>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Treatments</span>
                  <span className="font-medium">$28,500</span>
                </div>
                <Progress value={59} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Consultations</span>
                  <span className="font-medium">$8,200</span>
                </div>
                <Progress value={17} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Procedures</span>
                  <span className="font-medium">$11,550</span>
                </div>
                <Progress value={24} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Performing Doctors */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Top Doctors</CardTitle>
              <CardDescription>By revenue this month</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/doctors">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDoctors.map((doctor, index) => (
                <div
                  key={doctor.name}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{doctor.name}</p>
                      <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{doctor.revenue}</p>
                    <p className="text-sm text-muted-foreground">{doctor.patients} patients</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Payments */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Payments</CardTitle>
              <CardDescription>Latest payment transactions</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/billing">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPayments.map((payment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback>
                        {payment.patient.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{payment.patient}</p>
                      <p className="text-sm text-muted-foreground">{payment.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold">${payment.amount}</span>
                    <Badge className={getStatusColor(payment.status)}>
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
              <Link href="/admin/patients">
                <Users className="h-6 w-6" />
                <span>Add Patient</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
              <Link href="/admin/doctors">
                <UserPlus className="h-6 w-6" />
                <span>Add Doctor</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
              <Link href="/admin/appointments">
                <Calendar className="h-6 w-6" />
                <span>Schedule Appointment</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
              <Link href="/admin/reports">
                <TrendingUp className="h-6 w-6" />
                <span>Generate Report</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
