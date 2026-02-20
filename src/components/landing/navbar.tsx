
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Target } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/50 backdrop-blur-lg border-b border-white/5">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center glow-teal">
            <Target className="w-5 h-5 text-background" />
          </div>
          <span className="font-bold text-xl tracking-tighter text-foreground group-hover:text-primary transition-colors">
            ZONE ANALYTICS
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="/analysis" className="hover:text-primary transition-colors">Analysis</Link>
          <Link href="/community" className="hover:text-primary transition-colors">Community</Link>
          <Link href="/blog" className="hover:text-primary transition-colors">Resources</Link>
          <Link href="/booking" className="hover:text-primary transition-colors">Coaching</Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-foreground hover:text-primary" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button className="bg-primary text-background hover:bg-primary/90 glow-teal" asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
