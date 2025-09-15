import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, MapPin } from "lucide-react";

export function PartnershipList() {
  const partnerships = [
    {
      id: 1,
      name: "Université de Lomé",
      type: "Académique",
      status: "Actif",
      startDate: "Jan 2024",
      location: "Togo",
      projects: 3,
    },
    {
      id: 2,
      name: "École Supérieure de Commerce",
      type: "Formation",
      status: "En cours",
      startDate: "Mar 2024",
      location: "Bénin",
      projects: 1,
    },
    {
      id: 3,
      name: "Institut Technologique",
      type: "Recherche",
      status: "Actif",
      startDate: "Fév 2024",
      location: "Burkina Faso",
      projects: 2,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Actif":
        return "bg-primary/10 text-primary";
      case "En cours":
        return "bg-secondary/20 text-secondary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3>Partenariats Récents</h3>
        <button className="text-primary text-sm">Voir tout</button>
      </div>
      
      {partnerships.map((partnership) => (
        <Card key={partnership.id} className="p-4 border border-border">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h4 className="font-medium mb-1">{partnership.name}</h4>
              <div className="flex items-center space-x-2 mb-2">
                <Badge variant="secondary" className="text-xs">
                  {partnership.type}
                </Badge>
                <Badge className={`text-xs ${getStatusColor(partnership.status)}`}>
                  {partnership.status}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{partnership.startDate}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{partnership.location}</span>
              </div>
            </div>
            <span className="text-primary">{partnership.projects} projets</span>
          </div>
        </Card>
      ))}
    </div>
  );
}