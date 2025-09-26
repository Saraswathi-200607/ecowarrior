'use server';
/**
 * @fileOverview Generates a short video based on a text prompt using Google's Veo model.
 *
 * - generateVideo - The main function for the video generation flow.
 * - GenerateVideoInput - The input type for the generateVideo function.
 * - GenerateVideoOutput - The return type for the generateVideo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateVideoInputSchema = z.object({
  prompt: z.string().describe('The text prompt to generate the video from.'),
});
export type GenerateVideoInput = z.infer<typeof GenerateVideoInputSchema>;

const GenerateVideoOutputSchema = z.object({
  videoDataUri: z
    .string()
    .describe('The generated video as a data URI.')
    .nullable(),
});
export type GenerateVideoOutput = z.infer<typeof GenerateVideoOutputSchema>;

export async function generateVideo(input: GenerateVideoInput): Promise<GenerateVideoOutput> {
  return generateVideoFlow(input);
}

const generateVideoFlow = ai.defineFlow(
  {
    name: 'generateVideoFlow',
    inputSchema: GenerateVideoInputSchema,
    outputSchema: GenerateVideoOutputSchema,
    timeout: 120000, // 2 minutes
  },
  async ({ prompt }) => {
    try {
        let { operation } = await ai.generate({
          model: 'googleai/veo-2.0-generate-001',
          prompt: prompt,
          config: {
            durationSeconds: 5,
            aspectRatio: '16:9',
          },
        });

        if (!operation) {
          throw new Error('Expected the model to return an operation');
        }

        // Wait for the operation to complete.
        while (!operation.done) {
          // This is a long running operation, so we need to check its status periodically.
          // We'll sleep for 5 seconds before checking again to avoid overwhelming the service.
          await new Promise(resolve => setTimeout(resolve, 5000));
          operation = await ai.checkOperation(operation);
        }
        
        if (operation.error) {
            throw new Error('Failed to generate video: ' + operation.error.message);
        }

        const video = operation.output?.message?.content.find(p => !!p.media);
        if (!video || !video.media) {
            throw new Error('Failed to find the generated video in the operation result');
        }
        
        // The video URL is a GCS URI that requires authentication. 
        // We need to fetch it with an API key to get the raw video data.
        const fetch = (await import('node-fetch')).default;
        const videoDownloadResponse = await fetch(
            `${video.media.url}&key=${process.env.GEMINI_API_KEY}`
        );

        if (!videoDownloadResponse.ok || !videoDownloadResponse.body) {
            throw new Error(`Failed to download video file: ${videoDownloadResponse.statusText}`);
        }

        const videoBuffer = await videoDownloadResponse.arrayBuffer();
        const videoBase64 = Buffer.from(videoBuffer).toString('base64');
        
        return {
          videoDataUri: `data:${video.media.contentType || 'video/mp4'};base64,${videoBase64}`,
        };
    } catch (error: any) {
        console.error('Error in generateVideoFlow:', error);
        // Check if the error is due to billing
        if (error.message && error.message.includes('billing')) {
            // Return null if it's a billing error, so the frontend can handle it
            return { videoDataUri: null };
        }
        // Re-throw other errors
        throw error;
    }
  }
);
