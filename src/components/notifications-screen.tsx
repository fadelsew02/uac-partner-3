import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MobileHeader } from "./mobile-header";
import { 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  Calendar,
  FileText,
  Users,
  TrendingUp 
} from "lucide-react";

export function NotificationsScreen() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Nouveau partenariat approuvé",
      description: "Université de Lomé - Accord de coopération académique",
      timestamp: "Il y a 2 heures",
      type: "success",
      category: "partenariat",
      read: false,
      priority: "high",
    },
    {
      id: 2,
      title: "Rapport mensuel disponible",
      description: "Analyse d'impact des partenariats - Mars 2024",
      timestamp: "Il y a 5 heures",
      type: "info",
      category: "rapport",
      read: false,
      priority: "medium",
    },
    {
      id: 3,
      title: "Réunion planifiée",
      description: "Comité de suivi des projets - Jeudi 14h00",
      timestamp: "Il y a 8 heures",
      type: "warning",
      category: "reunion",
      read: true,
      priority: "high",
    },
    {
      id: 4,
      title: "Mise à jour du projet",
      description: "Agriculture Durable - Nouveau jalons atteint",
      timestamp: "Hier",
      type: "info",
      category: "projet",
      read: true,
      priority: "low",
    },
    {
      id: 5,
      title: "Invitation à rejoindre",
      description: "Équipe de recherche en technologies vertes",
      timestamp: "Il y a 2 jours",
      type: "info",
      category: "invitation",
      read: false,
      priority: "medium",
    },
  ]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "success":
        return CheckCircle;
      case "warning":
        return AlertCircle;
      case "info":
        return Info;
      default:
        return Info;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "partenariat":
        return Users;
      case "rapport":
        return FileText;
      case "reunion":
        return Calendar;
      case "projet":
        return TrendingUp;
      default:
        return Info;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "success":
        return "text-green-600 bg-green-100";
      case "warning":
        return "text-orange-600 bg-orange-100";
      case "info":
        return "text-blue-600 bg-blue-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-red-500";
      case "medium":
        return "border-l-orange-500";
      case "low":
        return "border-l-green-500";
      default:
        return "border-l-gray-300";
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader title="Notifications" />

      <div className="p-4 space-y-4">
        {/* En-tête avec stats */}
        <div className="flex items-center justify-between">
          <div>
            <h2>Centre de Notifications</h2>
            <p className="text-sm text-muted-foreground">
              {unreadCount} notifications non lues
            </p>
          </div>
          {unreadCount > 0 && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={markAllAsRead}
            >
              Tout marquer lu
            </Button>
          )}
        </div>

        {/* Filtres rapides */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          <Badge variant="secondary" className="whitespace-nowrap">
            Toutes ({notifications.length})
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap">
            Non lues ({unreadCount})
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap">
            Priorité haute
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap">
            Aujourd'hui
          </Badge>
        </div>

        {/* Liste des notifications */}
        <div className="space-y-3">
          {notifications.map((notification) => {
            const TypeIcon = getTypeIcon(notification.type);
            const CategoryIcon = getCategoryIcon(notification.category);
            
            return (
              <Card 
                key={notification.id} 
                className={`p-4 cursor-pointer transition-all border-l-4 ${
                  !notification.read 
                    ? `bg-primary/5 border-primary/20 ${getPriorityColor(notification.priority)}` 
                    : `border-border ${getPriorityColor(notification.priority)}`
                }`}
                onClick={() => markAsRead(notification.id)}
              >
                <div className="flex items-start space-x-4">
                  {/* Icône de catégorie */}
                  <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                    <CategoryIcon className="w-5 h-5 text-muted-foreground" />
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* En-tête de la notification */}
                    <div className="flex items-start justify-between mb-2">
                      <h4 className={`font-medium text-sm ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {notification.title}
                      </h4>
                      <div className="flex items-center space-x-2 ml-2">
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                        <TypeIcon className={`w-4 h-4 ${getTypeColor(notification.type).split(' ')[0]}`} />
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                      {notification.description}
                    </p>

                    {/* Métadonnées */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{notification.timestamp}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${getTypeColor(notification.type)}`}
                        >
                          {notification.category}
                        </Badge>
                        {notification.priority === "high" && (
                          <Badge variant="destructive" className="text-xs">
                            Urgent
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Message si aucune notification */}
        {notifications.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium mb-2">Aucune notification</h3>
            <p className="text-sm text-muted-foreground">
              Vous êtes à jour ! Toutes vos notifications ont été traitées.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}