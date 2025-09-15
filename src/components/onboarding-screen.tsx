import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface OnboardingScreenProps {
  onComplete: (role: string) => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState("");

  const steps = [
    {
      title: "Bienvenue dans UAC PartnerHub",
      subtitle: "Sélectionnez votre rôle pour personnaliser votre expérience",
      content: "role-selection",
    },
    {
      title: "Fonctionnalités Principales",
      subtitle: "Découvrez ce que vous pouvez faire avec l'application",
      content: "features",
    },
    {
      title: "Prêt à Commencer",
      subtitle: "Votre espace de travail collaboratif vous attend",
      content: "ready",
    },
  ];

  const roles = [
    {
      id: "admin",
      title: "Administrateur",
      description: "Gestion complète des partenariats et utilisateurs",
      features: ["Tableau de bord complet", "Gestion des utilisateurs", "Rapports avancés"],
    },
    {
      id: "professor",
      title: "Professeur",
      description: "Collaboration académique et gestion de projets",
      features: ["Suivi des projets", "Collaboration", "Analyse d'impact"],
    },
    {
      id: "student",
      title: "Étudiant",
      description: "Participation aux projets et programmes d'échange",
      features: ["Programmes d'échange", "Suivi des projets", "Notifications"],
    },
  ];

  const features = [
    "Gérez vos partenariats universitaires",
    "Suivez l'avancement des projets",
    "Analysez l'impact de vos collaborations",
    "Recevez des recommandations intelligentes",
    "Exportez vos rapports facilement",
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(selectedRole);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    const step = steps[currentStep];

    switch (step.content) {
      case "role-selection":
        return (
          <div className="space-y-4">
            {roles.map((role) => (
              <Card
                key={role.id}
                className={`p-4 cursor-pointer transition-all duration-200 ${
                  selectedRole === role.id
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border hover:border-primary/50"
                }`}
                onClick={() => setSelectedRole(role.id)}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-medium">{role.title}</h3>
                      {selectedRole === role.id && (
                        <Badge className="bg-primary text-primary-foreground">Sélectionné</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{role.description}</p>
                    <div className="space-y-1">
                      {role.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2 text-xs">
                          <div className="w-1 h-1 bg-primary rounded-full"></div>
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        );

      case "features":
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-primary text-2xl">✨</span>
              </div>
            </div>
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case "ready":
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
              <span className="text-primary text-2xl">🚀</span>
            </div>
            <div className="space-y-2">
              <p className="text-muted-foreground">
                Vous êtes configuré en tant que{" "}
                <span className="font-medium text-foreground">
                  {roles.find(r => r.id === selectedRole)?.title}
                </span>
              </p>
              <p className="text-sm text-muted-foreground">
                Commencez à explorer vos fonctionnalités personnalisées
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* En-tête */}
      <div className="p-4 pb-0">
        <div className="flex items-center justify-between mb-6">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleBack}
            className={currentStep === 0 ? "invisible" : ""}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          {/* Indicateurs de progression */}
          <div className="flex space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index <= currentStep ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
          
          <div className="w-10"> {/* Espaceur pour équilibrer */}
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="px-4 pb-24">
        <div className="max-w-sm mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-xl font-medium mb-2">{steps[currentStep].title}</h1>
            <p className="text-sm text-muted-foreground">{steps[currentStep].subtitle}</p>
          </div>

          {renderStepContent()}
        </div>
      </div>

      {/* Bouton de navigation */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
        <div className="max-w-sm mx-auto">
          <Button
            onClick={handleNext}
            className="w-full"
            disabled={currentStep === 0 && !selectedRole}
          >
            {currentStep === steps.length - 1 ? "Commencer" : "Continuer"}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}