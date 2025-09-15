import { useState, useEffect } from "react";
import { SplashScreen } from "./components/splash-screen";
import { OnboardingScreen } from "./components/onboarding-screen";
import { LoginScreen } from "./components/login-screen";
import { Dashboard } from "./components/dashboard";
import { PartnershipsScreen } from "./components/partnerships-screen";
import { ProjectsScreen } from "./components/projects-screen";
import { AnalyticsScreen } from "./components/analytics-screen";
import { SettingsScreen } from "./components/settings-screen";
import { NotificationsScreen } from "./components/notifications-screen";
import { BottomNavigation } from "./components/bottom-navigation";

type AppState = "splash" | "onboarding" | "login" | "app";

export default function App() {
  const [appState, setAppState] = useState<AppState>("splash");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [selectedRole, setSelectedRole] = useState("");

  // Simuler la vérification de l'état de l'utilisateur
  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem("hasSeenOnboarding");
    const isUserLoggedIn = localStorage.getItem("isLoggedIn");
    
    if (isUserLoggedIn === "true" && hasSeenOnboarding === "true") {
      setAppState("app");
      setIsLoggedIn(true);
      setUserRole(localStorage.getItem("userRole") || "admin");
    }
  }, []);

  const handleSplashComplete = () => {
    const hasSeenOnboarding = localStorage.getItem("hasSeenOnboarding");
    if (hasSeenOnboarding === "true") {
      setAppState("login");
    } else {
      setAppState("onboarding");
    }
  };

  const handleOnboardingComplete = (role: string) => {
    setSelectedRole(role);
    localStorage.setItem("hasSeenOnboarding", "true");
    localStorage.setItem("selectedRole", role);
    setAppState("login");
  };

  const handleLogin = (role: string) => {
    setUserRole(role);
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userRole", role);
    setAppState("app");
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case "home":
        return (
          <Dashboard
            onAddPartnership={() => setActiveTab("partnerships")}
            onNotificationsClick={() => setActiveTab("notifications")}
            onProfileClick={() => setActiveTab("settings")}
            userRole={userRole}
          />
        );
      case "partnerships":
        return <PartnershipsScreen />;
      case "projects":
        return <ProjectsScreen />;
      case "analytics":
        return <AnalyticsScreen />;
      case "settings":
        return <SettingsScreen />;
      case "notifications":
        return <NotificationsScreen />;
      default:
        return (
          <Dashboard
            onAddPartnership={() => setActiveTab("partnerships")}
            onNotificationsClick={() => setActiveTab("notifications")}
            onProfileClick={() => setActiveTab("settings")}
            userRole={userRole}
          />
        );
    }
  };

  // Rendu conditionnel basé sur l'état de l'app
  switch (appState) {
    case "splash":
      return <SplashScreen onComplete={handleSplashComplete} />;
    
    case "onboarding":
      return <OnboardingScreen onComplete={handleOnboardingComplete} />;
    
    case "login":
      return (
        <LoginScreen 
          onLogin={handleLogin} 
          preSelectedRole={selectedRole || localStorage.getItem("selectedRole") || "admin"}
        />
      );
    
    case "app":
      return (
        <div className="size-full max-w-md mx-auto bg-background relative">
          {renderActiveScreen()}
          <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
      );
    
    default:
      return <SplashScreen onComplete={handleSplashComplete} />;
  }
}