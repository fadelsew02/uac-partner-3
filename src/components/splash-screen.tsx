import { useEffect } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-8 animate-in fade-in duration-500">
        {/* Logo UAC */}
        <div className="w-44 h-44 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
          <div className="text-center">
            <div className="text-primary text-4xl font-medium mb-2">UAC</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Université</div>
          </div>
        </div>
        
        {/* Titre de l'app */}
        <div className="space-y-2">
          <h1 className="text-2xl font-medium text-foreground">UAC PartnerHub</h1>
          <p className="text-muted-foreground">Gestion des partenariats universitaires</p>
        </div>

        {/* Indicateur de chargement */}
        <div className="flex justify-center">
          <div className="w-1 h-1 bg-primary rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}