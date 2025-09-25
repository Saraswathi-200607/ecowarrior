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
import wav from 'wav';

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

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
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
    
    const pcmBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    
    const wavBase64 = await toWav(pcmBuffer);

    return {
      media: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);
