'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { generateQuiz, GenerateQuizOutput } from '@/ai/flows/generate-quiz-flow';
import { Loader2, BookOpen, CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

type QuizStatus = 'unanswered' | 'correct' | 'incorrect';

function TakeQuizContent() {
  const searchParams = useSearchParams();
  const topic = searchParams.get('topic');
  const [isLoading, setIsLoading] = useState(false);
  const [quizData, setQuizData] = useState<GenerateQuizOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [quizStatus, setQuizStatus] = useState<Record<number, QuizStatus>>({});
  const { toast } = useToast();

  // For this demo, we'll just use the Middle School level.
  // In a real app, you might select this based on user profile.
  const quizLevel = quizData?.levels.find(l => l.level.includes("Middle School"));

  useEffect(() => {
    if (topic) {
      setIsLoading(true);
      generateQuiz({ topic })
        .then(setQuizData)
        .catch(err => {
          console.error("Failed to generate quiz:", err);
          setError("Sorry, we couldn't generate a quiz for this topic. Please try another one.");
        })
        .finally(() => setIsLoading(false));
    }
  }, [topic]);
  
  const handleAnswerChange = (questionIndex: number, answer: string) => {
    setSelectedAnswers(prev => ({ ...prev, [questionIndex]: answer }));
  };

  const checkAnswer = (questionIndex: number) => {
    if (!quizLevel) return;
    const question = quizLevel.questions[questionIndex];
    const selectedAnswer = selectedAnswers[questionIndex];

    const isCorrect = selectedAnswer.trim().toLowerCase() === question.correctAnswer.toLowerCase();

    if (isCorrect) {
      setQuizStatus(prev => ({ ...prev, [questionIndex]: 'correct' }));
      toast({ title: "Correct!", description: "Great job!" });
    } else {
      setQuizStatus(prev => ({ ...prev, [questionIndex]: 'incorrect' }));
      toast({ variant: 'destructive', title: "Not quite...", description: "Keep trying!" });
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <h2 className="text-2xl font-semibold">Generating Your Quiz...</h2>
        <p className="text-muted-foreground">Our AI is creating a custom quiz about '{topic}' just for you!</p>
      </div>
    );
  }
  
  if (error) {
    return <p className="text-destructive text-center">{error}</p>;
  }

  if (!quizLevel) {
    return <p className="text-center">No quiz questions found for this level.</p>;
  }
  
  return (
     <div className="space-y-8">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3 capitalize">
                <BookOpen className="w-10 h-10" />
                {topic} Quiz
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                Test your knowledge on {quizLevel.level.split(':')[1].split('(')[0].trim()}.
            </p>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>Questions</CardTitle>
                <CardDescription>Answer the questions below to test your understanding.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                {quizLevel.questions.map((q, i) => (
                    <div key={i} className="p-6 border rounded-lg space-y-4">
                        <p className="font-semibold text-lg">Question {i + 1}: {q.questionText.replace('____', '______')}</p>

                        {q.questionType === 'MultipleChoice' && q.options && (
                             <RadioGroup onValueChange={(value) => handleAnswerChange(i, value)} value={selectedAnswers[i]} disabled={quizStatus[i] === 'correct'}>
                               {q.options.map((opt, j) => (
                                   <div key={j} className="flex items-center space-x-3">
                                       <RadioGroupItem value={opt} id={`q${i}-opt${j}`} />
                                       <Label htmlFor={`q${i}-opt${j}`} className="text-base">{opt}</Label>
                                   </div>
                               ))}
                           </RadioGroup>
                        )}

                         {q.questionType === 'FillInTheBlank' && (
                            <Input 
                                value={selectedAnswers[i] || ''}
                                onChange={(e) => handleAnswerChange(i, e.target.value)}
                                placeholder="Type your answer here..."
                                className="max-w-sm"
                                disabled={quizStatus[i] === 'correct'}
                            />
                        )}
                        
                        <Button onClick={() => checkAnswer(i)} disabled={!selectedAnswers[i] || quizStatus[i] === 'correct'}>Check Answer</Button>
                        
                        {quizStatus[i] === 'correct' && (
                            <div className="p-4 rounded-md bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                                <p className="text-sm font-semibold">Correct! The answer is '{q.correctAnswer}'.</p>
                            </div>
                        )}
                        {quizStatus[i] === 'incorrect' && (
                            <div className="p-4 rounded-md bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200 flex items-center gap-3">
                                <XCircle className="h-5 w-5 flex-shrink-0" />
                                <p className="text-sm font-semibold">Not quite. Please try again!</p>
                            </div>
                        )}
                    </div>
                ))}
            </CardContent>
        </Card>
    </div>
  )
}

export default function TakeQuizPage() {
    return (
        <Suspense fallback={
             <div className="flex justify-center items-center h-64">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        }>
            <TakeQuizContent />
        </Suspense>
    )
}
