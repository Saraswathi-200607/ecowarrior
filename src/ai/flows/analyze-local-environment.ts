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

const AnalyzeLocalEnvironmentOutputSchema = z.object({
  location: z.string().describe("The name of the location that was analyzed."),
  analysis_text: z.string().describe("A formatted text string containing the full analysis, with headings for different sections.")
});
export type LocalEnvironmentAnalysis = z.infer<typeof AnalyzeLocalEnvironmentOutputSchema>;


export async function analyzeLocalEnvironment(input: AnalyzeLocalEnvironmentInput): Promise<LocalEnvironmentAnalysis> {
  return analyzeLocalEnvironmentFlow(input);
}

const analyzeLocalEnvironmentFlow = ai.defineFlow(
  {
    name: 'analyzeLocalEnvironmentFlow',
    inputSchema: AnalyzeLocalEnvironmentInputSchema,
    outputSchema: AnalyzeLocalEnvironmentOutputSchema,
  },
  async ({ location }) => {
    const prompt = ai.definePrompt({
        name: "localEnvironmentPrompt",
        prompt: `You are an environmental science expert educating a student (age 12-14) about pollution in their area. 
        
        The student has asked for an analysis of: "${location}".
        
        Based on typical environmental data for a location of this type, generate a formatted report. Use '###' for main headings.
        
        The report must include:
        1.  Start with an overall summary paragraph.
        2.  For 3-4 major pollution types (e.g., Air Pollution, Water Pollution):
            -   Create a heading for the pollution type (e.g., '### Air Pollution').
            -   Underneath, create a sub-section for 'Potential Causes' and list them.
            -   Create another sub-section for 'Preventive Measures' and list 3-4 simple, actionable steps a student can take.
            
        Keep the language encouraging and easy to understand.
        Example for one section:
        ### Air Pollution
        **Potential Causes:** Heavy traffic, industrial emissions...
        **Preventive Measures:**
        - Use public transport or carpool.
        - Encourage family to switch to cleaner energy.
        - Plant more trees in your community.
        `
    });
    
    const { text } = await prompt();
    
    if(!text) {
        throw new Error('Failed to get a response from the AI.');
    }

    return {
        location,
        analysis_text: text,
    };
  }
);
