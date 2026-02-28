"use client"

import * as React from "react"
import { Sparkles, ArrowRight, RefreshCw, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { refineIdeaPrompt, type RefineIdeaPromptOutput } from "@/ai/flows/refine-idea-prompt"

interface IdeaFormProps {
  onGenerate: (idea: string) => void;
  isLoading: boolean;
}

export function IdeaForm({ onGenerate, isLoading }: IdeaFormProps) {
  const [idea, setIdea] = React.useState("")
  const [refinement, setRefinement] = React.useState<RefineIdeaPromptOutput | null>(null)
  const [isRefining, setIsRefining] = React.useState(false)

  const handleRefine = async () => {
    if (!idea.trim() || isRefining) return
    setIsRefining(true)
    try {
      const result = await refineIdeaPrompt({ ideaPrompt: idea })
      setRefinement(result)
    } catch (error) {
      console.error("Refinement error:", error)
    } finally {
      setIsRefining(false)
    }
  }

  const useRefined = () => {
    if (refinement) {
      setIdea(refinement.refinedIdeaPrompt)
      setRefinement(null)
    }
  }

  return (
    <div className="space-y-6 w-full max-w-4xl mx-auto">
      <div className="relative group">
        <Textarea
          placeholder="Describe your 1-2 line business idea here... (e.g., 'A subscription-based healthy meal kit for busy developers')"
          className="min-h-[150px] p-6 text-lg rounded-2xl border-2 border-primary/10 shadow-xl focus-visible:ring-accent transition-all duration-300 bg-white"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />
        <div className="absolute bottom-4 right-4 flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleRefine}
            disabled={!idea.trim() || isRefining || isLoading}
            className="rounded-full bg-white/50 backdrop-blur"
          >
            {isRefining ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4 text-accent" />}
            Refine Idea
          </Button>
          <Button 
            size="sm" 
            onClick={() => onGenerate(idea)}
            disabled={!idea.trim() || isLoading}
            className="rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 px-6"
          >
            {isLoading ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <ArrowRight className="mr-2 h-4 w-4" />}
            Forge Blueprint
          </Button>
        </div>
      </div>

      {refinement && (
        <Card className="border-accent/20 bg-accent/5 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-bold flex items-center gap-2 text-accent">
                <Lightbulb className="h-5 w-5" />
                Prompt Analysis
              </CardTitle>
              <Badge variant="outline" className="bg-white/80 border-accent/30 text-accent">
                Clarity Score: {refinement.score}/10
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Expert Feedback:</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {refinement.feedback.map((point, i) => (
                  <li key={i} className="text-sm flex items-start gap-2 text-primary/80">
                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-accent/10 space-y-2">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Recommended Refinement:</p>
              <div className="p-4 rounded-lg bg-white/80 border italic text-primary/90 text-sm">
                "{refinement.refinedIdeaPrompt}"
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" onClick={() => setRefinement(null)}>Dismiss</Button>
                <Button size="sm" variant="secondary" onClick={useRefined} className="bg-accent text-white hover:bg-accent/90">
                  Use This Prompt
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}