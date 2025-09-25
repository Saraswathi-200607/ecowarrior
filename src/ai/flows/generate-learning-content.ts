'use server';
/**
 * @fileOverview Generates learning content about a specific environmental topic.
 *
 * - generateLearningContent - The main function for the learning content flow.
 * - GenerateLearningContentInput - The input type for the generateLearningContent function.
 * - GenerateLearningContentOutput - The return type for the generateLearningContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateLearningContentInputSchema = z.object({
  topic: z.string().describe('The environmental topic to learn about.'),
});
export type GenerateLearningContentInput = z.infer<typeof GenerateLearningContentInputSchema>;

const QuizQuestionSchema = z.object({
    question: z.string().describe('The quiz question.'),
    options: z.array(z.string()).describe('A list of 4 possible answers.'),
    correctAnswer: z.string().describe('The correct answer from the options.'),
    explanation: z.string().describe('A brief explanation of why the answer is correct.'),
});

const SortingGameSchema = z.object({
  title: z.string().describe("The title of a simple, fun web game to reinforce the learning."),
  description: z.string().describe("A brief description of how the game works."),
  categories: z.array(z.string()).describe("An array of 2 to 4 category names for the sorting game (e.g., 'Recyclable', 'Organic')."),
  items: z.array(z.object({
    name: z.string().describe("The name of an item to be sorted."),
    category: z.string().describe("The correct category this item belongs to. Must be one of the specified categories."),
  })).describe("An array of 6 to 8 items to be sorted into the categories."),
});

const GenerateLearningContentOutputSchema = z.object({
  explanation: z.string().describe("A detailed but easy-to-understand explanation of the topic, formatted with paragraphs separated by double newlines for readability. Suitable for a 12-14 year old student."),
  imageUrl: z.string().url().describe("The data URI of a relevant, AI-generated image for the topic."),
  imageHint: z.string().describe("One or two keywords for the generated image for AI hint purposes."),
  quiz: z.array(QuizQuestionSchema).describe("An array of 3 multiple-choice questions to test the user's knowledge on the topic."),
  game: SortingGameSchema.describe("A simple sorting game concept related to the topic."),
});
export type GenerateLearningContentOutput = z.infer<typeof GenerateLearningContentOutputSchema>;


export async function generateLearningContent(input: GenerateLearningContentInput): Promise<GenerateLearningContentOutput> {
  return generateLearningContentFlow(input);
}


const generateLearningContentFlow = ai.defineFlow(
  {
    name: 'generateLearningContentFlow',
    inputSchema: GenerateLearningContentInputSchema,
    outputSchema: GenerateLearningContentOutputSchema,
  },
  async ({ topic }) => {
    
    // Define a schema for the text-based content only first.
    const TextContentSchema = GenerateLearningContentOutputSchema.omit({ imageUrl: true, imageHint: true });

    const learningContentPrompt = ai.definePrompt({
      name: 'learningContentPrompt',
      output: { schema: TextContentSchema },
      prompt: `You are an expert environmental science educator creating content for a learning app for students aged 12-14.
      
      The user wants to learn about the following topic: "${topic}"
      
      Please generate the following content based on this topic:
      1.  **Explanation**: A detailed but simple explanation of the topic. Format the explanation into multiple paragraphs, separated by double newlines, to make it easy to read.
      2.  **Quiz**: Three multiple-choice questions with clear options, a correct answer, and a brief explanation for each.
      3.  **Game**: A simple and fun sorting game. It must have a title, description, a list of 2-4 categories, and a list of 6-8 items that belong to those categories. For example, for 'waste management', categories could be 'Recyclable', 'Organic', 'Landfill'. Items would be things like 'Plastic Bottle' (Recyclable).
      
      Your response must be in the structured JSON format defined.`,
    });

    // 1. Generate the text content first.
    const { output: textContent } = await learningContentPrompt();
    if (!textContent) {
        throw new Error('Failed to generate learning content text.');
    }

    let imageUrl;
    let imageHint = topic;

    try {
      // 2. Generate a relevant image based on the topic.
      const { media } = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: `Create a colorful educational diagram or a simple, friendly animation-style image explaining the environmental topic of "${topic}". The image should be clear, simple, and suitable for a 12-14 year old student. No text in the image.`,
      });
      imageUrl = media.url;

      if (!imageUrl) {
        throw new Error('AI did not return an image.');
      }
    } catch (error: any) {
      console.error("Image generation failed:", error);
      // Fallback to a placeholder if there's a billing error or other issue
      imageUrl = "https://picsum.photos/seed/1/600/400";
      imageHint = "placeholder environment";
    }

    return {
      ...textContent,
      imageUrl,
      imageHint,
    };
  }
);
