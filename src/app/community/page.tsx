
"use client";

import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { Search, Trophy, Medal, Crown, TrendingUp, TrendingDown, Minus } from "lucide-react";

const players = [
  { rank: 1, name: "Arjun Sharma", club: "Elite Royals", score: 9842, change: "up", type: "Crown" },
  { rank: 2, name: "Marcus Thorne", club: "London Knights", score: 9710, change: "up", type: "Medal" },
  { rank: 3, name: "David Miller", club: "Mavericks AC", score: 9680, change: "down", type: "Medal" },
  { rank: 4, name: "Siddharth Rao", club: "Delhi Dynamos", score: 9420, change: "neutral" },
  { rank: 5, name: "James Wilson", club: "Sydney Sixers", score: 9310, change: "up" },
  { rank: 6, name: "Li Wang", club: "Beijing Stars", score: 9245, change: "down" },
  { rank: 7, name: "Zubair Khan", club: "Lahore Lions", score: 9112, change: "neutral" },
  { rank: 8, name: "Kevin Pieters", club: "Surrey Heat", score: 8990, change: "up" },
];

export default function CommunityPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">HOOD Club Community</h1>
            <p className="text-muted-foreground">Compete with professional players worldwide and climb the global rankings.</p>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input className="pl-10 bg-white/5 border-white/10" placeholder="Search players..." />
          </div>
        </header>

        {/* Top 3 Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {players.slice(0, 3).map((player, i) => (
            <GlassCard key={i} glow={i === 0} className="text-center relative pt-12">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className={cn(
                  "w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl",
                  i === 0 ? "bg-primary text-background glow-teal" : 
                  i === 1 ? "bg-secondary text-background" : "bg-white/10 text-white"
                )}>
                  {i === 0 ? <Crown className="w-10 h-10" /> : <Medal className="w-10 h-10" />}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1">{player.name}</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">{player.club}</p>
              <div className="text-3xl font-bold text-primary">{player.score.toLocaleString()}</div>
              <div className="text-[10px] text-muted-foreground uppercase font-bold mt-1">Global Performance Score</div>
            </GlassCard>
          ))}
        </div>

        {/* Leaderboard Table */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold">Global Leaderboard</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-muted-foreground uppercase tracking-wider border-b border-white/5">
                  <th className="pb-4 font-bold">Rank</th>
                  <th className="pb-4 font-bold">Player</th>
                  <th className="pb-4 font-bold">Club</th>
                  <th className="pb-4 font-bold text-right">Performance Score</th>
                  <th className="pb-4 font-bold text-center">Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {players.map((player) => (
                  <tr key={player.rank} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 font-bold">#{player.rank}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/10 overflow-hidden">
                          <img src={`https://picsum.photos/seed/${player.name}/100/100`} alt={player.name} />
                        </div>
                        <span className="font-medium">{player.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-muted-foreground">{player.club}</td>
                    <td className="py-4 text-right font-mono font-bold text-primary">{player.score.toLocaleString()}</td>
                    <td className="py-4">
                      <div className="flex justify-center">
                        {player.change === "up" && <TrendingUp className="w-4 h-4 text-primary" />}
                        {player.change === "down" && <TrendingDown className="w-4 h-4 text-destructive" />}
                        {player.change === "neutral" && <Minus className="w-4 h-4 text-muted-foreground" />}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </main>
    </div>
  );
}

const cn = (...inputs: any[]) => inputs.filter(Boolean).join(' ');
