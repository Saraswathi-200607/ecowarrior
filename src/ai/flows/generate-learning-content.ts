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
  imageUrl: z.string().url().describe("The URL of a relevant image for the topic from `picsum.photos`."),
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
    const prompt = ai.definePrompt({
      name: 'learningContentPrompt',
      output: { schema: GenerateLearningContentOutputSchema },
      prompt: `You are an expert environmental science educator creating content for a learning app for students aged 12-14.
      
      The user wants to learn about the following topic: "${topic}"
      
      Please generate the following content based on this topic:
      1.  **Explanation**: A detailed but simple explanation of the topic. Format the explanation into multiple paragraphs, separated by double newlines, to make it easy to read.
      2.  **Image**: Provide a relevant image URL using picsum.photos. The format should be https://picsum.photos/seed/{a-word-related-to-the-topic}/600/400.
      3.  **Image Hint**: Provide one or two keywords for the generated image that can be used for AI hints.
      4.  **Quiz**: Three multiple-choice questions with clear options, a correct answer, and a brief explanation for each.
      5.  **Game**: A simple and fun sorting game. It must have a title, description, a list of 2-4 categories, and a list of 6-8 items that belong to those categories. For example, for 'waste management', categories could be 'Recyclable', 'Organic', 'Landfill'. Items would be things like 'Plastic Bottle' (Recyclable).
      
      Your response must be in the structured JSON format defined.`,
    });

    const { output } = await prompt();
    return output!;
  }
);
