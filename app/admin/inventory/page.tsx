"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  Package,
  AlertTriangle,
  Filter,
  Download,
  Upload,
  MoreHorizontal,
  Edit,
  Trash2,
  ArrowUpDown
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { Progress } from "@/components/ui/progress";

const inventoryItems = [
  {
    id: "INV001",
    name: "Dental Mirrors",
    category: "Instruments",
    sku: "DM-001",
    quantity: 150,
    minStock: 50,
    unit: "pieces",
    unitPrice: 5.99,
    supplier: "DentalSupply Co.",
    lastRestocked: "2024-01-10",
    expiryDate: null
  },
  {
    id: "INV002",
    name: "Nitrile Gloves (M)",
    category: "Disposables",
    sku: "NG-M-001",
    quantity: 25,
    minStock: 100,
    unit: "boxes",
    unitPrice: 12.99,
    supplier: "MedSupplies Inc.",
    lastRestocked: "2024-01-05",
    expiryDate: "2025-06-01"
  },
  {
    id: "INV003",
    name: "Composite Resin",
    category: "Materials",
    sku: "CR-001",
    quantity: 45,
    minStock: 20,
    unit: "syringes",
    unitPrice: 89.99,
    supplier: "DentalMaterials Ltd.",
    lastRestocked: "2024-01-08",
    expiryDate: "2024-12-01"
  },
  {
    id: "INV004",
    name: "Anesthetic Cartridges",
    category: "Medications",
    sku: "AC-001",
    quantity: 10,
    minStock: 50,
    unit: "boxes",
    unitPrice: 45.00,
    supplier: "PharmaDental",
    lastRestocked: "2024-01-01",
    expiryDate: "2024-08-15"
  },
  {
    id: "INV005",
    name: "Dental Bibs",
    category: "Disposables",
    sku: "DB-001",
    quantity: 500,
    minStock: 200,
    unit: "pieces",
    unitPrice: 0.15,
    supplier: "DentalSupply Co.",
    lastRestocked: "2024-01-12",
    expiryDate: null
  },
  {
    id: "INV006",
    name: "Sterilization Pouches",
    category: "Sterilization",
    sku: "SP-001",
    quantity: 800,
    minStock: 500,
    unit: "pieces",
    unitPrice: 0.25,
    supplier: "SterileTech",
    lastRestocked: "2024-01-11",
    expiryDate: "2026-01-01"
  },
  {
    id: "INV007",
    name: "X-Ray Film",
    category: "Imaging",
    sku: "XF-001",
    quantity: 30,
    minStock: 50,
    unit: "boxes",
    unitPrice: 75.00,
    supplier: "ImagingPro",
    lastRestocked: "2023-12-20",
    expiryDate: "2025-03-01"
  },
  {
    id: "INV008",
    name: "Dental Floss",
    category: "Patient Care",
    sku: "DF-001",
    quantity: 200,
    minStock: 100,
    unit: "units",
    unitPrice: 2.50,
    supplier: "OralCare Plus",
    lastRestocked: "2024-01-09",
    expiryDate: null
  }
];

const categories = ["All", "Instruments", "Disposables", "Materials", "Medications", "Sterilization", "Imaging", "Patient Care"];

export default function AdminInventoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("all");

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;
    const matchesStock = 
      stockFilter === "all" ||
      (stockFilter === "low" && item.quantity <= item.minStock) ||
      (stockFilter === "adequate" && item.quantity > item.minStock);
    return matchesSearch && matchesCategory && matchesStock;
  });

  const lowStockItems = inventoryItems.filter(item => item.quantity <= item.minStock);
  const totalValue = inventoryItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);

  const getStockStatus = (quantity: number, minStock: number) => {
    const ratio = quantity / minStock;
    if (ratio <= 0.5) return { label: "Critical", variant: "destructive" as const, color: "bg-red-500" };
    if (ratio <= 1) return { label: "Low", variant: "secondary" as const, color: "bg-yellow-500" };
    return { label: "Adequate", variant: "outline" as const, color: "bg-green-500" };
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">Track and manage dental supplies and equipment</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Item</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Item Name</Label>
                  <Input placeholder="Enter item name" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>SKU</Label>
                    <Input placeholder="SKU-001" />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.slice(1).map(cat => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label>Min Stock</Label>
                    <Input type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label>Unit Price</Label>
                    <Input type="number" placeholder="0.00" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Supplier</Label>
                  <Input placeholder="Supplier name" />
                </div>
                <div className="space-y-2">
                  <Label>Notes</Label>
                  <Textarea placeholder="Additional notes..." />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button>Add Item</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventoryItems.length}</div>
            <p className="text-xs text-muted-foreground">Across {categories.length - 1} categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{lowStockItems.length}</div>
            <p className="text-xs text-muted-foreground">Need reordering</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Current inventory value</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Expiring Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">2</div>
            <p className="text-xs text-muted-foreground">Within 3 months</p>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800">Low Stock Alert</h3>
                <p className="text-sm text-yellow-700">
                  {lowStockItems.length} items are running low: {lowStockItems.map(i => i.name).join(", ")}
                </p>
              </div>
              <Button size="sm" variant="outline" className="ml-auto">
                Reorder
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categories.map(cat => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={stockFilter} onValueChange={setStockFilter}>
          <SelectTrigger className="w-[180px]">
            <Package className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stock Levels</SelectItem>
            <SelectItem value="low">Low Stock</SelectItem>
            <SelectItem value="adequate">Adequate Stock</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Inventory Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Button variant="ghost" className="p-0 h-auto font-semibold">
                  Item Name <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-center">Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Unit Price</TableHead>
              <TableHead className="text-right">Total Value</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.map((item) => {
              const status = getStockStatus(item.quantity, item.minStock);
              const stockPercentage = Math.min((item.quantity / item.minStock) * 100, 100);
              return (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="text-muted-foreground">{item.sku}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="w-32">
                      <div className="flex justify-between text-sm mb-1">
                        <span>{item.quantity} {item.unit}</span>
                        <span className="text-muted-foreground">/{item.minStock}</span>
                      </div>
                      <Progress value={stockPercentage} className="h-2" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </TableCell>
                  <TableCell className="text-right">${item.unitPrice.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-medium">
                    ${(item.quantity * item.unitPrice).toFixed(2)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{item.supplier}</TableCell>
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
                          <Package className="h-4 w-4 mr-2" /> Restock
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
