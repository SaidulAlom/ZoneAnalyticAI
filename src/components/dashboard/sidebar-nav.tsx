
"use client";

import { LayoutDashboard, Video, Trophy, BookOpen, Calendar, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Video, label: "AI Analysis", href: "/analysis" },
  { icon: Trophy, label: "Leaderboard", href: "/community" },
  { icon: BookOpen, label: "Resources", href: "/blog" },
  { icon: Calendar, label: "Coaching", href: "/booking" },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="w-64 border-r border-white/5 h-screen sticky top-0 flex flex-col p-4">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center glow-teal">
          <LayoutDashboard className="w-5 h-5 text-background" />
        </div>
        <span className="font-bold text-lg tracking-tighter">THE ZONE</span>
      </div>

      <nav className="flex-1 space-y-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all",
              pathname === item.href 
                ? "bg-primary/10 text-primary border border-primary/20" 
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="pt-4 mt-4 border-t border-white/5 space-y-1">
        <Link href="/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5">
          <Settings className="w-4 h-4" />
          Settings
        </Link>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
}
