import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useRouter } from "@tanstack/react-router";
import {
  Download,
  HelpCircle,
  History,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  User,
} from "lucide-react";
import { useState } from "react";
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

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const router = useRouter();

  function handleLogout() {
    logout();
    setOpen(false);
    router.navigate({ to: "/login" });
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          data-ocid="btn-mobile-menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-72 p-0 bg-sidebar border-sidebar-border"
      >
        <div className="flex flex-col h-full">
          {/* Brand */}
          <div className="px-6 py-6 border-b border-sidebar-border">
            <h1 className="font-display text-2xl text-accent italic">
              Aks-e-bilkees
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              Poetry · Duas · Songs
            </p>
          </div>

          {/* User */}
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

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-smooth",
                  "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  "[&.active]:bg-sidebar-accent [&.active]:text-sidebar-primary [&.active]:border-l-2 [&.active]:border-accent [&.active]:pl-[10px]",
                )}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {label}
              </Link>
            ))}
          </nav>

          {/* Bottom */}
          <div className="px-3 py-4 border-t border-sidebar-border space-y-2">
            <div className="flex items-center justify-between px-3 py-1">
              <span className="text-xs text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
