"use client"

import * as React from "react"
import { BlueprintHeader } from "@/components/BlueprintHeader"
import { IdeaForm } from "@/components/IdeaForm"
import { BlueprintViewer } from "@/components/BlueprintViewer"
import { generateBlueprint, type BlueprintOutput } from "@/ai/flows/generate-blueprint"
import { Loader2, Zap, LayoutGrid, Users, ShieldCheck, Database, Layers, BrainCircuit } from "lucide-react"

export default function IdeaForgeApp() {
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [blueprint, setBlueprint] = React.useState<BlueprintOutput | null>(null)
  const [lastIdea, setLastIdea] = React.useState("")
  const [loadingStep, setLoadingStep] = React.useState(0)

  const loadingSteps = [
    { icon: <BrainCircuit className="h-5 w-5" />, label: "Activating Idea Analyzer Agent..." },
    { icon: <LayoutGrid className="h-5 w-5" />, label: "Scoping Market Competition Data..." },
    { icon: <Zap className="h-5 w-5" />, label: "Modeling Revenue & Growth Strategies..." },
    { icon: <ShieldCheck className="h-5 w-5" />, label: "Running Risk Red-Team Simulation..." },
    { icon: <Layers className="h-5 w-5" />, label: "Architecting Tech Stack & Components..." },
    { icon: <Database className="h-5 w-5" />, label: "Finalizing Founder's Verdict..." },
  ]

  React.useEffect(() => {
    // Basic session caching
    const saved = localStorage.getItem('last_blueprint')
    const savedIdea = localStorage.getItem('last_idea')
    if (saved && savedIdea) {
      setBlueprint(JSON.parse(saved))
      setLastIdea(savedIdea)
    }
  }, [])

  const handleGenerate = async (idea: string) => {
    setIsGenerating(true)
    setLoadingStep(0)
    setLastIdea(idea)

    // Interval to cycle through loading steps
    const stepInterval = setInterval(() => {
      setLoadingStep(prev => (prev + 1) % loadingSteps.length)
    }, 3500)

    try {
      const result = await generateBlueprint({ businessIdea: idea })
      setBlueprint(result)
      // Save to cache
      localStorage.setItem('last_blueprint', JSON.stringify(result))
      localStorage.setItem('last_idea', idea)
    } catch (error) {
      console.error("Generation failed:", error)
    } finally {
      clearInterval(stepInterval)
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-accent/30">
      <BlueprintHeader />

      <main className="flex-grow container mx-auto px-4 py-12 md:py-20 flex flex-col items-center">
        {!blueprint && !isGenerating ? (
          <div className="w-full flex flex-col items-center gap-12 text-center">
            <div className="space-y-6 max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <h1 className="text-5xl md:text-7xl font-black font-headline tracking-tighter text-primary leading-tight">
                Forge Your <span className="text-accent underline decoration-accent/30 decoration-8 underline-offset-8">Startup</span> Future.
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Submit your business idea and let IdeaForge’s synchronized team of seven AI agents build your comprehensive, investor-ready blueprint in seconds.
              </p>
            </div>
            
            <IdeaForm onGenerate={handleGenerate} isLoading={isGenerating} />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl pt-12 text-muted-foreground">
              {[
                { icon: <Zap className="h-6 w-6" />, label: "Rapid Ideation" },
                { icon: <ShieldCheck className="h-6 w-6" />, label: "Risk Analysis" },
                { icon: <LayoutGrid className="h-6 w-6" />, label: "Tech Architect" },
                { icon: <Users className="h-6 w-6" />, label: "Expert Logic" },
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                  <div className="p-3 rounded-xl bg-white shadow-sm border">{feature.icon}</div>
                  <span className="text-sm font-semibold uppercase tracking-wider">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : isGenerating ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-8 animate-in fade-in duration-500">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
              <div className="relative h-24 w-24 rounded-3xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/40">
                <Loader2 className="h-12 w-12 text-white animate-spin" />
              </div>
            </div>
            <div className="text-center space-y-3">
              <h2 className="text-2xl font-bold font-headline text-primary">Forging Your Blueprint...</h2>
              <div className="flex items-center gap-3 justify-center px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-medium animate-bounce shadow-sm border">
                {loadingSteps[loadingStep].icon}
                <span>{loadingSteps[loadingStep].label}</span>
              </div>
              <p className="text-sm text-muted-foreground italic">Our agents are debating your GTM strategy right now.</p>
            </div>
          </div>
        ) : (
          <div className="w-full space-y-12">
            <div className="flex items-center gap-4 bg-white/50 backdrop-blur border p-4 rounded-2xl shadow-sm">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <BrainCircuit className="h-6 w-6" />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-primary">Need another version?</h3>
                <p className="text-xs text-muted-foreground">Adjust your prompt to get a different strategy from the agents.</p>
              </div>
              <div className="w-full max-w-md">
                <IdeaForm onGenerate={handleGenerate} isLoading={isGenerating} />
              </div>
            </div>
            
            <BlueprintViewer blueprint={blueprint!} originalIdea={lastIdea} />
          </div>
        )}
      </main>

      <footer className="w-full border-t py-12 mt-20 bg-white/30">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-primary/20" />
            <span className="font-bold text-primary opacity-50">IdeaForge © 2025</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}