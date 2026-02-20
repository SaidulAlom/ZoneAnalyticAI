
"use client";

import { Navbar } from "@/components/landing/navbar";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Target, Zap, TrendingUp, Users, ArrowRight, ShieldCheck, Cpu } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10" />
        
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold mb-6 animate-pulse">
            <Cpu className="w-3 h-3" />
            AI-POWERED PERFORMANCE INTELLIGENCE
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            MASTER THE GAME WITH <br />
            <span className="text-primary italic">THE ZONE</span> ANALYTICS
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Professional-grade cricket intelligence using advanced motion analysis and predictive statistics. Elevate your performance with the tool used by elite athletes.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-12 px-8 bg-primary text-background hover:bg-primary/90 glow-teal group" asChild>
              <Link href="/analysis">
                Start Your Analysis <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 border-white/10 hover:bg-white/5" asChild>
              <Link href="/community">Join the Club</Link>
            </Button>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="container mx-auto px-4 mt-20">
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-3xl -z-10" />
            <GlassCard className="p-2 border-white/5 overflow-hidden">
              <div className="rounded-lg overflow-hidden border border-white/10 bg-black/40 aspect-video flex items-center justify-center text-muted-foreground">
                <img 
                  src="https://picsum.photos/seed/dashboard-preview/1200/800" 
                  alt="Dashboard Preview" 
                  className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-700"
                />
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Intelligence Modules</h2>
            <p className="text-muted-foreground">Cutting edge technology for every aspect of your game.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Target, title: "Batting Stance", desc: "Real-time pose estimation to perfect your balance and head position." },
              { icon: Zap, title: "Bowling Speed", desc: "Precise velocity tracking and release point consistency analysis." },
              { icon: TrendingUp, title: "Fitness Trends", desc: "Monitor biometric data to optimize recovery and prevent injuries." },
              { icon: ShieldCheck, title: "Data Security", desc: "Enterprise-grade protection for your professional performance data." }
            ].map((feature, i) => (
              <GlassCard key={i} className="hover:border-primary/50 transition-colors group">
                <feature.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Target className="w-6 h-6 text-primary" />
            <span className="font-bold tracking-tighter">ZONE ANALYTICS AI</span>
          </div>
          <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
            The future of professional cricket performance. Engineered for athletes who demand excellence.
          </p>
          <div className="flex justify-center gap-8 text-xs font-medium text-muted-foreground">
            <Link href="#" className="hover:text-primary">Privacy</Link>
            <Link href="#" className="hover:text-primary">Terms</Link>
            <Link href="#" className="hover:text-primary">API Docs</Link>
            <Link href="#" className="hover:text-primary">Support</Link>
          </div>
          <div className="mt-8 text-[10px] text-muted-foreground/50 uppercase tracking-[0.2em]">
            &copy; 2024 Zone Analytics Intelligence Group
          </div>
        </div>
      </footer>
    </div>
  );
}
