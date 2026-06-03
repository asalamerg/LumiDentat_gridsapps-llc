"use client"

import { Download, Calendar, TrendingUp, Users, DollarSign, BarChart3, PieChart, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground">View clinic performance and insights</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="month">
            <SelectTrigger className="w-[150px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-green-100 p-3">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">$48,250</p>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-xs text-green-600">+12.5% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-blue-100 p-3">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">1,284</p>
                <p className="text-sm text-muted-foreground">Total Patients</p>
                <p className="text-xs text-green-600">+28 new this month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-purple-100 p-3">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">342</p>
                <p className="text-sm text-muted-foreground">Appointments</p>
                <p className="text-xs text-green-600">+8.2% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-orange-100 p-3">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">94%</p>
                <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
                <p className="text-xs text-green-600">+2% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="revenue" className="space-y-4">
        <TabsList>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="doctors">Doctors</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Revenue Trend</CardTitle>
                <CardDescription>Revenue over the past 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { month: "January", revenue: 48250, target: 50000 },
                    { month: "December", revenue: 42800, target: 45000 },
                    { month: "November", revenue: 38500, target: 40000 },
                    { month: "October", revenue: 41200, target: 42000 },
                    { month: "September", revenue: 39800, target: 40000 },
                    { month: "August", revenue: 36500, target: 38000 },
                  ].map((item) => (
                    <div key={item.month}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{item.month}</span>
                        <span className="font-medium">${item.revenue.toLocaleString()}</span>
                      </div>
                      <Progress value={(item.revenue / item.target) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue by Category</CardTitle>
                <CardDescription>Breakdown by service type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { category: "Treatments", amount: 18500, percentage: 38, color: "bg-blue-500" },
                    { category: "Procedures", amount: 12800, percentage: 27, color: "bg-green-500" },
                    { category: "Cosmetic", amount: 8200, percentage: 17, color: "bg-purple-500" },
                    { category: "Consultations", amount: 5500, percentage: 11, color: "bg-orange-500" },
                    { category: "Cleanings", amount: 3250, percentage: 7, color: "bg-pink-500" },
                  ].map((item) => (
                    <div key={item.category} className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <div className="flex-1">
                        <div className="flex justify-between text-sm">
                          <span>{item.category}</span>
                          <span className="font-medium">${item.amount.toLocaleString()}</span>
                        </div>
                        <Progress value={item.percentage} className="h-2 mt-1" />
                      </div>
                      <span className="text-sm text-muted-foreground w-12 text-right">
                        {item.percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="appointments" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Appointment Statistics</CardTitle>
                <CardDescription>This month&apos;s appointment breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium text-green-800">Completed</p>
                      <p className="text-2xl font-bold text-green-600">285</p>
                    </div>
                    <p className="text-sm text-green-600">83%</p>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                    <div>
                      <p className="font-medium text-yellow-800">Upcoming</p>
                      <p className="text-2xl font-bold text-yellow-600">42</p>
                    </div>
                    <p className="text-sm text-yellow-600">12%</p>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                    <div>
                      <p className="font-medium text-red-800">Cancelled</p>
                      <p className="text-2xl font-bold text-red-600">15</p>
                    </div>
                    <p className="text-sm text-red-600">5%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Popular Time Slots</CardTitle>
                <CardDescription>Most booked appointment times</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { time: "9:00 AM - 10:00 AM", bookings: 68, percentage: 90 },
                    { time: "10:00 AM - 11:00 AM", bookings: 62, percentage: 82 },
                    { time: "2:00 PM - 3:00 PM", bookings: 58, percentage: 77 },
                    { time: "11:00 AM - 12:00 PM", bookings: 52, percentage: 69 },
                    { time: "3:00 PM - 4:00 PM", bookings: 45, percentage: 60 },
                  ].map((item) => (
                    <div key={item.time}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{item.time}</span>
                        <span className="font-medium">{item.bookings} bookings</span>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Services</CardTitle>
              <CardDescription>Most requested services this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { service: "Routine Checkup", count: 125, revenue: "$12,500" },
                  { service: "Teeth Cleaning", count: 98, revenue: "$11,760" },
                  { service: "Teeth Whitening", count: 45, revenue: "$22,500" },
                  { service: "Root Canal", count: 28, revenue: "$33,600" },
                  { service: "Dental Implants", count: 15, revenue: "$45,000" },
                  { service: "Braces Adjustment", count: 42, revenue: "$8,400" },
                  { service: "Crown/Bridge", count: 22, revenue: "$26,400" },
                  { service: "Tooth Extraction", count: 35, revenue: "$10,500" },
                ].map((item, index) => (
                  <div key={item.service} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{item.service}</p>
                        <p className="text-sm text-muted-foreground">{item.count} appointments</p>
                      </div>
                    </div>
                    <p className="font-semibold text-green-600">{item.revenue}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="doctors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Doctor Performance</CardTitle>
              <CardDescription>Performance metrics by doctor</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Dr. Sarah Johnson", patients: 156, appointments: 85, revenue: "$12,450", rating: 4.9 },
                  { name: "Dr. Michael Chen", patients: 98, appointments: 62, revenue: "$15,200", rating: 4.8 },
                  { name: "Dr. Emily Rodriguez", patients: 87, appointments: 48, revenue: "$18,300", rating: 4.9 },
                  { name: "Dr. James Wilson", patients: 64, appointments: 38, revenue: "$22,100", rating: 4.7 },
                  { name: "Dr. Amanda Lee", patients: 120, appointments: 72, revenue: "$9,800", rating: 4.9 },
                ].map((doctor) => (
                  <div key={doctor.name} className="flex flex-col gap-4 p-4 border rounded-lg sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold">{doctor.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {doctor.patients} patients - {doctor.appointments} appointments this month
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="font-semibold text-green-600">{doctor.revenue}</p>
                        <p className="text-xs text-muted-foreground">Revenue</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold">{doctor.rating}</p>
                        <p className="text-xs text-muted-foreground">Rating</p>
                      </div>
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
