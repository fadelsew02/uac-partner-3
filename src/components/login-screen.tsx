import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Shield, Eye, EyeOff } from "lucide-react";

interface LoginScreenProps {
  onLogin: (role: string) => void;
  preSelectedRole?: string;
}

export function LoginScreen({ onLogin, preSelectedRole = "admin" }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulation d'authentification
    setTimeout(() => {
      setIsLoading(false);
      onLogin(preSelectedRole);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* En-tête avec logo */}
      <div className="pt-16 pb-8 text-center">
        <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <div className="text-center">
            <div className="text-primary text-lg font-medium">UAC</div>
          </div>
        </div>
        <h1 className="text-xl font-medium mb-1">Connexion</h1>
        <p className="text-sm text-muted-foreground">Accédez à votre espace PartnerHub</p>
      </div>

      {/* Formulaire de connexion */}
      <div className="px-4">
        <div className="max-w-sm mx-auto">
          <Card className="p-6 border-0 shadow-sm bg-card">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm">Adresse email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre.email@uac.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm">Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-12 px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12"
                disabled={isLoading}
              >
                {isLoading ? "Connexion..." : "Se connecter"}
              </Button>
            </form>

            <div className="mt-6 space-y-4">
              <div className="text-center">
                <Button variant="link" className="text-sm text-primary p-0 h-auto">
                  Mot de passe oublié ?
                </Button>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">ou</span>
                </div>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                Pas encore de compte ?{" "}
                <Button variant="link" className="text-primary p-0 h-auto text-sm">
                  Demander un accès
                </Button>
              </div>
            </div>
          </Card>

          {/* Indicateur de sécurité */}
          <div className="flex items-center justify-center space-x-2 mt-6 text-xs text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>Connexion sécurisée SSL</span>
          </div>
        </div>
      </div>
    </div>
  );
}