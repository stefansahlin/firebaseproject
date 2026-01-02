'use server';

/**
 * @fileOverview A module generator AI agent.
 *
 * - generateModuleFromPrompt - A function that handles the module generation process.
 * - GenerateModuleFromPromptInput - The input type for the generateModuleFromPrompt function.
 * - GenerateModuleFromPromptOutput - The return type for the generateModuleFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateModuleFromPromptInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the desired module functionality.'),
  userRole: z.string().optional().describe('The role of the user, e.g., admin, editor, viewer.'),
  abTestCohort: z.string().optional().describe('The A/B test cohort the user belongs to.'),
});
export type GenerateModuleFromPromptInput = z.infer<typeof GenerateModuleFromPromptInputSchema>;

const GenerateModuleFromPromptOutputSchema = z.object({
  moduleCode: z.string().describe('The generated code for the module.'),
  explanation: z.string().describe('An explanation of the generated code and how it fulfills the prompt.'),
});
export type GenerateModuleFromPromptOutput = z.infer<typeof GenerateModuleFromPromptOutputSchema>;

export async function generateModuleFromPrompt(input: GenerateModuleFromPromptInput): Promise<GenerateModuleFromPromptOutput> {
  return generateModuleFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateModuleFromPromptPrompt',
  input: {schema: GenerateModuleFromPromptInputSchema},
  output: {schema: GenerateModuleFromPromptOutputSchema},
  prompt: `You are an expert software developer specializing in creating NextJS modules for the Project Forge application.

You will be given a text prompt describing the desired module functionality. Your task is to generate the code for this module, along with a clear explanation of how the code fulfills the prompt.  The module should be written in Typescript using React, NextJS, and Material UI.

Consider the user's role and A/B test cohort when deciding what to display in the module. The user role is "{{{userRole}}}" and the A/B test cohort is "{{{abTestCohort}}}".

Here is the prompt:

{{{prompt}}}

Ensure that the generated code is well-structured, readable, and follows best practices.

Output the module code, followed by an explanation.`,
});

const generateModuleFromPromptFlow = ai.defineFlow(
  {
    name: 'generateModuleFromPromptFlow',
    inputSchema: GenerateModuleFromPromptInputSchema,
    outputSchema: GenerateModuleFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
