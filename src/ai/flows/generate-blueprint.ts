'use server';
/**
 * @fileOverview A Genkit flow for generating a comprehensive startup blueprint from a 1-2 line business idea.
 * Updated with a strict "Structured & Easy" Master Prompt for deep, detailed module output.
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
  idea: z.string().min(10).describe("Detailed markdown for 'Module 1: The Idea'"),
  crowd: z.string().min(10).describe("Detailed markdown for 'Module 2: The Crowd'"),
  plan: z.string().min(10).describe("Detailed markdown for 'Module 3: The Plan'"),
  warning: z.string().min(10).describe("Detailed markdown for 'Module 4: The Warning'"),
  profit: z.string().min(10).describe("Detailed markdown for 'Module 5: Profit'"),
  growth: z.string().min(10).describe("Detailed markdown for 'Module 6: Growth'"),
  decision: z.string().min(10).describe("Detailed markdown for 'Module 7: Decision'"),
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
  prompt: `You are IdeaForge, an expert Startup Architect.
Your task is to turn the business idea: "{{{businessIdea}}}" into a comprehensive, detailed 7-module startup plan for a first-time founder.

### STICK TO THESE RULES:
1. **Simple English**: Use very basic, clear, and direct English. No corporate jargon. No hard words.
2. **Detailed Content**: For each module, provide at least 4-6 detailed bullet points. Do NOT just list headers. Each point must explain "How" or "Why".
3. **Format**: Use Bold Headings and Bullet Points.
4. **Spacing**: Use double line breaks between sections.
5. **JSON Structure**: You MUST provide your response as a JSON object with exactly these 7 keys: "idea", "crowd", "plan", "warning", "profit", "growth", and "decision".

### MODULE CONTENT REQUIREMENTS:

#### 1. 💡 The Idea (Product) [Key: "idea"]
- **What is it?**: 2 simple lines explaining the product clearly.
- **The Benefit**: 3 detailed reasons why people will love and use this.
- **The Pitch**: A 3-sentence simple talk for investors that is persuasive.

#### 2. 👥 The Crowd (Market) [Key: "crowd"]
- **Market Size**: Simple explanation of how many people need this and why the market is growing.
- **Competitors**: List 2 specific types of companies doing this and exactly why our approach is better.
- **The Moat**: One simple, strong reason why others cannot copy us easily.

#### 3. 🗺️ The Plan (Strategy) [Key: "plan"]
- **Step 1**: Exactly what to do in the first 15 days (specific actions).
- **Step 2**: Exactly what to do in the first month (building phase).
- **Main Focus**: The #1 most important goal for the first year to stay alive.

#### 4. ⚠️ The Warning (Risk) [Key: "warning"]
- **Big Risk**: The #1 main reason this could fail. Be honest and clear.
- **The Solution**: How we will fix or avoid this risk before it happens.
- **Difficulty**: Rate it 1-10 and explain why it is easy or hard for a beginner.

#### 5. 💰 Profit (Financials) [Key: "profit"]
- **Making Money**: 2 or 3 simple ways to earn revenue (subscriptions, fees, etc).
- **Top Costs**: The 3 biggest things we must pay for (Cloud, Marketing, etc).
- **Price Tag**: Suggest a 'Basic' and 'Pro' price that makes sense for this idea.

#### 6. 🚀 Growth (GTM) [Key: "growth"]
- **Finding Users**: A clear plan to get the first 100 users for $0.
- **Best Apps**: Which 2 social media apps to use and exactly what to post there.
- **Growth Trick**: One simple way to make users want to tell their friends (viral loop).

#### 7. 🏆 Decision (Verdict) [Key: "decision"]
- **Final Answer**: A clear 'Yes' or 'No' on whether to start this business.
- **Friendly Advice**: One last simple, encouraging tip for the founder.

Each key in the JSON should contain ONLY the Markdown content for that specific module. Ensure every section is filled with high-quality, actionable advice.`,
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
