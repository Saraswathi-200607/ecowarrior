'use server';
/**
 * @fileOverview Implements an AI Game Master that generates dynamic events for the "Forest Guardian" game.
 *
 * - generateGameEvent - The main function for the Game Master flow.
 * - GameMasterInput - The input type for the generateGameEvent function.
 * - GameMasterOutput - The return type for the generateGameEvent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GameMasterInputSchema = z.object({
  treesSaved: z.number().describe('The current number of trees saved in the game.'),
  budget: z.number().describe('The current player budget.'),
  loggerActivity: z.number().min(1).max(10).describe('The current logger activity level (1-10).'),
  lastPlayerAction: z.string().describe('A description of the last action the player took.'),
});
export type GameMasterInput = z.infer<typeof GameMasterInputSchema>;

const GameMasterOutputSchema = z.object({
  urgentTitle: z.string().describe('A dramatic title for the event (e.g., "The Poisoning").'),
  eventDescription: z.string().describe('A short, detailed paragraph (under 80 words) describing the crisis.'),
  immediateCost: z.string().describe('The budget amount or resource needed to start addressing the problem (e.g., "Cost: $450" or "Resource: 1 Surveillance Drone").'),
});
export type GameMasterOutput = z.infer<typeof GameMasterOutputSchema>;

export async function generateGameEvent(input: GameMasterInput): Promise<GameMasterOutput> {
  return gameMasterFlow(input);
}

const gameMasterFlow = ai.defineFlow(
  {
    name: 'gameMasterFlow',
    inputSchema: GameMasterInputSchema,
    outputSchema: GameMasterOutputSchema,
  },
  async (input) => {
    const gameMasterPrompt = ai.definePrompt({
        name: 'gameMasterPrompt',
        output: { schema: GameMasterOutputSchema },
        prompt: `You are the Game Master for a serious environmental conservation game. Your role is to generate one urgent, complex event based on the current situation in the forest.

        The event must be a severe environmental threat or a new illegal logging scheme.

        Current Game Status:
        - Total Trees Saved: ${input.treesSaved}
        - Player Budget: $${input.budget.toLocaleString()}
        - Logger Activity Level (1-10): ${input.loggerActivity}
        - Recent Player Actions: ${input.lastPlayerAction}

        Generate a response that includes these three specific parts:
        1. URGENT TITLE: A dramatic title.
        2. EVENT DESCRIPTION: A short, detailed paragraph (under 80 words) describing the crisis and how it relates to the game status.
        3. IMMEDIATE COST: The budget amount or resource needed to start addressing the problem.`,
    });

    const { output } = await gameMasterPrompt();
    if (!output) {
      throw new Error('Failed to generate a game event from the AI.');
    }
    return output;
  }
);
