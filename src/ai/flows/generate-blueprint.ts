'use server';
/**
 * @fileOverview A Genkit flow for generating a comprehensive startup blueprint.
 * Optimized for first-time founders with detailed paragraph-only output (at least 3 paragraphs per module).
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
2. **Format**: Use ONLY detailed paragraphs. Do NOT use bullet points, lists, or short sentences. 
3. **Quantity**: You MUST write at least 3 distinct paragraphs for every single module.
4. **Headings**: Use **BOLD HEADINGS** followed by a colon for main points within the paragraphs.
5. **Detail**: Aim for robust, informative sections. Each module should be around 250-300 words of solid advice.
6. **Spacing**: Use normal paragraph spacing. Ensure the content feels like a professional narrative report.

### MODULE REQUIREMENTS:

#### 1. 💡 The Idea (Product) [Key: "idea"]
Write 3 paragraphs explaining what the product is. Start with the core problem. Then describe the solution in detail. Finally, tell a story about how a customer uses it to make their life better.

#### 2. 👥 The Crowd (Market) [Key: "crowd"]
Write 3 paragraphs about the users. Describe who they are and why they are frustrated right now. Explain why existing big companies are too slow or too expensive for them. Describe the size of the opportunity in simple numbers.

#### 3. 🗺️ The Plan (Strategy) [Key: "plan"]
Write 3 paragraphs on the timeline. Detail the first 15 days of setup and research. Describe the next 30 days of building and testing. Finally, explain the long-term vision for the end of the first year.

#### 4. ⚠️ The Warning (Risk) [Key: "warning"]
Write 3 paragraphs about potential failure. Be honest about the biggest danger, like lack of users or tech issues. Explain exactly what the founder must do to prevent these mistakes. Give a simple difficulty score and explain why you gave it.

#### 5. 💰 Profit (Financials) [Key: "profit"]
Write 3 paragraphs on money. Explain the primary way you will charge customers. Describe the main costs you will face, like servers or marketing. Suggest a simple pricing strategy that feels fair to a normal user.

#### 6. 🚀 Growth (GTM) [Key: "growth"]
Write 3 paragraphs on finding customers. Explain how to find the first 10 fans without spending a single dollar. Describe which social media platforms fit this idea best. Explain how to make the product so good that users naturally tell their friends.

#### 7. 🏆 Decision (Verdict) [Key: "decision"]
Write 3 paragraphs of final advice. Give a clear "Yes" or "No" verdict based on the market. Provide deep encouragement and one specific secret tip for the founder to stay motivated when things get hard.

Each key in the JSON should contain ONLY the detailed paragraphs for that module. Ensure every module has at least 3 paragraphs.`,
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
