import { Plus, TrendingUp, Users, FolderOpen, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { MobileHeader } from "./mobile-header";
import { DashboardCards } from "./dashboard-cards";
import { PartnershipList } from "./partnership-list";

interface DashboardProps {
  onAddPartnership: () => void;
  onNotificationsClick: () => void;
  onProfileClick: () => void;
  userRole: string;
}

export function Dashboard({ onAddPartnership, onNotificationsClick, onProfileClick, userRole }: DashboardProps) {
  const quickActions = [
    {
      title: "Nouveau Partenariat",
      description: "Enregistrer un partenariat",
      icon: Users,
      action: onAddPartnership,
      color: "text-primary",
    },
    {
      title: "Rapport Mensuel",
      description: "Générer un rapport",
      icon: TrendingUp,
      action: () => {},
      color: "text-blue-600",
    },
    {
      title: "Planifier Réunion",
      description: "Calendrier de réunions",
      icon: Clock,
      action: () => {},
      color: "text-orange-600",
    },
  ];

  const recentActivity = [
    {
      title: "Partenariat approuvé",
      description: "Université de Lomé - Accord de recherche",
      time: "Il y a 2h",
      type: "success",
    },
    {
      title: "Nouveau projet créé",
      description: "Agriculture Durable - Phase pilote",
      time: "Il y a 4h",
      type: "info",
    },
    {
      title: "Rapport généré",
      description: "Analyse d'impact - Mars 2024",
      time: "Hier",
      type: "neutral",
    },
  ];

  const getActivityColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-100 text-green-700";
      case "info":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader
        title="Tableau de Bord"
        showNotifications={true}
        showProfile={true}
        onNotificationsClick={onNotificationsClick}
        onProfileClick={onProfileClick}
      />

      <div className="p-4 space-y-6">
        {/* Message de bienvenue */}
        <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
          <h2 className="font-medium mb-1">Bon retour, Dr. Marie ! 👋</h2>
          <p className="text-sm text-muted-foreground">
            Vous avez 3 nouvelles notifications et 2 projets nécessitent votre attention.
          </p>
        </div>

        {/* Cards de statistiques */}
        <DashboardCards />

        {/* Actions rapides */}
        <div className="space-y-3">
          <h3>Actions Rapides</h3>
          <div className="grid grid-cols-1 gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card 
                  key={index} 
                  className="p-4 cursor-pointer hover:shadow-sm transition-shadow border-0 bg-card"
                  onClick={action.action}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${action.color}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{action.title}</h4>
                      <p className="text-xs text-muted-foreground">{action.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Partenariats récents */}
        <PartnershipList />

        {/* Activité récente */}
        <div className="space-y-3">
          <h3>Activité Récente</h3>
          <div className="space-y-2">
            {recentActivity.map((activity, index) => (
              <Card key={index} className="p-3 border-0 bg-card">
                <div className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${getActivityColor(activity.type).split(' ')[0]}`}></div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{activity.title}</h4>
                    <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Suggestions IA */}
        {userRole === "admin" && (
          <Card className="p-4 bg-accent/30 border-primary/20">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-sm">🤖</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-sm mb-1">Suggestion IA</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Basé sur vos partenariats actuels, nous recommandons d'initier une collaboration 
                  avec l'École Polytechnique de Dakar pour diversifier votre portfolio.
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Bouton d'ajout flottant */}
      <Button
        onClick={onAddPartnership}
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        size="sm"
      >
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  );
}