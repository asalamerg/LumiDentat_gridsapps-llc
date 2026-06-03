"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  DollarSign,
  Clock,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

const services = [
  {
    id: "1",
    name: "General Checkup",
    category: "General",
    description: "Comprehensive dental examination and cleaning",
    duration: 30,
    priceFrom: 75,
    priceTo: 150,
    isActive: true,
    bookings: 156,
    rating: 4.9
  },
  {
    id: "2",
    name: "Teeth Whitening",
    category: "Cosmetic",
    description: "Professional teeth whitening treatment",
    duration: 60,
    priceFrom: 200,
    priceTo: 400,
    isActive: true,
    bookings: 89,
    rating: 4.8
  },
  {
    id: "3",
    name: "Dental Implants",
    category: "Surgery",
    description: "Single tooth dental implant procedure",
    duration: 120,
    priceFrom: 1500,
    priceTo: 3000,
    isActive: true,
    bookings: 34,
    rating: 4.9
  },
  {
    id: "4",
    name: "Root Canal",
    category: "Endodontics",
    description: "Root canal therapy for infected teeth",
    duration: 90,
    priceFrom: 500,
    priceTo: 1000,
    isActive: true,
    bookings: 67,
    rating: 4.7
  },
  {
    id: "5",
    name: "Orthodontic Consultation",
    category: "Orthodontics",
    description: "Initial consultation for braces or aligners",
    duration: 45,
    priceFrom: 100,
    priceTo: 150,
    isActive: true,
    bookings: 112,
    rating: 4.9
  },
  {
    id: "6",
    name: "Wisdom Tooth Extraction",
    category: "Surgery",
    description: "Surgical removal of wisdom teeth",
    duration: 60,
    priceFrom: 200,
    priceTo: 500,
    isActive: false,
    bookings: 45,
    rating: 4.6
  },
  {
    id: "7",
    name: "Dental Crown",
    category: "Restorative",
    description: "Custom dental crown fitting",
    duration: 90,
    priceFrom: 800,
    priceTo: 1500,
    isActive: true,
    bookings: 78,
    rating: 4.8
  },
  {
    id: "8",
    name: "Pediatric Checkup",
    category: "Pediatric",
    description: "Dental examination for children",
    duration: 30,
    priceFrom: 50,
    priceTo: 100,
    isActive: true,
    bookings: 143,
    rating: 4.9
  }
];

export default function AdminServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeServices = services.filter(s => s.isActive).length;
  const totalBookings = services.reduce((sum, s) => sum + s.bookings, 0);
  const avgRating = (services.reduce((sum, s) => sum + s.rating, 0) / services.length).toFixed(1);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Services Management</h1>
          <p className="text-muted-foreground">Manage dental services and pricing</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Service
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Service</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Service Name</Label>
                <Input placeholder="Enter service name" />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input placeholder="e.g., General, Cosmetic, Surgery" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Describe the service..." />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Duration (min)</Label>
                  <Input type="number" placeholder="30" />
                </div>
                <div className="space-y-2">
                  <Label>Price From</Label>
                  <Input type="number" placeholder="100" />
                </div>
                <div className="space-y-2">
                  <Label>Price To</Label>
                  <Input type="number" placeholder="200" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Label>Active Status</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>
                  Add Service
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Services</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{services.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Services</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeServices}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBookings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold">{avgRating}</span>
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search services..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Services Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Price Range</TableHead>
              <TableHead className="text-center">Bookings</TableHead>
              <TableHead className="text-center">Rating</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredServices.map((service) => (
              <TableRow key={service.id}>
                <TableCell>
                  <div>
                    <div className="font-medium">{service.name}</div>
                    <div className="text-sm text-muted-foreground line-clamp-1">
                      {service.description}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{service.category}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {service.duration} min
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    {service.priceFrom} - {service.priceTo}
                  </div>
                </TableCell>
                <TableCell className="text-center">{service.bookings}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    {service.rating}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={service.isActive ? "default" : "secondary"}>
                    {service.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        {service.isActive ? (
                          <>
                            <EyeOff className="h-4 w-4 mr-2" /> Deactivate
                          </>
                        ) : (
                          <>
                            <Eye className="h-4 w-4 mr-2" /> Activate
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
