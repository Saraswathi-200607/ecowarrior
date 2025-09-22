'use server';

/**
 * @fileOverview Analyzes a given location for various types of pollution and suggests preventive measures.
 *
 * - analyzeLocalEnvironment - The main function for the local environment analysis flow.
 * - AnalyzeLocalEnvironmentInput - The input type for the analyzeLocalEnvironment function.
 * - AnalyzeLocalEnvironmentOutput - The return type for the analyzeLocalEnvironment function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const AnalyzeLocalEnvironmentInputSchema = z.object({
  location: z.string().describe('The name of the city or area to analyze for environmental issues.'),
});
export type AnalyzeLocalEnvironmentInput = z.infer<typeof AnalyzeLocalEnvironmentInputSchema>;

const PollutionTypeSchema = z.object({
    type: z.string().describe("The type of pollution (e.g., 'Air Pollution', 'Water Pollution', 'Land Pollution', 'Noise Pollution')."),
    potential_causes: z.string().describe("A brief summary of potential causes for this pollution type in the given location."),
    preventive_measures: z.array(z.string()).describe("A list of 3-4 specific, actionable preventive measures a student or community can take.")
});

const LocalEnvironmentAnalysisSchema = z.object({
  location: z.string().describe("The name of the location that was analyzed."),
  overall_summary: z.string().describe("A brief, one-paragraph summary of the main environmental challenges in this location, written for a 12-14 year old student."),
  pollution_types: z.array(PollutionTypeSchema).describe("An array of 3 to 4 major pollution types relevant to the specified location."),
});
export type LocalEnvironmentAnalysis = z.infer<typeof LocalEnvironmentAnalysisSchema>;

export async function analyzeLocalEnvironment(input: AnalyzeLocalEnvironmentInput): Promise<LocalEnvironmentAnalysis> {
  return analyzeLocalEnvironmentFlow(input);
}

const analyzeLocalEnvironmentFlow = ai.defineFlow(
  {
    name: 'analyzeLocalEnvironmentFlow',
    inputSchema: AnalyzeLocalEnvironmentInputSchema,
    outputSchema: LocalEnvironmentAnalysisSchema,
  },
  async ({ location }) => {
    const prompt = ai.definePrompt({
        name: "localEnvironmentPrompt",
        output: { schema: LocalEnvironmentAnalysisSchema },
        prompt: `You are an environmental science expert educating a student (age 12-14) about pollution in their area. 
        
        The student has asked for an analysis of: "${location}".
        
        Based on typical environmental data for a location of this type (e.g., a large city, a rural area, a coastal town), generate the following:
        1.  **Location Name**: Return the name of the location as provided.
        2.  **Overall Summary**: Write a short, simple paragraph summarizing the likely environmental challenges.
        3.  **Pollution Types**: Identify 3-4 major types of pollution that are common in such a location. For each type:
            -   Name the pollution type (e.g., 'Air Pollution').
            -   Briefly explain its potential causes in that context (e.g., 'from heavy traffic and factories').
            -   List 3-4 simple, actionable preventive measures a student or their community could take (e.g., 'Use public transport', 'Organize a tree-planting drive').
            
        Keep the language encouraging and easy to understand. Your response must be in the structured JSON format defined.`
    });
    
    const { output } = await prompt();
    return output!;
  }
);
