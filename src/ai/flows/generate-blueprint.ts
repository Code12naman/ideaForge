'use server';
/**
 * @fileOverview A Genkit flow for generating a comprehensive startup blueprint.
 * Optimized for first-time founders with detailed paragraph output and professional structure.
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
  idea: z.string().describe("Module 1: The Idea (Product)"),
  crowd: z.string().describe("Module 2: The Crowd (Market)"),
  plan: z.string().describe("Module 3: The Plan (Strategy)"),
  warning: z.string().describe("Module 4: The Warning (Risk)"),
  profit: z.string().describe("Module 5: Profit (Financials)"),
  growth: z.string().describe("Module 6: Growth (GTM)"),
  decision: z.string().describe("Module 7: Decision (Verdict)"),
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
  prompt: `You are IdeaForge, an elite Startup Consultant. 
Task: Turn this idea: "{{{businessIdea}}}" into a professional 7-module startup plan.

### RULES FOR CONTENT:
1. **Language**: Use very simple English (Class 5 level). No big words or business talk.
2. **Format**: Use detailed paragraphs. Do not use short lists or simple bullet points only. Explain the "why" and "how" deeply.
3. **Headings**: Use **BOLD HEADINGS** followed by a colon for main points within the paragraphs.
4. **Detail**: Aim for robust, informative sections. Each module should be around 150-250 words of solid advice.
5. **Spacing**: Use normal paragraph spacing. No extra double line breaks between lines.

### MODULE REQUIREMENTS:

#### 1. 💡 The Idea (Product) [Key: "idea"]
Explain what the product is exactly. Describe the main problem it solves and why it is special. Write a simple story about how someone uses it.

#### 2. 👥 The Crowd (Market) [Key: "crowd"]
Describe the people who will buy this. Tell me how many of them are out there. Name 2 big rivals and explain why our simple version is actually better for normal people.

#### 3. 🗺️ The Plan (Strategy) [Key: "plan"]
Give a step-by-step plan for the first year. Start with the first 15 days, then the first month. Explain what the "big win" looks like after one year.

#### 4. ⚠️ The Warning (Risk) [Key: "warning"]
Tell me the 2 biggest reasons this might fail. Don't be shy. Explain exactly how to stop these bad things from happening. Rate the difficulty from 1 to 10.

#### 5. 💰 Profit (Financials) [Key: "profit"]
Explain exactly how we make money. List 2 or 3 ways. Tell me the big things we need to pay for. Suggest a simple "Basic" price and a "Premium" price.

#### 6. 🚀 Growth (GTM) [Key: "growth"]
How do we find the first 100 users without spending money? Which social media apps are the best and why? Give a secret trick to make users tell their friends.

#### 7. 🏆 Decision (Verdict) [Key: "decision"]
Give a clear 'Yes' or 'No'. Provide one last piece of friendly, honest advice for the founder to keep them going.

Each key in the JSON should contain ONLY the detailed markdown paragraphs for that module. Ensure the English is simple but the advice is deep.`,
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
