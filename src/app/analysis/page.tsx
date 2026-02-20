
"use client";

import { useState } from "react";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, Camera, FileVideo, Cpu, CheckCircle2, AlertCircle } from "lucide-react";
import { aiPerformanceFeedback } from "@/ai/flows/ai-performance-feedback-flow";
import { useToast } from "@/hooks/use-toast";

export default function AIAnalysisPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<any>(null);
  const { toast } = useToast();

  const simulateAnalysis = async () => {
    setIsAnalyzing(true);
    setProgress(0);
    
    // Simulate steps
    const steps = ["Reading stance data...", "Analyzing joint angles...", "Calculating timing...", "Finalizing feedback..."];
    
    for (let i = 0; i < 100; i += 2) {
      setProgress(i);
      await new Promise(r => setTimeout(r, 60));
    }

    setResults({
      stance: 88,
      timing: "Excellent",
      heatmap: "https://picsum.photos/seed/heatmap/400/400",
      feedback: {
        battingStanceFeedback: "Your footwork is precise, but head position could be 2 degrees lower for better balance.",
        shotTimingFeedback: "Sweet spot contact achieved in 85% of frames.",
        fitnessAlerts: "Slight strain detected in left hamstring during the follow-through. Recommended rest: 12 hours."
      }
    });
    
    setIsAnalyzing(false);
    toast({
      title: "Analysis Complete",
      description: "AI has finished processing your performance video.",
    });
  };

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">AI Performance Engine</h1>
          <p className="text-muted-foreground">Upload your training footage for frame-by-frame biomechanical analysis.</p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="xl:col-span-2 space-y-8">
            <GlassCard className="border-dashed border-2 border-primary/30 flex flex-col items-center justify-center p-12 text-center group cursor-pointer hover:bg-primary/5 transition-all">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Drag & Drop Practice Video</h3>
              <p className="text-muted-foreground mb-8 max-w-sm">Support for MP4, MOV. Max file size 500MB. Focus on 4K resolution for best results.</p>
              <div className="flex gap-4">
                <Button onClick={simulateAnalysis} disabled={isAnalyzing} className="bg-primary text-background hover:bg-primary/90 glow-teal">
                  <FileVideo className="mr-2 w-4 h-4" /> Select Video
                </Button>
                <Button variant="outline" className="border-white/10 hover:bg-white/5">
                  <Camera className="mr-2 w-4 h-4" /> Live Capture
                </Button>
              </div>
            </GlassCard>

            {isAnalyzing && (
              <GlassCard glow>
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 rounded-lg bg-primary/20 text-primary animate-pulse">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-bold">Analyzing stance and biomechanics...</span>
                      <span className="text-xs text-primary">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                </div>
              </GlassCard>
            )}

            {results && (
              <GlassCard className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <h3 className="text-lg font-bold">Analysis Results</h3>
                  <div className="text-xs text-primary font-bold tracking-widest bg-primary/10 px-2 py-1 rounded">GEN AI ENGINE V2.4</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-white/5">
                    <div className="text-xs text-muted-foreground uppercase mb-1">Stance Score</div>
                    <div className="text-3xl font-bold text-primary">{results.stance}%</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <div className="text-xs text-muted-foreground uppercase mb-1">Timing Accuracy</div>
                    <div className="text-3xl font-bold text-secondary">{results.timing}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <div className="text-xs text-muted-foreground uppercase mb-1">Impact Power</div>
                    <div className="text-3xl font-bold text-white">8.4<span className="text-sm font-normal text-muted-foreground ml-1">kN</span></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <p className="text-sm leading-relaxed">{results.feedback.battingStanceFeedback}</p>
                  </div>
                  <div className="flex gap-4">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <p className="text-sm leading-relaxed">{results.feedback.shotTimingFeedback}</p>
                  </div>
                  <div className="flex gap-4">
                    <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
                    <p className="text-sm leading-relaxed italic text-destructive">{results.feedback.fitnessAlerts}</p>
                  </div>
                </div>
              </GlassCard>
            )}
          </div>

          {/* Heatmap/Visualization Sidebar */}
          <div className="space-y-8">
            <GlassCard className="p-2 overflow-hidden">
              <div className="bg-black/60 aspect-square rounded-lg flex items-center justify-center relative">
                {results ? (
                  <img src={results.heatmap} alt="AI Heatmap" className="w-full h-full object-cover opacity-80" />
                ) : (
                  <div className="text-center p-8">
                    <Cpu className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-xs text-muted-foreground">Visualization will appear after analysis</p>
                  </div>
                )}
                <div className="absolute top-4 left-4 text-[10px] bg-black/80 px-2 py-1 rounded border border-white/10 uppercase tracking-widest text-primary font-bold">
                  Heatmap Overlay
                </div>
              </div>
            </GlassCard>

            <GlassCard>
              <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Recommended Drills</h4>
              <div className="space-y-4">
                {[
                  { name: "Stability Plank-to-Drive", time: "15 min" },
                  { name: "Shadow Sweeps", time: "10 min" },
                  { name: "Resistance Band Bowls", time: "20 min" },
                ].map((drill, i) => (
                  <div key={i} className="flex items-center justify-between text-sm group cursor-pointer hover:text-primary transition-colors">
                    <span className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" /> {drill.name}
                    </span>
                    <span className="text-xs text-muted-foreground group-hover:text-primary">{drill.time}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  );
}
