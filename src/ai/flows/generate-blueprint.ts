'use server';
/**
 * @fileOverview A Genkit flow for generating a comprehensive startup blueprint from a 1-2 line business idea.
 * Updated to use the "Structured & Easy" Master Prompt for first-time founders.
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
  idea: z.string().describe("Markdown for 'Module 1: The Idea'"),
  crowd: z.string().describe("Markdown for 'Module 2: The Crowd'"),
  plan: z.string().describe("Markdown for 'Module 3: The Plan'"),
  warning: z.string().describe("Markdown for 'Module 4: The Warning'"),
  profit: z.string().describe("Markdown for 'Module 5: Profit'"),
  growth: z.string().describe("Markdown for 'Module 6: Growth'"),
  decision: z.string().describe("Markdown for 'Module 7: Decision'"),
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
  prompt: `Role: You are IdeaForge, an expert Startup Architect.
Task: Turn this idea: "{{{businessIdea}}}" into a 7-module startup plan.

STRICT RULES FOR OUTPUT:
- Language: Use very simple, basic, and easy English. No hard words. Avoid corporate jargon.
- Structure: Use Bold Headings for every point.
- Format: Use Bullet Points for details. Do NOT write in long paragraphs.
- Spacing: Put a double line break between each section to make it clean.

Generate the report sections as follows:

1. 💡 The Idea (Product)
- What is it?: Explain the product in 2 simple lines.
- The Benefit: Why will people love this?
- The Pitch: A 3-sentence simple talk for investors.

2. 👥 The Crowd (Market)
- Market Size: How many people need this? (Simple explanation).
- Competitors: List 2 companies doing this and why we are better.
- The Moat: One simple reason why others cannot copy us easily.

3. 🗺️ The Plan (Strategy)
- Step 1: What to do in the first 15 days?
- Step 2: What to do in the first month?
- Main Focus: The #1 goal for the first year.

4. ⚠️ The Warning (Risk)
- Big Risk: The main reason this could fail.
- The Solution: How we will fix or avoid this risk.
- Difficulty: Rate it 1-10 (Simple explanation).

5. 💰 Profit (Financials)
- Making Money: 2 simple ways to earn revenue.
- Top Costs: What are the 3 biggest things we must pay for?
- Price Tag: A 'Basic' and 'Pro' price that is easy to understand.
- Profit Time: How many months until making real money?

6. 🚀 Growth (GTM)
- Finding Users: How to get the first 100 users for free?
- Best Apps: Which 2 social media apps to use and why?
- Growth Trick: One simple way to get more users through word-of-mouth.

7. 🏆 Decision (Verdict)
- Final Answer: A clear 'Yes' or 'No'.
- Friendly Advice: One last simple tip for the founder.

Please output the JSON object with the keys: idea, crowd, plan, warning, profit, growth, and decision. Each value should be the Markdown content for that module.`,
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
