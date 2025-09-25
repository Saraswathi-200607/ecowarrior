'use server';
/**
 * @fileOverview Implements an AI voice translator that transcribes audio, translates, gets an answer, and returns spoken audio.
 *
 * - aiVoiceTranslator - The main function for the voice translation flow.
 * - AiVoiceTranslatorInput - The input type for the aiVoiceTranslator function.
 * - AiVoiceTranslatorOutput - The return type for the aiVoiceTranslator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LANGUAGE_MAP: Record<string, string> = {
  en: 'English',
  hi: 'Hindi',
  pa: 'Punjabi',
  ur: 'Urdu',
};

const AiVoiceTranslatorInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "A recording of the user's question, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  language: z.string().describe('The target language code (e.g., "en", "hi").'),
});
export type AiVoiceTranslatorInput = z.infer<typeof AiVoiceTranslatorInputSchema>;

const AiVoiceTranslatorOutputSchema = z.object({
  media: z.string().describe('The audio data URI containing the spoken response.'),
});
export type AiVoiceTranslatorOutput = z.infer<typeof AiVoiceTranslatorOutputSchema>;

export async function aiVoiceTranslator(input: AiVoiceTranslatorInput): Promise<AiVoiceTranslatorOutput> {
  return aiVoiceTranslatorFlow(input);
}

const aiVoiceTranslatorFlow = ai.defineFlow(
  {
    name: 'aiVoiceTranslatorFlow',
    inputSchema: AiVoiceTranslatorInputSchema,
    outputSchema: AiVoiceTranslatorOutputSchema,
  },
  async (input) => {
    // 1. Transcribe audio to text
    const { text: transcribedText } = await ai.generate({
      model: 'googleai/gemini-1.5-flash-latest',
      prompt: [{ media: { url: input.audioDataUri } }, {text: 'Transcribe the audio.'}],
    });

    if (!transcribedText) {
      throw new Error('Could not transcribe audio.');
    }
    
    const targetLanguage = LANGUAGE_MAP[input.language] || 'English';

    // 2. Get answer in the target language
    const { text: answerText } = await ai.generate({
        prompt: `You are a helpful assistant for an environmental education app called Eco Journey. The user's question is: "${transcribedText}". Answer this question concisely in ${targetLanguage}.`,
    });

    if (!answerText) {
      throw new Error('Could not get an answer.');
    }

    // 3. Convert answer text to speech
    const { media: ttsMedia } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: answerText,
    });

    if (!ttsMedia) {
      throw new Error('Text-to-speech conversion failed.');
    }

    // 4. Return the raw PCM audio data URI
    // The wav conversion step is removed as the 'wav' package can cause issues in serverless environments.
    // Modern browsers can often play raw PCM audio if provided with the correct mime type.
    const pcmBase64 = ttsMedia.url.substring(ttsMedia.url.indexOf(',') + 1);

    return {
      media: `data:audio/wav;base64,${pcmBase64}`,
    };
  }
);
