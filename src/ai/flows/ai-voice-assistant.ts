'use server';

/**
 * @fileOverview Implements an AI voice assistant for visually impaired students to ask questions and receive spoken responses.
 *
 * - aiVoiceAssistant - A function that handles the voice assistant functionality.
 * - AiVoiceAssistantInput - The input type for the aiVoiceAssistant function.
 * - AiVoiceAssistantOutput - The return type for the aiVoiceAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiVoiceAssistantInputSchema = z.object({
  query: z.string().describe('The question asked by the user.'),
});
export type AiVoiceAssistantInput = z.infer<typeof AiVoiceAssistantInputSchema>;

const AiVoiceAssistantOutputSchema = z.object({
  media: z.string().describe('The audio data URI containing the spoken response.'),
});
export type AiVoiceAssistantOutput = z.infer<typeof AiVoiceAssistantOutputSchema>;

export async function aiVoiceAssistant(input: AiVoiceAssistantInput): Promise<AiVoiceAssistantOutput> {
  return aiVoiceAssistantFlow(input);
}

const aiVoiceAssistantFlow = ai.defineFlow(
  {
    name: 'aiVoiceAssistantFlow',
    inputSchema: AiVoiceAssistantInputSchema,
    outputSchema: AiVoiceAssistantOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: input.query,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    
    // Return raw PCM audio data directly to avoid serverless environment issues with the 'wav' package.
    const pcmBase64 = media.url.substring(media.url.indexOf(',') + 1);

    return {
      media: `data:audio/wav;base64,${pcmBase64}`,
    };
  }
);
