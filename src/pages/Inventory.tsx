import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Package, Plus, Search, AlertTriangle } from "lucide-react";

const inventoryData = [
  { id: 1, name: "Folding Chairs", quantity: 150, lowStock: false, category: "Furniture" },
  { id: 2, name: "LED Lighting Kit", quantity: 8, lowStock: true, category: "Lighting" },
  { id: 3, name: "Table Linens", quantity: 45, lowStock: false, category: "Decoration" },
  { id: 4, name: "Sound System", quantity: 3, lowStock: true, category: "Audio" },
];

export default function Inventory() {
  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Inventory Management</h2>
          <p className="text-muted-foreground">Manage your event inventory and supplies</p>
        </div>
        <Button className="bg-gradient-primary">
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search inventory..." className="pl-8" />
        </div>
      </div>

      <div className="grid gap-4">
        {inventoryData.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center space-x-4">
                <Package className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">{item.category}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant={item.lowStock ? "destructive" : "secondary"}>
                  {item.lowStock && <AlertTriangle className="mr-1 h-3 w-3" />}
                  {item.quantity} units
                </Badge>
                <Button variant="outline" size="sm">Edit</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}