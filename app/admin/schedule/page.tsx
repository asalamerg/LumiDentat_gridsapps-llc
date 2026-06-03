"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Users,
  Clock,
  Calendar as CalendarIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format, addDays, startOfWeek, isSameDay } from "date-fns";

const doctors = [
  { id: "1", name: "Dr. Sarah Johnson", specialty: "General Dentistry", avatar: "/images/doctors/sarah-johnson.jpg", color: "bg-blue-500" },
  { id: "2", name: "Dr. Michael Chen", specialty: "Orthodontics", avatar: "/images/doctors/michael-chen.jpg", color: "bg-green-500" },
  { id: "3", name: "Dr. Emily Rodriguez", specialty: "Cosmetic", avatar: "/images/doctors/emily-rodriguez.jpg", color: "bg-purple-500" },
  { id: "4", name: "Dr. James Wilson", specialty: "Oral Surgery", avatar: "/images/doctors/james-wilson.jpg", color: "bg-orange-500" },
];

const appointments = [
  { id: "1", doctorId: "1", patient: "John Smith", service: "Checkup", date: new Date(), startTime: "09:00", endTime: "09:30" },
  { id: "2", doctorId: "1", patient: "Emily Davis", service: "Cleaning", date: new Date(), startTime: "10:00", endTime: "10:30" },
  { id: "3", doctorId: "2", patient: "Michael Brown", service: "Braces Adjustment", date: new Date(), startTime: "09:30", endTime: "10:00" },
  { id: "4", doctorId: "2", patient: "Sarah Wilson", service: "Consultation", date: new Date(), startTime: "11:00", endTime: "11:45" },
  { id: "5", doctorId: "3", patient: "David Lee", service: "Whitening", date: new Date(), startTime: "14:00", endTime: "15:00" },
  { id: "6", doctorId: "4", patient: "Jennifer Taylor", service: "Extraction", date: new Date(), startTime: "10:00", endTime: "11:00" },
  { id: "7", doctorId: "1", patient: "Robert Johnson", service: "Filling", date: addDays(new Date(), 1), startTime: "09:00", endTime: "09:45" },
  { id: "8", doctorId: "3", patient: "Lisa Anderson", service: "Veneers Consultation", date: addDays(new Date(), 1), startTime: "11:00", endTime: "12:00" },
];

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30"
];

export default function AdminSchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<"day" | "week">("week");
  const [selectedDoctor, setSelectedDoctor] = useState<string>("all");

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const navigateWeek = (direction: "prev" | "next") => {
    setCurrentDate(prev => addDays(prev, direction === "next" ? 7 : -7));
  };

  const getAppointmentsForSlot = (doctorId: string, date: Date, time: string) => {
    return appointments.filter(apt => 
      apt.doctorId === doctorId && 
      isSameDay(apt.date, date) && 
      apt.startTime === time
    );
  };

  const filteredDoctors = selectedDoctor === "all" 
    ? doctors 
    : doctors.filter(d => d.id === selectedDoctor);

  const todayAppointments = appointments.filter(apt => isSameDay(apt.date, new Date())).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Schedule Management</h1>
          <p className="text-muted-foreground">View and manage clinic schedule</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Block Time
        </Button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Today&apos;s Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{todayAppointments}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Doctors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{doctors.length}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Operating Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">8AM - 6PM</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <Card>
        <CardContent className="pt-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => navigateWeek("prev")}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => navigateWeek("next")}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="font-semibold">
                {format(weekStart, "MMM d")} - {format(addDays(weekStart, 6), "MMM d, yyyy")}
              </div>
              <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
                Today
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by doctor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Doctors</SelectItem>
                  {doctors.map(doctor => (
                    <SelectItem key={doctor.id} value={doctor.id}>{doctor.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex border rounded-lg">
                <Button
                  variant={view === "day" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setView("day")}
                  className="rounded-r-none"
                >
                  Day
                </Button>
                <Button
                  variant={view === "week" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setView("week")}
                  className="rounded-l-none"
                >
                  Week
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Doctor Legend */}
      <div className="flex flex-wrap gap-4">
        {doctors.map(doctor => (
          <div key={doctor.id} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${doctor.color}`} />
            <span className="text-sm">{doctor.name}</span>
          </div>
        ))}
      </div>

      {/* Schedule Grid */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Header */}
            <div className="grid grid-cols-8 border-b bg-muted/30">
              <div className="p-3 text-sm font-medium text-muted-foreground">Time</div>
              {weekDays.map((day, i) => (
                <div
                  key={i}
                  className={`p-3 text-center border-l ${
                    isSameDay(day, new Date()) ? "bg-primary/5" : ""
                  }`}
                >
                  <div className="text-xs text-muted-foreground">{format(day, "EEE")}</div>
                  <div className={`text-lg font-semibold ${
                    isSameDay(day, new Date()) ? "text-primary" : ""
                  }`}>
                    {format(day, "d")}
                  </div>
                </div>
              ))}
            </div>

            {/* Time Slots */}
            <div className="max-h-[600px] overflow-y-auto">
              {timeSlots.map((time) => (
                <div key={time} className="grid grid-cols-8 border-b">
                  <div className="p-2 text-sm text-muted-foreground border-r bg-muted/10">
                    {time}
                  </div>
                  {weekDays.map((day, dayIndex) => (
                    <div
                      key={dayIndex}
                      className={`p-1 border-l min-h-[60px] ${
                        isSameDay(day, new Date()) ? "bg-primary/5" : ""
                      }`}
                    >
                      {filteredDoctors.map(doctor => {
                        const apts = getAppointmentsForSlot(doctor.id, day, time);
                        return apts.map(apt => (
                          <div
                            key={apt.id}
                            className={`${doctor.color} text-white text-xs p-1 rounded mb-1 cursor-pointer hover:opacity-80 transition-opacity`}
                          >
                            <div className="font-medium truncate">{apt.patient}</div>
                            <div className="opacity-80 truncate">{apt.service}</div>
                          </div>
                        ));
                      })}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Today's Schedule Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Schedule Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {doctors.map(doctor => {
              const doctorAppointments = appointments.filter(
                apt => apt.doctorId === doctor.id && isSameDay(apt.date, new Date())
              );
              return (
                <div key={doctor.id} className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                  <Avatar>
                    <AvatarImage src={doctor.avatar} />
                    <AvatarFallback>{doctor.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-medium">{doctor.name}</div>
                    <div className="text-sm text-muted-foreground">{doctor.specialty}</div>
                  </div>
                  <Badge variant="secondary">
                    {doctorAppointments.length} appointments
                  </Badge>
                  <div className="flex gap-1">
                    {doctorAppointments.slice(0, 3).map((apt, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {apt.startTime}
                      </Badge>
                    ))}
                    {doctorAppointments.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{doctorAppointments.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
