import { Menu, Search, Bell, User } from "lucide-react";
import { Button } from "./ui/button";

interface MobileHeaderProps {
  title: string;
  showMenu?: boolean;
  showSearch?: boolean;
  showNotifications?: boolean;
  showProfile?: boolean;
  onMenuClick?: () => void;
  onSearchClick?: () => void;
  onNotificationsClick?: () => void;
  onProfileClick?: () => void;
}

export function MobileHeader({
  title,
  showMenu = false,
  showSearch = false,
  showNotifications = false,
  showProfile = false,
  onMenuClick,
  onSearchClick,
  onNotificationsClick,
  onProfileClick,
}: MobileHeaderProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-white border-b border-border">
      <div className="flex items-center space-x-3">
        {showMenu && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onMenuClick}
            className="p-2"
          >
            <Menu className="w-5 h-5" />
          </Button>
        )}
        <h1 className="text-lg font-medium">{title}</h1>
      </div>
      
      <div className="flex items-center space-x-2">
        {showSearch && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onSearchClick}
            className="p-2"
          >
            <Search className="w-5 h-5" />
          </Button>
        )}
        {showNotifications && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onNotificationsClick}
            className="p-2 relative"
          >
            <Bell className="w-5 h-5" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></div>
          </Button>
        )}
        {showProfile && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onProfileClick}
            className="p-2"
          >
            <User className="w-5 h-5" />
          </Button>
        )}
      </div>
    </div>
  );
}