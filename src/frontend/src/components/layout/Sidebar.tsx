import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Link, useRouter } from "@tanstack/react-router";
import {
  Download,
  HelpCircle,
  History,
  Home,
  LogOut,
  MessageSquare,
  User,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useAuthStore } from "../../stores/auth-store";
import { ThemeToggle } from "../ui/ThemeToggle";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/profile", label: "Profile", icon: User },
  { path: "/history", label: "History", icon: History },
  { path: "/downloads", label: "Downloads", icon: Download },
  { path: "/help", label: "Help", icon: HelpCircle },
  { path: "/faq", label: "FAQ", icon: MessageSquare },
];

export function Sidebar() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.navigate({ to: "/login" });
  }

  return (
    <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      {/* Brand */}
      <div className="px-6 py-6 border-b border-sidebar-border">
        <h1 className="font-display text-2xl text-accent italic leading-tight">
          Aks-e-bilkees
        </h1>
        <p className="text-xs text-muted-foreground mt-1 font-body">
          Poetry · Duas · Songs
        </p>
      </div>

      {/* User Profile Summary */}
      {user && (
        <div className="px-4 py-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 ring-2 ring-accent/30">
              <AvatarFallback className="bg-accent/10 text-accent font-display text-sm">
                {user.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {user.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {user.isAdmin ? "Administrator" : "Member"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav
        className="flex-1 px-3 py-4 space-y-1 overflow-y-auto"
        data-ocid="sidebar-nav"
      >
        {navItems.map(({ path, label, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-smooth",
              "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              "[&.active]:bg-sidebar-accent [&.active]:text-sidebar-primary [&.active]:border-l-2 [&.active]:border-accent [&.active]:pl-[10px]",
            )}
            data-ocid={`nav-${label.toLowerCase()}`}
          >
            <Icon className="h-4 w-4 flex-shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Bottom Controls */}
      <div className="px-3 py-4 border-t border-sidebar-border space-y-2">
        <div className="flex items-center justify-between px-3 py-1">
          <span className="text-xs text-muted-foreground">Theme</span>
          <ThemeToggle />
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
          data-ocid="btn-logout"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
