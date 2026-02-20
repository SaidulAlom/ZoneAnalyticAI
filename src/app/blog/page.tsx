
"use client";

import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { Search, BookOpen, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";

const posts = [
  {
    title: "AI in Cricket: The Future of High-Performance Training",
    category: "Technology",
    time: "5 min read",
    image: "https://picsum.photos/seed/cricket-ai-blog/800/400",
    excerpt: "How computer vision is changing the way professional players analyze their batting stances and footwork in real-time."
  },
  {
    title: "Cybersecurity in Professional Sports Data",
    category: "Data",
    time: "8 min read",
    image: "https://picsum.photos/seed/cyber-sports/800/400",
    excerpt: "Protecting sensitive biometric and tactical performance data in the age of global scouting networks."
  },
  {
    title: "Optimizing Recovery: The Science of Biometric Feedback",
    category: "Fitness",
    time: "6 min read",
    image: "https://picsum.photos/seed/fitness-blog/800/400",
    excerpt: "Using HRV and sleep tracking to predict injury risk and peak performance windows for bowlers."
  },
  {
    title: "The Physics of Reverse Swing: A Computational Approach",
    category: "Science",
    time: "10 min read",
    image: "https://picsum.photos/seed/physics-swing/800/400",
    excerpt: "Analyzing drag coefficients and seam orientation using advanced fluid dynamics models."
  }
];

export default function BlogPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Performance Resources</h1>
            <p className="text-muted-foreground">Expert insights into sports science, technology, and elite performance.</p>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input className="pl-10 bg-white/5 border-white/10" placeholder="Search articles..." />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, i) => (
            <Link key={i} href={`/blog/${i}`}>
              <GlassCard className="group h-full overflow-hidden flex flex-col hover:border-primary/40 transition-all p-0">
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-100" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary/10 text-primary border border-primary/30 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <Clock className="w-3 h-3" /> {post.time}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-6">{post.excerpt}</p>
                  <div className="mt-auto flex items-center gap-1 text-xs font-bold text-primary group-hover:gap-2 transition-all uppercase tracking-widest">
                    Read Article <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
