import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Mail, Phone, Star } from "lucide-react";

const suppliers = [
  { id: 1, name: "Premium Catering Co.", email: "contact@premiumcatering.com", phone: "+1 555-0123", rating: 4.8, category: "Catering", status: "active" },
  { id: 2, name: "Elite Decorations", email: "info@elitedecorations.com", phone: "+1 555-0124", rating: 4.6, category: "Decoration", status: "active" },
  { id: 3, name: "Sound & Light Pro", email: "hello@soundlightpro.com", phone: "+1 555-0125", rating: 4.9, category: "Audio/Visual", status: "pending" },
];

export default function Suppliers() {
  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Suppliers</h2>
          <p className="text-muted-foreground">Manage your supplier relationships</p>
        </div>
        <Button className="bg-gradient-primary">Add Supplier</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {suppliers.map((supplier) => (
          <Card key={supplier.id} className="bg-gradient-card border-0">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Building2 className="h-6 w-6 text-primary" />
                <Badge variant={supplier.status === "active" ? "default" : "secondary"}>
                  {supplier.status}
                </Badge>
              </div>
              <CardTitle>{supplier.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{supplier.category}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center text-sm">
                <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                {supplier.email}
              </div>
              <div className="flex items-center text-sm">
                <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                {supplier.phone}
              </div>
              <div className="flex items-center text-sm">
                <Star className="mr-2 h-4 w-4 fill-yellow-400 text-yellow-400" />
                {supplier.rating} rating
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}