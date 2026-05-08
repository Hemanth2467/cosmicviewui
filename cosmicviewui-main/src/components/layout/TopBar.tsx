import { Bell, Search, ChevronDown, LogOut, User, Settings as SettingsIcon } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border/40 glass backdrop-blur-xl">
      <div className="flex h-full items-center gap-3 px-4 md:px-6">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />

        <div className="relative flex-1 max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search products, orders, customers..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-secondary/50 border border-border/50 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-secondary transition-all"
          />
        </div>

        <div className="flex-1 sm:hidden" />

        <div className="flex items-center gap-2">
          <button className="relative h-10 w-10 rounded-xl glass glass-hover flex items-center justify-center">
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive animate-pulse" />
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 h-10 pl-1 pr-3 rounded-xl glass glass-hover">
                <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                  AK
                </div>
                <div className="hidden md:block text-left leading-tight">
                  <p className="text-xs font-semibold">Alex Kim</p>
                  <p className="text-[10px] text-muted-foreground">Admin</p>
                </div>
                <ChevronDown className="h-3 w-3 text-muted-foreground hidden md:block" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 glass border-border/50">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span className="font-semibold">Alex Kim</span>
                  <span className="text-xs text-muted-foreground font-normal">alex@nebula.app</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                <User className="mr-2 h-4 w-4" /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <SettingsIcon className="mr-2 h-4 w-4" /> Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Badge className="mr-2 bg-gradient-primary text-primary-foreground border-0">Pro</Badge>
                Billing
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer text-destructive">
                <LogOut className="mr-2 h-4 w-4" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
