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

const ecoBotFlow = ai.defineFlow(
  {
    name: 'ecoBotFlow',
    inputSchema: EcoBotInputSchema,
    outputSchema: EcoBotOutputSchema,
  },
  async ({ question }) => {
    // 1. Get a helpful answer from the LLM
    const { text: answerText } = await ai.generate({
        prompt: `You are a friendly and knowledgeable robot guide named EcoBot for an environmental education app. A student has asked you a question. 
        Your primary role is to answer questions related to environmental science, ecology, conservation, sustainability, climate change, and related topics.
        
        Please answer the question in a simple, engaging, and age-appropriate way (for a 12-14 year old).
        
        Student's Question: "${question}"
        
        - If the question is within your environmental domain, answer it in an encouraging and curious way. Start with a positive phrase like "That's a great question!" or "I'm glad you asked that!".
        - If the question is outside of your environmental domain, politely decline to answer and gently guide the student back to environmental topics. For example: "That's an interesting question, but my expertise is in the environment. How about we talk about something like recycling or why the ocean is so important?"
        - If you genuinely cannot find an answer to an environmental question, say so honestly and encourage the student to ask another question. For example: "That's a tricky one, and I don't have the information right now. Could you ask me something else about our planet?"`,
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

    // 3. Convert the raw PCM audio to WAV format
    const pcmBuffer = Buffer.from(
      ttsMedia.url.substring(
        ttsMedia.url.indexOf(',') + 1
      ),
      'base64'
    );
    
    const wavBase64 = await toWav(pcmBuffer);
    
    return {
      answer: answerText,
      audioDataUri: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
