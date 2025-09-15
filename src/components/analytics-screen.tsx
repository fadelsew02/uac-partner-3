import { TrendingUp, Download, Calendar } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { MobileHeader } from "./mobile-header";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export function AnalyticsScreen() {
  const monthlyData = [
    { name: "Jan", partenariats: 2, projets: 1 },
    { name: "Fév", partenariats: 3, projets: 2 },
    { name: "Mar", partenariats: 4, projets: 3 },
    { name: "Avr", partenariats: 3, projets: 4 },
    { name: "Mai", partenariats: 5, projets: 3 },
  ];

  const partnershipTypes = [
    { name: "Académique", value: 45, color: "#4CAF50" },
    { name: "Recherche", value: 30, color: "#81C784" },
    { name: "Formation", value: 25, color: "#A5D6A7" },
  ];

  const kpis = [
    {
      title: "Total Partenariats",
      value: "12",
      change: "+3",
      trend: "up",
      description: "Ce mois",
    },
    {
      title: "Projets Actifs",
      value: "8",
      change: "+2",
      trend: "up",
      description: "En cours",
    },
    {
      title: "Budget Total",
      value: "150K€",
      change: "+25K€",
      trend: "up",
      description: "Alloué",
    },
    {
      title: "Taux de Réussite",
      value: "85%",
      change: "+5%",
      trend: "up",
      description: "Projets terminés",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader
        title="Analyse"
        showSearch={false}
      />

      <div className="p-4 space-y-6">
        {/* En-tête avec export */}
        <div className="flex items-center justify-between">
          <div>
            <h2>Analyse d'Impact</h2>
            <p className="text-sm text-muted-foreground">
              Période : Janvier - Mai 2024
            </p>
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 gap-3">
          {kpis.map((kpi, index) => (
            <Card key={index} className="p-4">
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">{kpi.title}</p>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-medium">{kpi.value}</span>
                  <div className="flex items-center space-x-1 text-xs text-primary">
                    <TrendingUp className="w-3 h-3" />
                    <span>{kpi.change}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{kpi.description}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Graphique évolution mensuelle */}
        <Card className="p-4">
          <div className="space-y-4">
            <h3>Évolution Mensuelle</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Bar dataKey="partenariats" fill="#4CAF50" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="projets" fill="#81C784" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center space-x-4 text-xs">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-primary rounded"></div>
                <span>Partenariats</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-primary/60 rounded"></div>
                <span>Projets</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Répartition par type */}
        <Card className="p-4">
          <div className="space-y-4">
            <h3>Types de Partenariats</h3>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={partnershipTypes}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={60}
                    dataKey="value"
                  >
                    {partnershipTypes.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {partnershipTypes.map((type, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded"
                      style={{ backgroundColor: type.color }}
                    ></div>
                    <span>{type.name}</span>
                  </div>
                  <span className="font-medium">{type.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Prédictions IA */}
        <Card className="p-4 bg-accent/30">
          <div className="space-y-2">
            <h4 className="flex items-center space-x-2">
              <span>🤖</span>
              <span>Suggestions IA</span>
            </h4>
            <p className="text-sm text-muted-foreground">
              Basé sur les tendances actuelles, nous recommandons de cibler 2 nouveaux partenariats académiques d'ici la fin du trimestre.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}