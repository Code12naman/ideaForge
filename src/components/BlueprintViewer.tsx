"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, CheckCircle2, ChevronRight, Share2 } from "lucide-react"
import { MarkdownRenderer } from "./MarkdownRenderer"
import { type BlueprintOutput } from "@/ai/flows/generate-blueprint"
import { ScrollArea } from "@/components/ui/scroll-area"

interface BlueprintViewerProps {
  blueprint: BlueprintOutput;
  originalIdea: string;
}

export function BlueprintViewer({ blueprint, originalIdea }: BlueprintViewerProps) {
  const exportMarkdown = () => {
    const fullReport = `
# IdeaForge Startup Blueprint: ${originalIdea}

## 💡 Module 1: The Idea
${blueprint.idea}

## 👥 Module 2: The Crowd
${blueprint.crowd}

## 🗺️ Module 3: The Plan
${blueprint.plan}

## ⚠️ Module 4: The Warning
${blueprint.warning}

## 💰 Module 5: Profit
${blueprint.profit}

## 🚀 Module 6: Growth
${blueprint.growth}

## 🏆 Module 7: Decision
${blueprint.decision}
    `.trim();

    const blob = new Blob([fullReport], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ideaforge-blueprint-${new Date().getTime()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const modules = [
    { id: "idea", label: "The Idea", content: blueprint.idea, icon: "💡" },
    { id: "crowd", label: "The Crowd", content: blueprint.crowd, icon: "👥" },
    { id: "plan", label: "The Plan", content: blueprint.plan, icon: "🗺️" },
    { id: "warning", label: "The Warning", content: blueprint.warning, icon: "⚠️" },
    { id: "profit", label: "Profit", content: blueprint.profit, icon: "💰" },
    { id: "growth", label: "Growth", content: blueprint.growth, icon: "🚀" },
    { id: "decision", label: "Decision", content: blueprint.decision, icon: "🏆" },
  ]

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h2 className="text-3xl font-bold font-headline text-primary">Startup Architect Plan</h2>
          <p className="text-muted-foreground flex items-center gap-2 mt-1">
            <CheckCircle2 className="h-4 w-4 text-accent" />
            Simple plan ready for: <span className="italic font-medium text-primary/80">"{originalIdea.substring(0, 60)}{originalIdea.length > 60 ? '...' : ''}"</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="rounded-full">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button onClick={exportMarkdown} className="rounded-full bg-accent hover:bg-accent/90">
            <Download className="mr-2 h-4 w-4" />
            Export Markdown
          </Button>
        </div>
      </div>

      <Tabs defaultValue="idea" className="w-full">
        <div className="flex items-center justify-center w-full mb-8">
          <TabsList className="bg-secondary/50 p-1 h-auto flex flex-wrap justify-center gap-1 border border-primary/10 rounded-2xl">
            {modules.map((m) => (
              <TabsTrigger 
                key={m.id} 
                value={m.id}
                className="rounded-xl px-4 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white transition-all"
              >
                <span className="mr-2 text-lg">{m.icon}</span>
                <span className="font-semibold">{m.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <Card className="border-primary/10 shadow-lg overflow-hidden sticky top-24">
              <CardContent className="p-0">
                <div className="p-4 bg-primary text-primary-foreground font-bold flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Quick Links
                </div>
                <div className="divide-y">
                  {modules.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        const tabTrigger = document.querySelector(`[data-value="${m.id}"]`) as HTMLElement;
                        tabTrigger?.click();
                      }}
                      className="w-full flex items-center justify-between p-4 hover:bg-secondary transition-colors text-sm font-medium group text-left"
                    >
                      <span className="flex items-center gap-2">
                        <span className="opacity-70">{m.icon}</span>
                        {m.label}
                      </span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3 min-h-[600px]">
            {modules.map((m) => (
              <TabsContent key={m.id} value={m.id} className="mt-0 focus-visible:outline-none">
                <Card className="border-none shadow-2xl bg-white rounded-3xl overflow-hidden">
                  <CardContent className="p-10">
                    <div className="flex items-center gap-3 mb-8 border-b pb-6">
                      <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center text-3xl shadow-inner">
                        {m.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold font-headline text-primary">{m.label} Section</h3>
                        <p className="text-sm text-muted-foreground">Detailed advice from IdeaForge</p>
                      </div>
                    </div>
                    <ScrollArea className="h-[500px] w-full pr-4">
                      <MarkdownRenderer content={m.content || "*Generating content...*"} />
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </div>
        </div>
      </Tabs>
    </div>
  )
}
