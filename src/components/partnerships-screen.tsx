import { useState } from "react";
import { Search, Filter, Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { MobileHeader } from "./mobile-header";

export function PartnershipsScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const partnerships = [
    {
      id: 1,
      name: "Université de Lomé",
      type: "Académique",
      status: "Actif",
      startDate: "Janvier 2024",
      endDate: "Décembre 2025",
      location: "Lomé, Togo",
      description: "Partenariat de recherche en agriculture durable",
      projects: 3,
    },
    {
      id: 2,
      name: "École Supérieure de Commerce",
      type: "Formation",
      status: "En cours",
      startDate: "Mars 2024",
      endDate: "Juin 2024",
      location: "Cotonou, Bénin",
      description: "Programme d'échange d'étudiants",
      projects: 1,
    },
    {
      id: 3,
      name: "Institut Technologique",
      type: "Recherche",
      status: "Actif",
      startDate: "Février 2024",
      endDate: "Février 2026",
      location: "Ouagadougou, Burkina Faso",
      description: "Collaboration en technologies digitales",
      projects: 2,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Actif":
        return "bg-primary/10 text-primary";
      case "En cours":
        return "bg-blue-100 text-blue-700";
      case "Suspendu":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const filteredPartnerships = partnerships.filter(partnership =>
    partnership.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    partnership.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader
        title="Partenariats"
        showSearch={true}
        onSearchClick={() => {}}
      />

      <div className="p-4 space-y-4">
        {/* Barre de recherche et filtres */}
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un partenariat..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="sm" className="px-3">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Liste des partenariats */}
        <div className="space-y-3">
          {filteredPartnerships.map((partnership) => (
            <Card key={partnership.id} className="p-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium mb-1">{partnership.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {partnership.location}
                    </p>
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {partnership.type}
                      </Badge>
                      <Badge className={`text-xs ${getStatusColor(partnership.status)}`}>
                        {partnership.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm" className="p-1">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-1 text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <p className="text-sm">{partnership.description}</p>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{partnership.startDate} - {partnership.endDate}</span>
                  <span className="text-primary">{partnership.projects} projets</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bouton d'ajout */}
        <Button className="w-full" size="lg">
          <Plus className="w-4 h-4 mr-2" />
          Nouveau Partenariat
        </Button>
      </div>
    </div>
  );
}