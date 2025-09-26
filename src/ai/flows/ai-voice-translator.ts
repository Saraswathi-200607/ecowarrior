'use server';
/**
 * @fileOverview Implements an AI voice translator that transcribes audio, translates, gets an answer, and returns spoken audio.
 *
 * - aiVoiceTranslator - The main function for the voice translation flow.
 * - AiVoiceTranslatorInput - The input type for the aiVoiceTranslator function
 * - AiVoiceTranslatorOutput - The return type for the aiVoiceTranslator function
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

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

    const chunks: Buffer[] = [];
    writer.on('data', (chunk) => {
      chunks.push(chunk);
    });
    writer.on('end', () => {
      const wavBuffer = Buffer.concat(chunks);
      resolve(wavBuffer.toString('base64'));
    });
    writer.on('error', reject);
    
    writer.end(pcmData);
  });
}

const aiVoiceTranslatorFlow = ai.defineFlow(
  {
    name: 'aiVoiceTranslatorFlow',
    inputSchema: AiVoiceTranslatorInputSchema,
    outputSchema: AiVoiceTranslatorOutputSchema,
  },
  async (input) => {
    // 1. Transcribe audio to text
    const transcriptionPrompt = ai.definePrompt({
      name: 'transcriptionPrompt',
      input: { schema: z.object({ audioDataUri: z.string() }) },
      model: 'googleai/gemini-1.5-flash',
      prompt: `You are an expert audio transcription service. Transcribe the user's audio accurately. The user has provided the following audio: {{media url=audioDataUri}}`,
    });

    const { text: transcribedText } = await transcriptionPrompt(input);

    if (!transcribedText) {
      throw new Error('Could not transcribe audio.');
    }
    
    const targetLanguage = LANGUAGE_MAP[input.language] || 'English';

    // 2. Get answer in the target language
    const { text: answerText } = await ai.generate({
        model: 'googleai/gemini-2.5-flash',
        prompt: `You are a helpful assistant for an environmental education app called Eco Journey. The user's question is: "${transcribedText}". Answer this question concisely in ${targetLanguage}.`,
    });

    if (!answerText) {
      throw new Error('Could not get an answer from the AI assistant.');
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

    // 4. Convert the raw PCM audio to WAV format for browser compatibility
    const pcmBuffer = Buffer.from(
      ttsMedia.url.substring(ttsMedia.url.indexOf(',') + 1),
      'base64'
    );
    
    const wavBase64 = await toWav(pcmBuffer);

    return {
      media: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
