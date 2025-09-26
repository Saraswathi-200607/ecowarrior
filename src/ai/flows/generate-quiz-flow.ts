'use server';
/**
 * @fileOverview Generates a multi-level quiz on a specific environmental topic.
 *
 * - generateQuiz - The main function for the quiz generation flow.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateQuizInputSchema = z.object({
  topic: z.string().describe('The environmental topic for the quiz.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const QuestionSchema = z.object({
  questionText: z.string(),
  options: z.array(z.string()).optional(),
  correctAnswer: z.string(),
  questionType: z.enum(['MultipleChoice', 'TrueFalse', 'FillInTheBlank', 'ShortAnswer', 'OpenEnded']),
});

const QuizLevelSchema = z.object({
  level: z.string().describe("e.g., 'Level 1: Elementary Focus (Ages 7-10)'"),
  questions: z.array(QuestionSchema),
});

const GenerateQuizOutputSchema = z.object({
  topic: z.string(),
  levels: z.array(QuizLevelSchema),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;


export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async ({ topic }) => {
    const quizPrompt = ai.definePrompt({
      name: 'quizGenerationPrompt',
      output: { schema: GenerateQuizOutputSchema },
      prompt: `
        **Task:** Design and write all the content for a complete educational quiz on the specific topic of **"${topic}"**.

        **Target Audience Specification:**

        The content must be separated into three distinct difficulty levels, each containing exactly 5 questions:

        1.  **Level 1: Elementary Focus (Ages 7-10)**
            *   Questions must be simple recall or basic identification.
            *   **Format:** Focus solely on True/False (questionType: 'TrueFalse') and Multiple Choice with only three options (questionType: 'MultipleChoice').

        2.  **Level 2: Middle School Focus (Ages 12-14)**
            *   Questions must cover processes, definitions, and simple cause-and-effect relationships.
            *   **Format:** Mix of Multiple Choice with four options (questionType: 'MultipleChoice'), and Fill-in-the-Blank (questionType: 'FillInTheBlank'). For Fill-in-the-Blank, the blank should be represented as '____'.

        3.  **Level 3: College Focus (Ages 18+)**
            *   Questions must require analysis, policy evaluation, or synthesis of complex data.
            *   **Format:** Focus on open-ended questions requiring a detailed (2-3 sentence) explanation or analysis of a scenario (questionType: 'OpenEnded'). The 'correctAnswer' should be a model answer.

        **Required Output:**

        Provide the quiz content in three clearly labelled sections (Level 1, Level 2, Level 3). Each section must contain both the Question Text and the corresponding Correct Answer in the specified JSON format.
      `,
    });

    const { output } = await quizPrompt();
    if (!output) {
        throw new Error('Failed to generate quiz content.');
    }

    return { ...output, topic };
  }
);
