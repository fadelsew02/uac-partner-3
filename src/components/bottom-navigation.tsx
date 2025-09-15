import { Home, Users, FolderOpen, BarChart3, Settings } from "lucide-react";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: "home", icon: Home, label: "Accueil" },
    { id: "partnerships", icon: Users, label: "Partenariats" },
    { id: "projects", icon: FolderOpen, label: "Projets" },
    { id: "analytics", icon: BarChart3, label: "Analyse" },
    { id: "settings", icon: Settings, label: "Paramètres" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-border z-50 shadow-lg">
      <div className="flex h-16 max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center space-y-1 transition-all duration-200 relative ${
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {/* Indicateur actif */}
              {isActive && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full"></div>
              )}
              
              <div className={`p-1.5 rounded-xl transition-colors ${
                isActive ? "bg-primary/10" : ""
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}