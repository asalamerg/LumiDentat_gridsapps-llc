import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  Clock,
  ArrowRight,
  Gift,
  Bell,
  FileText,
  Star,
  User,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

const upcomingAppointments = [
  {
    id: 1,
    service: "Teeth Cleaning",
    doctor: "Dr. Sarah Johnson",
    date: "May 15, 2026",
    time: "10:00 AM",
    status: "confirmed",
  },
  {
    id: 2,
    service: "Follow-up Check",
    doctor: "Dr. Michael Chen",
    date: "May 28, 2026",
    time: "2:30 PM",
    status: "pending",
  },
]

const recentTreatments = [
  {
    id: 1,
    name: "Dental Filling",
    date: "April 20, 2026",
    doctor: "Dr. Sarah Johnson",
    status: "completed",
  },
  {
    id: 2,
    name: "X-Ray Examination",
    date: "April 10, 2026",
    doctor: "Dr. James Wilson",
    status: "completed",
  },
]

const notifications = [
  {
    id: 1,
    title: "Appointment Reminder",
    message: "Your teeth cleaning appointment is in 4 days",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: 2,
    title: "New Reward Earned",
    message: "You earned 50 points for your last visit!",
    time: "1 day ago",
    unread: true,
  },
  {
    id: 3,
    title: "Treatment Complete",
    message: "Your dental filling treatment has been marked complete",
    time: "3 days ago",
    unread: false,
  },
]

export default function PatientDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, John!</h1>
          <p className="text-muted-foreground">
            Here&apos;s an overview of your dental health journey.
          </p>
        </div>
        <Button asChild>
          <Link href="/booking">
            Book Appointment
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Upcoming</p>
                <p className="text-2xl font-bold text-foreground">2</p>
                <p className="text-xs text-muted-foreground">appointments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                <CheckCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-xs text-muted-foreground">treatments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500">
                <Gift className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Reward Points</p>
                <p className="text-2xl font-bold text-foreground">750</p>
                <p className="text-xs text-muted-foreground">points available</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                <Star className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Your Dentist</p>
                <p className="text-lg font-bold text-foreground">Dr. Sarah</p>
                <p className="text-xs text-muted-foreground">General Dentistry</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Your scheduled visits</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/patient/appointments">View All</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="flex items-center gap-4 rounded-lg border border-border p-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-foreground">{apt.service}</h4>
                      <Badge variant={apt.status === "confirmed" ? "default" : "secondary"}>
                        {apt.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{apt.doctor}</p>
                    <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {apt.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {apt.time}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Manage
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Treatments */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Treatments</CardTitle>
                <CardDescription>Your treatment history</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/patient/treatments">View All</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTreatments.map((treatment) => (
                <div
                  key={treatment.id}
                  className="flex items-center gap-4 rounded-lg border border-border p-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{treatment.name}</h4>
                    <p className="text-sm text-muted-foreground">{treatment.doctor}</p>
                    <p className="text-sm text-muted-foreground">{treatment.date}</p>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/patient/records">Details</Link>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Notifications */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notifications
                </CardTitle>
                <CardDescription>Stay updated with your dental care</CardDescription>
              </div>
              <Badge variant="secondary">{notifications.filter((n) => n.unread).length} new</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start gap-4 rounded-lg p-4 ${
                    notification.unread ? "bg-primary/5" : ""
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      notification.unread
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {notification.title.includes("Reminder") && <Calendar className="h-5 w-5" />}
                    {notification.title.includes("Reward") && <Gift className="h-5 w-5" />}
                    {notification.title.includes("Complete") && <CheckCircle className="h-5 w-5" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-foreground">{notification.title}</h4>
                      <span className="text-xs text-muted-foreground">{notification.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/booking">
                <Calendar className="mr-2 h-4 w-4" />
                Book New Appointment
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/patient/records">
                <FileText className="mr-2 h-4 w-4" />
                View Medical Records
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/patient/questionnaires">
                <AlertCircle className="mr-2 h-4 w-4" />
                Complete Questionnaire
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/patient/rewards">
                <Gift className="mr-2 h-4 w-4" />
                View Rewards
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/patient/settings">
                <User className="mr-2 h-4 w-4" />
                Update Profile
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
