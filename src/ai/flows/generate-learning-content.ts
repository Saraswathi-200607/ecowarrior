'use server';
/**
 * @fileOverview Generates learning content about a specific environmental topic.
 *
 * - generateLearningContent - The main function for the learning content flow.
 * - GenerateLearningContentInput - The input type for the generateLearningContent function.
 * - GenerateLearningContentOutput - The return type for the generateLearningContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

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

const GenerateLearningContentOutputSchema = z.object({
  explanation: z.string().describe("A detailed but easy-to-understand explanation of the topic, suitable for a 12-14 year old student."),
  animatedVideoIdea: z.string().describe("A concept for a short (less than 2 minute) animated video to explain the topic visually. Describe the key scenes and narration."),
  quiz: z.array(QuizQuestionSchema).describe("An array of 3 multiple-choice questions to test the user's knowledge on the topic."),
  game: z.object({
    title: z.string().describe("The title of a simple, fun web game to reinforce the learning."),
    description: z.string().describe("A brief description of how the game works."),
  }).describe("A simple game concept related to the topic."),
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
      1.  **Explanation**: A detailed but simple explanation of the topic.
      2.  **Animated Video Idea**: A creative concept for a short animated video.
      3.  **Quiz**: Three multiple-choice questions with clear options, a correct answer, and a brief explanation for each.
      4.  **Game**: A simple and fun game idea.
      
      Your response must be in the structured JSON format defined.`,
    });

    const { output } = await prompt();
    return output!;
  }
);
