
"use client";

import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from 'recharts';
import { Target, Zap, Clock, Activity, ChevronUp, ChevronDown } from "lucide-react";

const battingData = [
  { name: 'Mon', avg: 42 },
  { name: 'Tue', avg: 58 },
  { name: 'Wed', avg: 52 },
  { name: 'Thu', avg: 71 },
  { name: 'Fri', avg: 63 },
  { name: 'Sat', avg: 85 },
  { name: 'Sun', avg: 79 },
];

const bowlingData = [
  { name: 'Mon', speed: 132 },
  { name: 'Tue', speed: 135 },
  { name: 'Wed', speed: 134 },
  { name: 'Thu', speed: 138 },
  { name: 'Fri', speed: 136 },
  { name: 'Sat', speed: 141 },
  { name: 'Sun', speed: 140 },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back, Player</h1>
            <p className="text-muted-foreground">Here's your performance intelligence for this week.</p>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Current Form</div>
            <div className="flex items-center gap-2 text-2xl font-bold">
              PLATINUM <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Target, label: "Avg Stance Score", val: "84.2", unit: "/100", trend: "+4.1%", up: true },
            { icon: Zap, label: "Max Bowl Speed", val: "141.5", unit: "km/h", trend: "+2.3%", up: true },
            { icon: Clock, label: "Practice Hours", val: "28.5", unit: "hrs", trend: "-1.2", up: false },
            { icon: Activity, label: "Fitness Index", val: "92", unit: "%", trend: "+0.5%", up: true },
          ].map((stat, i) => (
            <GlassCard key={i} glow className="relative group overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-bold",
                  stat.up ? "text-primary" : "text-destructive"
                )}>
                  {stat.up ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  {stat.trend}
                </div>
              </div>
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-3xl font-bold tracking-tight">
                {stat.val}<span className="text-sm font-medium text-muted-foreground ml-1">{stat.unit}</span>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <GlassCard className="h-[400px] flex flex-col">
            <h3 className="text-lg font-bold mb-6">Batting Performance Trend</h3>
            <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={battingData}>
                  <defs>
                    <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1FF5D1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#1FF5D1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 12}} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#050B1E', border: '1px solid #ffffff10', borderRadius: '8px'}}
                    itemStyle={{color: '#1FF5D1'}}
                  />
                  <Area type="monotone" dataKey="avg" stroke="#1FF5D1" fillOpacity={1} fill="url(#colorAvg)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="h-[400px] flex flex-col">
            <h3 className="text-lg font-bold mb-6">Bowling Velocity Consistency</h3>
            <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bowlingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 12}} />
                  <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
                  <Tooltip 
                    contentStyle={{backgroundColor: '#050B1E', border: '1px solid #ffffff10', borderRadius: '8px'}}
                    itemStyle={{color: '#94F2EC'}}
                  />
                  <Line type="monotone" dataKey="speed" stroke="#94F2EC" strokeWidth={3} dot={{fill: '#94F2EC', r: 4}} activeDot={{r: 6, stroke: '#1FF5D1', strokeWidth: 2}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Recent Activity */}
        <GlassCard>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Recent Activities</h3>
            <button className="text-sm text-primary hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {[
              { type: "AI Analysis", title: "Cover Drive Sequence #42", time: "2 hours ago", status: "Completed" },
              { type: "Match Record", title: "Regional Finals vs Mavericks", time: "Yesterday", status: "Win (42 runs)" },
              { type: "Fitness", title: "Endurance Test - High Intensity", time: "2 days ago", status: "Record Broken" },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-transparent hover:border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">{activity.title}</div>
                    <div className="text-xs text-muted-foreground">{activity.type} &bull; {activity.time}</div>
                  </div>
                </div>
                <div className="text-xs font-medium px-2 py-1 rounded bg-white/10">{activity.status}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </main>
    </div>
  );
}

const cn = (...inputs: any[]) => inputs.filter(Boolean).join(' ');
