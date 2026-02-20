'use server';
/**
 * @fileOverview An AI agent for providing performance feedback on cricket videos.
 *
 * - aiPerformanceFeedback - A function that handles the AI performance feedback process.
 * - AiPerformanceFeedbackInput - The input type for the aiPerformanceFeedback function.
 * - AiPerformanceFeedbackOutput - The return type for the aiPerformanceFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Zod schema for the input of the AI performance feedback flow.
 */
const AiPerformanceFeedbackInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      "A video of a cricket player's match or practice, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z
    .string()
    .describe(
      "Additional context or specific aspects the user wants feedback on (e.g., 'focus on my batting stance during the drive shots')."
    ),
});
/**
 * TypeScript type for the input of the AI performance feedback flow.
 */
export type AiPerformanceFeedbackInput = z.infer<
  typeof AiPerformanceFeedbackInputSchema
>;

/**
 * Zod schema for the output of the AI performance feedback flow.
 */
const AiPerformanceFeedbackOutputSchema = z.object({
  battingStanceFeedback: z
    .string()
    .describe('Detailed feedback on the player\'s batting stance.'),
  shotTimingFeedback: z
    .string()
    .describe('Detailed feedback on the player\'s shot timing.'),
  fitnessAlerts: z
    .string()
    .describe(
      'Any relevant fitness alerts or recommendations based on the video analysis.'
    ),
});
/**
 * TypeScript type for the output of the AI performance feedback flow.
 */
export type AiPerformanceFeedbackOutput = z.infer<
  typeof AiPerformanceFeedbackOutputSchema
>;

/**
 * Defines a Genkit prompt for generating AI performance feedback.
 * This prompt instructs the LLM to act as a cricket coach and AI analyst,
 * analyzing a provided video and description to offer detailed feedback
 * on batting stance, shot timing, and relevant fitness alerts.
 */
const aiPerformanceFeedbackPrompt = ai.definePrompt({
  name: 'aiPerformanceFeedbackPrompt',
  input: {schema: AiPerformanceFeedbackInputSchema},
  output: {schema: AiPerformanceFeedbackOutputSchema},
  prompt: `You are an expert cricket coach and AI performance analyst. Your task is to analyze the provided video of a cricket player's performance and offer detailed, actionable feedback.

Based on the video and the user's description, provide feedback on the following aspects:

1.  **Batting Stance Feedback**: Analyze the player's batting stance. Comment on foot placement, body balance, head position, and overall readiness.
2.  **Shot Timing Feedback**: Evaluate the player's shot timing. Look for cues like contact point, bat swing path, and coordination.
3.  **Fitness Alerts**: Identify any visible issues that might relate to fitness, such as fatigue, lack of flexibility, or suboptimal movement patterns that could lead to injury or hinder performance. Provide recommendations if possible.

User Description: {{{description}}}
Video for Analysis: {{media url=videoDataUri}}

Ensure your response is structured in a clear, constructive, and actionable manner, suitable for a professional player seeking to improve. The output should be JSON, matching the specified schema.`,
});

/**
 * Defines the Genkit flow for generating AI performance feedback.
 * This flow uses the aiPerformanceFeedbackPrompt to process the input
 * video and description and returns the structured feedback.
 */
const aiPerformanceFeedbackFlow = ai.defineFlow(
  {
    name: 'aiPerformanceFeedbackFlow',
    inputSchema: AiPerformanceFeedbackInputSchema,
    outputSchema: AiPerformanceFeedbackOutputSchema,
  },
  async (input) => {
    const {output} = await aiPerformanceFeedbackPrompt(input);
    if (!output) {
      throw new Error('AI failed to generate feedback.');
    }
    return output;
  }
);

/**
 * Wrapper function to execute the AI performance feedback flow.
 * @param input - The input containing the video data URI and description.
 * @returns A promise that resolves to the AI-generated performance feedback.
 */
export async function aiPerformanceFeedback(
  input: AiPerformanceFeedbackInput
): Promise<AiPerformanceFeedbackOutput> {
  return aiPerformanceFeedbackFlow(input);
}
