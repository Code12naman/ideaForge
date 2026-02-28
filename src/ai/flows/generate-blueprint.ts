'use server';
/**
 * @fileOverview A Genkit flow for generating a comprehensive startup blueprint from a 1-2 line business idea.
 *
 * - generateBlueprint - A function that generates the startup blueprint.
 * - IdeaSubmissionInput - The input type for the generateBlueprint function.
 * - BlueprintOutput - The return type for the generateBlueprint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const IdeaSubmissionInputSchema = z.object({
  businessIdea: z
    .string()
    .describe('A 1-2 line business idea to generate a comprehensive startup blueprint for.'),
});
export type IdeaSubmissionInput = z.infer<typeof IdeaSubmissionInputSchema>;

// Output Schema
const BlueprintOutputSchema = z.object({
  productAnalysis: z.string().describe("Markdown content for the 'Module 1: Product Analysis' section."),
  marketAndCompetition: z.string().describe("Markdown content for the 'Module 2: Market & Competition' section."),
  businessStrategy: z.string().describe("Markdown content for the 'Module 3: Business Strategy' section."),
  riskAndFeasibility: z.string().describe("Markdown content for the 'Module 4: Risk & Feasibility' section."),
  technicalArchitecture: z.string().describe("Markdown content for the 'Module 5: Technical Architecture' section."),
  frontendBlueprint: z.string().describe("Markdown content for the 'Module 6: Frontend Blueprint' section."),
  backendAndLogic: z.string().describe("Markdown content for the 'Module 7: Backend & Logic' section."),
  foundersVerdict: z.string().describe("Markdown content for the 'Founder's Verdict' section."),
});
export type BlueprintOutput = z.infer<typeof BlueprintOutputSchema>;

// Wrapper function
export async function generateBlueprint(
  input: IdeaSubmissionInput
): Promise<BlueprintOutput> {
  return generateBlueprintFlow(input);
}

// Prompt definition
const blueprintPrompt = ai.definePrompt({
  name: 'blueprintGeneratorPrompt',
  input: {schema: IdeaSubmissionInputSchema},
  output: {schema: BlueprintOutputSchema},
  prompt: `Role: You are IdeaForge, an elite, agentic AI startup consultant and technical architect. Your mission is to take a raw 1-2 line business idea and expand it into a comprehensive, investor-ready 360-degree blueprint. You must act as a synchronized team of seven specialized agents: Product Manager, Market Analyst, Business Strategist, Risk Expert, System Architect, Frontend Lead, and Backend Lead.\n\nThe Input: {{{businessIdea}}}\n\nInstructions:\nProcess the input through the following seven modules and provide a highly structured, professional report using Markdown. Be specific, avoid generic "fluff," and provide actionable data.\n\nOutput Style Requirements:\n- Use Professional English.\n- Use Bold Headers and Horizontal Rules (--- or ***) for readability.\n- Use Tables for competitive analysis and tech stack comparisons.\n- End with a "Founder's Verdict"—a final piece of high-level advice.\n\nGenerate the blueprint as a JSON object with the following keys: 'productAnalysis', 'marketAndCompetition', 'businessStrategy', 'riskAndFeasibility', 'technicalArchitecture', 'frontendBlueprint', 'backendAndLogic', and 'foundersVerdict'. Each value should be a string containing the Markdown content for that section.\n\n---\n### Module 1: Product Analysis (The Idea Analyzer)\n---\nProblem-Solution Fit: Identify the exact pain point and how this idea solves it.\nUVP: Define the Unique Value Proposition. Why will users choose this over existing habits?\nElevator Pitch: Write a compelling 30-second pitch for a VC.\nThe Hook: What is the "sticky" feature that keeps users coming back?\n\n---\n### Module 2: Market & Competition (The Market Analyst)\n---\nMarket Sizing: Estimate the TAM (Total), SAM (Serviceable), and SOM (Obtainable) markets.\nCompetitor Map: List 3 direct and 2 indirect competitors and their primary weaknesses, presented in a Markdown table.\nMoat Strategy: How will this startup build a "moat" (Defensibility) against clones?\n\n---\n### Module 3: Business Strategy (The Money Agent)\n---\nRevenue Models: Propose 3 distinct monetization paths (e.g., SaaS, Commission, Freemium).\nGTM (Go-to-Market): Outline a strategy to acquire the first 1,000 users with zero or low ad spend.\nGrowth Metrics: Define the 3 North Star metrics the founders should track.\n\n---\n### Module 4: Risk & Feasibility (The Red Team)\n---\nFailure Analysis: Identify the top 3 reasons why this specific business might fail within 12 months.\nMitigation: Provide a specific "Plan B" or pivot strategy for each risk.\nFeasibility Score: Rate the execution difficulty from 1-10.\n\n---\n### Module 5: Technical Architecture (The CTO)\n---\nHigh-Level Stack: Recommend the most scalable tech stack (Frontend, Backend, DB, Cache), presented in a Markdown table.\nCore API Logic: List the essential internal and external APIs required.\nThe MVP Roadmap: Define a 6-week development sprint to reach a functional prototype.\n\n---\n### Module 6: Frontend Blueprint (The React Specialist)\n---\nUI/UX Concept: Describe the design language (e.g., Clean SaaS, Dark Futuristic, etc.).\nComponent Hierarchy: List the primary React components and their state management logic.\nUser Flow: Outline the step-by-step journey from landing page to core feature usage.\n\n---\n### Module 7: Backend & Logic (The Node.js Specialist)\n---\nServer Architecture: Design the Express/Node.js structure and middleware requirements.\nAgentic Orchestration: Describe how the backend will chain multiple LLM calls to generate these reports.\nData Handling: Suggest a robust in-memory or JSON-based temporary caching strategy for handling user sessions, since no permanent database (Firestore) is used currently.\n\n---\n### Founder's Verdict\n---\nProvide a final piece of high-level advice for the founders.\n`,
});

// Flow definition
const generateBlueprintFlow = ai.defineFlow(
  {
    name: 'generateBlueprintFlow',
    inputSchema: IdeaSubmissionInputSchema,
    outputSchema: BlueprintOutputSchema,
  },
  async (input) => {
    const {output} = await blueprintPrompt(input);
    if (!output) {
      throw new Error('Failed to generate blueprint output.');
    }
    return output;
  }
);
