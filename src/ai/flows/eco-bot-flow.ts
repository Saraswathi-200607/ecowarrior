'use server';

/**
 * @fileOverview Implements an AI Eco-Bot that answers environmental questions with spoken responses.
 *
 * - ecoBot - The main function for the Eco-Bot flow.
 * - EcoBotInput - The input type for the ecoBot function.
 * - EcoBotOutput - The return type for the ecoBot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const EcoBotInputSchema = z.object({
  question: z.string().describe('The environmental question asked by the student.'),
});
export type EcoBotInput = z.infer<typeof EcoBotInputSchema>;

const EcoBotOutputSchema = z.object({
  answer: z.string().describe('The text-based answer to the question.'),
  audioDataUri: z.string().describe('The audio data URI containing the spoken answer.'),
});
export type EcoBotOutput = z.infer<typeof EcoBotOutputSchema>;

export async function ecoBot(input: EcoBotInput): Promise<EcoBotOutput> {
  return ecoBotFlow(input);
}

const toWav = async (
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });
    const bufs: Buffer[] = [];
    writer.on('error', reject);
    writer.on('data', (d) => bufs.push(d));
    writer.on('end', () => resolve(Buffer.concat(bufs).toString('base64')));
    writer.write(pcmData);
    writer.end();
  });
};

const ecoBotFlow = ai.defineFlow(
  {
    name: 'ecoBotFlow',
    inputSchema: EcoBotInputSchema,
    outputSchema: EcoBotOutputSchema,
  },
  async ({ question }) => {
    // 1. Get a helpful answer from the LLM
    const { text: answerText } = await ai.generate({
        prompt: `You are a friendly and knowledgeable robot guide named EcoBot for an environmental education app. A student has asked you a question. Please answer it in a simple, engaging, and age-appropriate way (for a 12-14 year old).
        
        Student's Question: "${question}"
        
        Your answer should be encouraging and spark curiosity. Start your answer with "That's a great question!" or a similarly positive phrase.`,
    });

    if (!answerText) {
      throw new Error('Could not generate an answer.');
    }

    // 2. Convert the answer text to speech
    const { media: ttsMedia } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' }, // A friendly voice
          },
        },
      },
      prompt: answerText,
    });

    if (!ttsMedia) {
      throw new Error('Text-to-speech conversion failed.');
    }

    // 3. Convert PCM audio to WAV format
    const audioBuffer = Buffer.from(
      ttsMedia.url.substring(ttsMedia.url.indexOf(',') + 1),
      'base64'
    );
    const wavBase64 = await toWav(audioBuffer);
    
    return {
      answer: answerText,
      audioDataUri: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
