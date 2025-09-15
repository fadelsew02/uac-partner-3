import { 
  Bell, 
  User, 
  Shield, 
  Globe, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  Moon,
  Smartphone
} from "lucide-react";
import { Card } from "./ui/card";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";
import { MobileHeader } from "./mobile-header";

export function SettingsScreen() {
  const settingsGroups = [
    {
      title: "Compte",
      items: [
        {
          icon: User,
          label: "Profil",
          description: "Informations personnelles",
          hasArrow: true,
        },
        {
          icon: Shield,
          label: "Sécurité",
          description: "Mot de passe et authentification",
          hasArrow: true,
        },
      ],
    },
    {
      title: "Notifications",
      items: [
        {
          icon: Bell,
          label: "Notifications push",
          description: "Alertes sur votre appareil",
          hasSwitch: true,
          enabled: true,
        },
        {
          icon: Smartphone,
          label: "Notifications par email",
          description: "Rapports et mises à jour",
          hasSwitch: true,
          enabled: false,
        },
      ],
    },
    {
      title: "Application",
      items: [
        {
          icon: Moon,
          label: "Mode sombre",
          description: "Thème de l'interface",
          hasSwitch: true,
          enabled: false,
        },
        {
          icon: Globe,
          label: "Langue",
          description: "Français",
          hasArrow: true,
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          icon: HelpCircle,
          label: "Aide et support",
          description: "FAQ et contact",
          hasArrow: true,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader title="Paramètres" />

      <div className="p-4 space-y-6">
        {/* Profil utilisateur */}
        <Card className="p-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3>Dr. Marie Dubois</h3>
              <p className="text-sm text-muted-foreground">marie.dubois@uac.edu</p>
              <p className="text-xs text-muted-foreground">Administrateur</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>

        {/* Groupes de paramètres */}
        {settingsGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {group.title}
            </h3>
            <Card className="divide-y divide-border">
              {group.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <div key={itemIndex} className="p-4 flex items-center space-x-4">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    {item.hasSwitch && (
                      <Switch defaultChecked={item.enabled} />
                    )}
                    {item.hasArrow && (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                );
              })}
            </Card>
          </div>
        ))}

        {/* Bouton de déconnexion */}
        <div className="pt-4">
          <Button variant="outline" className="w-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
            <LogOut className="w-4 h-4 mr-2" />
            Se déconnecter
          </Button>
        </div>

        {/* Version de l'app */}
        <div className="text-center text-xs text-muted-foreground">
          UAC PartnerHub v1.0.0
        </div>
      </div>
    </div>
  );
}