'use client';

import { useState } from 'react';
import { BrainCircuit, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzeSpendingHabits, AnalyzeSpendingHabitsOutput } from '@/ai/flows/analyze-spending-habits';
import { MOCK_EXPENSES } from '@/lib/data';

export default function AdvisorPage() {
  const [analysis, setAnalysis] = useState<AnalyzeSpendingHabitsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyzeSpending = async () => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const expensesString = JSON.stringify(
        MOCK_EXPENSES.map(e => ({ ...e, date: e.date.toISOString() }))
      );
      const result = await analyzeSpendingHabits({ expenses: expensesString });
      setAnalysis(result);
    } catch (err) {
      setError('Failed to analyze spending habits. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Financial Advisor</h1>
          <p className="text-muted-foreground">
            Get personalized financial advice based on your spending.
          </p>
        </div>
        <Button onClick={handleAnalyzeSpending} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
             <>
              <Sparkles className="mr-2 h-4 w-4" />
              Analyze My Spending
            </>
          )}
        </Button>
      </div>

      <div className="flex-1">
        {!analysis && !isLoading && !error && (
            <Card className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8 border-dashed">
                <BrainCircuit className="h-16 w-16 text-muted-foreground mb-4" />
                <h2 className="text-xl font-semibold">Ready for your financial check-up?</h2>
                <p className="text-muted-foreground mt-2">
                    Click the &quot;Analyze My Spending&quot; button to let our AI provide you with personalized tips and budgeting strategies.
                </p>
            </Card>
        )}

        {isLoading && (
           <Card className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8 border-dashed">
                <Loader2 className="h-16 w-16 text-primary animate-spin mb-4" />
                <h2 className="text-xl font-semibold">Analyzing your habits...</h2>
                <p className="text-muted-foreground mt-2">
                    Our AI is crunching the numbers to give you the best advice.
                </p>
            </Card>
        )}

        {error && (
            <Card className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8 border-dashed border-destructive">
                <h2 className="text-xl font-semibold text-destructive">Oops! Something went wrong.</h2>
                <p className="text-muted-foreground mt-2">{error}</p>
            </Card>
        )}

        {analysis && (
            <div className="grid md:grid-cols-2 gap-6">
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sparkles className="text-accent" /> Budgeting Suggestions
                        </CardTitle>
                        <CardDescription>
                            Here are some ways you could adjust your budget for better financial health.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-wrap">{analysis.budgetingSuggestions}</p>
                    </CardContent>
                </Card>
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sparkles className="text-accent" /> Saving Tips
                        </CardTitle>
                        <CardDescription>
                            Consider these tips to increase your savings potential.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="whitespace-pre-wrap">{analysis.savingTips}</p>
                    </CardContent>
                </Card>
            </div>
        )}
      </div>
    </div>
  );
}
