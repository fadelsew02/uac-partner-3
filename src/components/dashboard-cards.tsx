import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Bell, Users, FolderOpen } from "lucide-react";

export function DashboardCards() {
  const stats = [
    {
      title: "Partenariats Actifs",
      value: "12",
      icon: Users,
      color: "text-primary",
    },
    {
      title: "Projets en Cours",
      value: "8",
      progress: 65,
      icon: FolderOpen,
      color: "text-primary",
    },
    {
      title: "Notifications",
      value: "5",
      icon: Bell,
      color: "text-primary",
      hasAlert: true,
    },
  ];

  return (
    <div className="flex space-x-3 overflow-x-auto pb-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="min-w-[140px] p-4 bg-accent/50 border-0">
            <div className="flex items-center justify-between mb-2">
              <Icon className={`w-5 h-5 ${stat.color}`} />
              {stat.hasAlert && (
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              )}
            </div>
            <p className="text-xs text-muted-foreground mb-1">{stat.title}</p>
            <p className="text-xl font-medium">{stat.value}</p>
            {stat.progress && (
              <div className="mt-2">
                <Progress value={stat.progress} className="h-1" />
                <p className="text-xs text-muted-foreground mt-1">{stat.progress}%</p>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}