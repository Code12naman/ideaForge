'use server';
/**
 * @fileOverview A Genkit flow for generating a structured startup blueprint.
 * Optimized for first-time founders with a specific, point-based template.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const IdeaSubmissionInputSchema = z.object({
  businessIdea: z
    .string()
    .describe('A 1-2 line business idea to generate a structured startup blueprint for.'),
});
export type IdeaSubmissionInput = z.infer<typeof IdeaSubmissionInputSchema>;

// Output Schema
const BlueprintOutputSchema = z.object({
  idea: z.string().describe("Module 1: The Idea (Product)"),
  crowd: z.string().describe("Module 2: The Crowd (Market)"),
  plan: z.string().describe("Module 3: The Plan (Strategy)"),
  warning: z.string().describe("Module 4: The Warning (Risk)"),
  profit: z.string().describe("Module 5: Profit (Financials)"),
  growth: z.string().describe("Module 6: Growth (GTM)"),
  decision: z.string().describe("Module 7: Verdict (Decision)"),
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
  prompt: `You are IdeaForge, a professional Startup Architect. 
Task: Turn this idea: "{{{businessIdea}}}" into a 7-module startup plan.

STRICT FORMATTING RULES:
1. **Language**: Use very simple, basic English. No difficult words.
2. **Bold Headings**: Every point must start with a Bold Label followed by a colon (e.g., **Label Name:**).
3. **Structure**: Follow the exact template provided below for each module.

### MODULE TEMPLATES:

#### 1. 💡 The Idea (Product) [Key: "idea"]
**Simple Summary:** [Explain the idea in 2 short lines]
**The Main Benefit:** [Why will people use this?]
**The Pitch:** [3 short sentences for an investor]

#### 2. 👥 The Crowd (Market) [Key: "crowd"]
**How Many People?:** [Simple guess of how big the market is]
**The Rivals:** [List 2-3 competitors and why we are better]
**Our Edge:** [Why can't others copy us easily?]

#### 3. 🗺️ The Plan (Strategy) [Key: "plan"]
**First 15 Days:** [The first 3 things to do]
**First Month:** [The next big step]
**The Big Goal:** [Where to be in 1 year?]

#### 4. ⚠️ The Warning (Risk) [Key: "warning"]
**Main Risk:** [What is the #1 thing that can fail?]
**The Fix:** [How we will solve this problem]
**Difficulty:** [Rate 1-10 with a short reason]

#### 5. 💰 Profit (Financials) [Key: "profit"]
**Ways to Earn:** [List 2 ways this business makes money]
**Main Costs:** [What are the 2-3 biggest things we must pay for?]
**Simple Price:** [Give one 'Basic' and one 'Pro' price]

#### 6. 🚀 Growth (GTM) [Key: "growth"]
**First 100 Users:** [One simple way to get people to try it]
**Social Media:** [Which 2 apps to use and why]
**The Secret Hack:** [One trick to make the product grow faster]

#### 7. 🏆 Verdict (Decision) [Key: "decision"]
**Final Answer:** [Say 'YES' or 'NO']
**Final Tip:** [One last simple advice for the founder]

Each key in the JSON should contain ONLY the formatted content for that specific module. Keep responses concise and focused.`,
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
