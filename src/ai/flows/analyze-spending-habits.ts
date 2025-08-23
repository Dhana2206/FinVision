'use server';

/**
 * @fileOverview Analyzes user spending habits and provides personalized budgeting suggestions and saving tips.
 *
 * - analyzeSpendingHabits - A function that handles the analysis of spending habits.
 * - AnalyzeSpendingHabitsInput - The input type for the analyzeSpendingHabits function.
 * - AnalyzeSpendingHabitsOutput - The return type for the analyzeSpendingHabits function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSpendingHabitsInputSchema = z.object({
  expenses: z
    .string()
    .describe("A stringified JSON array of expenses. Each expense should have 'category', 'amount', 'date', 'paymentMethod', and 'notes' fields."),
});
export type AnalyzeSpendingHabitsInput = z.infer<typeof AnalyzeSpendingHabitsInputSchema>;

const AnalyzeSpendingHabitsOutputSchema = z.object({
  budgetingSuggestions: z
    .string()
    .describe('Personalized budgeting suggestions based on spending analysis.'),
  savingTips: z.string().describe('Personalized saving tips based on spending analysis.'),
});
export type AnalyzeSpendingHabitsOutput = z.infer<typeof AnalyzeSpendingHabitsOutputSchema>;

export async function analyzeSpendingHabits(input: AnalyzeSpendingHabitsInput): Promise<AnalyzeSpendingHabitsOutput> {
  return analyzeSpendingHabitsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSpendingHabitsPrompt',
  input: {schema: AnalyzeSpendingHabitsInputSchema},
  output: {schema: AnalyzeSpendingHabitsOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's past expenses and provide personalized budgeting suggestions and saving tips.

  Here are the user's expenses:
  {{expenses}}

  Provide budgeting suggestions and saving tips to help the user improve their financial habits.
`,
});

const analyzeSpendingHabitsFlow = ai.defineFlow(
  {
    name: 'analyzeSpendingHabitsFlow',
    inputSchema: AnalyzeSpendingHabitsInputSchema,
    outputSchema: AnalyzeSpendingHabitsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
