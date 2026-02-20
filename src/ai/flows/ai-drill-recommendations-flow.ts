'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized cricket drill recommendations.
 * It takes player performance feedback as input and provides structured drill suggestions to target weaknesses.
 *
 * - aiDrillRecommendations - A function that handles the generation of drill recommendations.
 * - AIDrillRecommendationsInput - The input type for the aiDrillRecommendations function.
 * - AIDrillRecommendationsOutput - The return type for the aiDrillRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDrillRecommendationsInputSchema = z.object({
  performanceFeedback: z
    .string()
    .describe(
      "A detailed summary of the player's performance analysis, including scores, specific feedback, and identified weaknesses. Example: 'Batting stance score: 75/100. Shot timing feedback: Consistently late on fast deliveries, often playing too far in front. Fitness alerts: Low stamina during long spells, poor agility in fielding drills. Overall, needs to improve reaction time and endurance.'"
    ),
});
export type AIDrillRecommendationsInput = z.infer<
  typeof AIDrillRecommendationsInputSchema
>;

const AIDrillRecommendationsOutputSchema = z.object({
  drills: z.array(
    z.object({
      name: z.string().describe('The name of the drill.'),
      description:
        z.string().describe('A detailed description of how to perform the drill.'),
      targetArea: z
        .string()
        .describe(
          'The primary area of improvement this drill targets (e.g., "Batting Timing", "Bowling Endurance", "Fielding Agility").'
        ),
      durationMinutes:
        z.number().describe('The estimated duration for performing this drill in minutes.'),
      repsSets: z
        .string()
        .describe('Suggested repetitions and sets for the drill (e.g., "3 sets of 15 repetitions").'),
      notes: z
        .string()
        .describe('Any additional tips or instructions for the drill.')
        .optional(),
    })
  ),
});
export type AIDrillRecommendationsOutput = z.infer<
  typeof AIDrillRecommendationsOutputSchema
>;

export async function aiDrillRecommendations(
  input: AIDrillRecommendationsInput
): Promise<AIDrillRecommendationsOutput> {
  return aiDrillRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDrillRecommendationsPrompt',
  input: {schema: AIDrillRecommendationsInputSchema},
  output: {schema: AIDrillRecommendationsOutputSchema},
  prompt: `You are an expert cricket coach and sports scientist. Your task is to provide personalized and actionable drill recommendations to a professional cricket player based on their performance feedback. The drills should specifically target identified weaknesses and help improve their game.

Analyze the following performance feedback:
{{{performanceFeedback}}}

Based on this analysis, generate a list of 3-5 specific, practical, and effective drills. For each drill, provide a name, a detailed description, the primary target area it addresses, an estimated duration, suggested repetitions/sets, and any additional notes or tips.

Ensure the recommendations are professional, encouraging, and directly address the player's areas for improvement.`,
});

const aiDrillRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiDrillRecommendationsFlow',
    inputSchema: AIDrillRecommendationsInputSchema,
    outputSchema: AIDrillRecommendationsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
