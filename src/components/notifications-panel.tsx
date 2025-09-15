import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, CheckCircle } from "lucide-react";

export function NotificationsPanel() {
  const notifications = [
    {
      id: 1,
      title: "Nouveau partenariat approuvé",
      description: "Université de Lomé - Accord de coopération",
      timestamp: "Il y a 2h",
      type: "success",
      read: false,
    },
    {
      id: 2,
      title: "Rapport mensuel disponible",
      description: "Analyse d'impact des partenariats - Mars 2024",
      timestamp: "Il y a 5h",
      type: "info",
      read: false,
    },
    {
      id: 3,
      title: "Réunion planifiée",
      description: "Comité de suivi des projets",
      timestamp: "Hier",
      type: "warning",
      read: true,
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-primary/10 text-primary";
      case "warning":
        return "bg-orange-100 text-orange-700";
      case "info":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3>Notifications</h3>
        <button className="text-primary text-sm">Tout marquer lu</button>
      </div>
      
      {notifications.map((notification) => (
        <Card key={notification.id} className={`p-4 border ${!notification.read ? 'border-primary/20 bg-primary/5' : 'border-border'}`}>
          <div className="flex items-start space-x-3">
            <div className={`w-2 h-2 rounded-full mt-2 ${!notification.read ? 'bg-primary' : 'bg-muted'}`}></div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-1">
                <h4 className="font-medium text-sm">{notification.title}</h4>
                {!notification.read && <CheckCircle className="w-4 h-4 text-primary" />}
              </div>
              <p className="text-sm text-muted-foreground mb-2">{notification.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{notification.timestamp}</span>
                </div>
                <Badge className={`text-xs ${getTypeColor(notification.type)}`}>
                  {notification.type}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}