import { Calendar, CheckCircle, Clock, DollarSign } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { MobileHeader } from "./mobile-header";

export function ProjectsScreen() {
  const projects = [
    {
      id: 1,
      name: "Programme Agriculture Durable",
      partnership: "Université de Lomé",
      status: "En cours",
      progress: 75,
      startDate: "Jan 2024",
      endDate: "Déc 2024",
      budget: "50,000 €",
      tasks: [
        { id: 1, title: "Étude de faisabilité", completed: true },
        { id: 2, title: "Formation des équipes", completed: true },
        { id: 3, title: "Mise en œuvre pilote", completed: false },
        { id: 4, title: "Évaluation finale", completed: false },
      ],
    },
    {
      id: 2,
      name: "Échange Étudiants",
      partnership: "École Supérieure de Commerce",
      status: "Planifié",
      progress: 25,
      startDate: "Mar 2024",
      endDate: "Jun 2024",
      budget: "25,000 €",
      tasks: [
        { id: 1, title: "Sélection candidats", completed: true },
        { id: 2, title: "Préparation logistique", completed: false },
        { id: 3, title: "Accueil étudiants", completed: false },
      ],
    },
    {
      id: 3,
      name: "Recherche Tech Digitale",
      partnership: "Institut Technologique",
      status: "En cours",
      progress: 60,
      startDate: "Fév 2024",
      endDate: "Fév 2025",
      budget: "75,000 €",
      tasks: [
        { id: 1, title: "Analyse des besoins", completed: true },
        { id: 2, title: "Développement prototype", completed: true },
        { id: 3, title: "Tests utilisateurs", completed: false },
        { id: 4, title: "Déploiement", completed: false },
      ],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En cours":
        return "bg-primary/10 text-primary";
      case "Planifié":
        return "bg-blue-100 text-blue-700";
      case "Terminé":
        return "bg-green-100 text-green-700";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader
        title="Projets"
        showSearch={true}
        onSearchClick={() => {}}
      />

      <div className="p-4 space-y-4">
        {projects.map((project) => (
          <Card key={project.id} className="p-4">
            <div className="space-y-4">
              {/* En-tête du projet */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-medium mb-1">{project.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {project.partnership}
                  </p>
                  <Badge className={`text-xs ${getStatusColor(project.status)}`}>
                    {project.status}
                  </Badge>
                </div>
              </div>

              {/* Progression */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Progression</span>
                  <span className="text-primary">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
              </div>

              {/* Informations clés */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{project.startDate} - {project.endDate}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span>{project.budget}</span>
                </div>
              </div>

              {/* Liste des tâches */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Tâches</h4>
                <div className="space-y-1">
                  {project.tasks.slice(0, 3).map((task) => (
                    <div key={task.id} className="flex items-center space-x-2 text-sm">
                      {task.completed ? (
                        <CheckCircle className="w-4 h-4 text-primary" />
                      ) : (
                        <Clock className="w-4 h-4 text-muted-foreground" />
                      )}
                      <span className={task.completed ? "line-through text-muted-foreground" : ""}>
                        {task.title}
                      </span>
                    </div>
                  ))}
                  {project.tasks.length > 3 && (
                    <p className="text-xs text-muted-foreground ml-6">
                      +{project.tasks.length - 3} autres tâches
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}