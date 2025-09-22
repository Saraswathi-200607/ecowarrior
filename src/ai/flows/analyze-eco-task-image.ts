'use server';

/**
 * @fileOverview Analyzes an image of an eco-task and provides feedback and explanation.
 *
 * - analyzeEcoTaskImage - A function that handles the image analysis and feedback process.
 * - AnalyzeEcoTaskImageInput - The input type for the analyzeEcoTaskImage function.
 * - AnalyzeEcoTaskImageOutput - The return type for the analyzeEcoTaskImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeEcoTaskImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of an eco-task, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // cspell:disable-line
    ),
  taskDescription: z.string().describe('The description of the eco-task performed.'),
});
export type AnalyzeEcoTaskImageInput = z.infer<typeof AnalyzeEcoTaskImageInputSchema>;

const AnalyzeEcoTaskImageOutputSchema = z.object({
  feedback: z.string().describe('Feedback on the eco-task, including its environmental impact.'),
  explanation: z.string().describe('A detailed explanation of the environmental concepts related to the task.'),
  animatedUrl: z.string().describe('URL of an animation explaining the task and its impact.'),
});
export type AnalyzeEcoTaskImageOutput = z.infer<typeof AnalyzeEcoTaskImageOutputSchema>;

export async function analyzeEcoTaskImage(input: AnalyzeEcoTaskImageInput): Promise<AnalyzeEcoTaskImageOutput> {
  return analyzeEcoTaskImageFlow(input);
}

const analyzeEcoTaskImagePrompt = ai.definePrompt({
  name: 'analyzeEcoTaskImagePrompt',
  input: {schema: AnalyzeEcoTaskImageInputSchema},
  output: {schema: AnalyzeEcoTaskImageOutputSchema},
  prompt: `You are an AI assistant that analyzes images and descriptions of eco-tasks performed by students and provides feedback, explanations, and suggests an animation to watch.

  Based on the image and description, provide encouraging and helpful feedback on the task, explaining its environmental impact.
  Also provide a detailed explanation of the environmental concepts related to the task.
  Suggest a relevant animated video to watch that further explains the concepts and impact.

  Description: {{{taskDescription}}}
  Photo: {{media url=photoDataUri}}
  `,
});

const analyzeEcoTaskImageFlow = ai.defineFlow(
  {
    name: 'analyzeEcoTaskImageFlow',
    inputSchema: AnalyzeEcoTaskImageInputSchema,
    outputSchema: AnalyzeEcoTaskImageOutputSchema,
  },
  async input => {
    const {output} = await analyzeEcoTaskImagePrompt(input);
    return output!;
  }
);
