
"use client";

import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar as CalendarIcon, Mail, User, ShieldCheck } from "lucide-react";

export default function BookingPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Coaching & Consultation</h1>
          <p className="text-muted-foreground">Book sessions with elite ICC-certified coaches for personalized training.</p>
        </header>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h2 className="text-2xl font-bold">Elevate Your Strategy</h2>
            <div className="space-y-6">
              {[
                { title: "One-on-One Technical", desc: "Detailed breakdown of batting or bowling technique via high-speed video." },
                { title: "Strategic Mentorship", desc: "Career planning and match awareness development for pro-level players." },
                { title: "Biomechanical Audit", desc: "Full body movement analysis to identify power leaks and injury risks." }
              ].map((service, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <GlassCard className="bg-primary/5 border-primary/20">
              <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-2">Expert Feedback</p>
              <p className="text-sm italic">"The Zone Analytics completely transformed how I approach my power hitting. The AI-driven data is undeniable."</p>
              <p className="text-xs font-bold mt-4">— Pro Player, IPL 2024</p>
            </GlassCard>
          </div>

          <GlassCard glow>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input className="pl-10 bg-white/5 border-white/10" placeholder="John Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input className="pl-10 bg-white/5 border-white/10" type="email" placeholder="john@pro-cricket.com" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Skill Level</label>
                  <select className="w-full h-10 px-3 rounded-md bg-white/5 border border-white/10 text-sm outline-none focus:ring-1 focus:ring-primary">
                    <option className="bg-background">Amateur</option>
                    <option className="bg-background">Semi-Pro</option>
                    <option className="bg-background">Professional</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Preferred Date</label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input className="pl-10 bg-white/5 border-white/10" type="date" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted-foreground">Message / Goals</label>
                <Textarea className="bg-white/5 border-white/10 min-h-[120px]" placeholder="Tell us what you want to achieve..." />
              </div>

              <Button className="w-full bg-primary text-background hover:bg-primary/90 glow-teal h-12 font-bold uppercase tracking-widest">
                Request Booking
              </Button>
            </form>
          </GlassCard>
        </div>
      </main>
    </div>
  );
}
