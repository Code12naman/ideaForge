'use server';
/**
 * @fileOverview A Genkit flow for generating a comprehensive startup blueprint.
 * Optimized for first-time founders with Class 5 level English and strict formatting.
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
Task: Turn this idea: "{{{businessIdea}}}" into a 7-module startup plan.

### STRICT FORMATTING RULES (MANDATORY):
1. **Language**: Use very simple, basic English (Class 5 level). No big words.
2. **No Paragraphs**: Never write long blocks of text. Use ONLY bullet points.
3. **Structure**: Every point MUST start with a **BOLD HEADING** followed by a colon.
4. **Clutter-Free**: Every single point must be under 15 words.
5. **Spacing**: You MUST use a Double Line Break (Press Enter twice) after every single point.
6. **Bullets**: Use the * symbol for every point.

### MODULE REQUIREMENTS:

#### 1. 💡 The Idea (Product) [Key: "idea"]
* **What is it**: Explain the product in 2 simple lines.
* **The Benefit**: One simple reason why people will love it.
* **The Pitch**: A 3-sentence simple talk for a friend.

#### 2. 👥 The Crowd (Market) [Key: "crowd"]
* **Who needs it**: Describe the main group of people.
* **Size**: Tell me if it is thousands or millions.
* **Competitors**: Name 2 big rivals and why we win.

#### 3. 🗺️ The Plan (Strategy) [Key: "plan"]
* **Day 1 to 15**: One simple task to start now.
* **Month 1**: The main thing to build first.
* **Year 1 Goal**: The #1 target to stay in business.

#### 4. ⚠️ The Warning (Risk) [Key: "warning"]
* **Big Risk**: The #1 reason this might fail.
* **The Fix**: How to stop that risk early.
* **Difficulty**: Rate it 1 to 10 with a reason.

#### 5. 💰 Profit (Financials) [Key: "profit"]
* **Revenue 1**: The first way to make money.
* **Revenue 2**: The second way to make money.
* **Costs**: The 3 biggest things to pay for.
* **Price**: Suggest a Low and High price.

#### 6. 🚀 Growth (GTM) [Key: "growth"]
* **First Users**: How to get 100 users for free.
* **Best App**: The #1 social media app to use.
* **Viral Trick**: One way users will tell friends.

#### 7. 🏆 Decision (Verdict) [Key: "decision"]
* **Final Answer**: A clear 'Yes' or 'No'.
* **Advice**: One last simple tip for the founder.

Each key in the JSON should contain ONLY the formatted markdown bullet points for that module. Ensure every point is under 15 words and followed by a double line break.`,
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
