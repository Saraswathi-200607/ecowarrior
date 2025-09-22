'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, ClipboardList, PartyPopper, XCircle } from 'lucide-react';
import { useApp } from '@/context/app-context';
import type { TranslationKeys } from '@/lib/locales/en.json';

type QuizQuestion = {
  questionKey: TranslationKeys;
  options: { key: TranslationKeys; value: string }[];
  correctAnswer: string;
  explanationKey: TranslationKeys;
};

type Quiz = {
  id: string;
  titleKey: TranslationKeys;
  descriptionKey: TranslationKeys;
  questions: QuizQuestion[];
};

const quizzes: Quiz[] = [
  {
    id: 'waste-management',
    titleKey: 'quiz_waste_management_title',
    descriptionKey: 'quiz_waste_management_desc',
    questions: [
      {
        questionKey: 'quiz_waste_q1_question',
        options: [
          { key: 'quiz_waste_q1_opt1', value: 'a' },
          { key: 'quiz_waste_q1_opt2', value: 'b' },
          { key: 'quiz_waste_q1_opt3', value: 'c' },
          { key: 'quiz_waste_q1_opt4', value: 'd' },
        ],
        correctAnswer: 'b',
        explanationKey: 'quiz_waste_q1_exp',
      },
      {
        questionKey: 'quiz_waste_q2_question',
        options: [
          { key: 'quiz_waste_q2_opt1', value: 'a' },
          { key: 'quiz_waste_q2_opt2', value: 'b' },
          { key: 'quiz_waste_q2_opt3', value: 'c' },
          { key: 'quiz_waste_q2_opt4', value: 'd' },
        ],
        correctAnswer: 'a',
        explanationKey: 'quiz_waste_q2_exp',
      },
    ],
  },
  {
    id: 'renewable-energy',
    titleKey: 'quiz_renewable_energy_title',
    descriptionKey: 'quiz_renewable_energy_desc',
    questions: [
      {
        questionKey: 'quiz_energy_q1_question',
        options: [
          { key: 'quiz_energy_q1_opt1', value: 'a' },
          { key: 'quiz_energy_q1_opt2', value: 'b' },
          { key: 'quiz_energy_q1_opt3', value: 'c' },
          { key: 'quiz_energy_q1_opt4', value: 'd' },
        ],
        correctAnswer: 'c',
        explanationKey: 'quiz_energy_q1_exp',
      },
    ],
  },
];

type QuizStatus = 'unanswered' | 'correct' | 'incorrect';

function QuizCard({ quiz }: { quiz: Quiz }) {
  const { t } = useApp();
  const { toast } = useToast();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [quizStatus, setQuizStatus] = useState<Record<number, QuizStatus>>({});

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionIndex]: answer }));
  };

  const checkAnswer = (questionIndex: number) => {
    const question = quiz.questions[questionIndex];
    const selectedAnswer = selectedAnswers[questionIndex];

    if (selectedAnswer === question.correctAnswer) {
      setQuizStatus((prev) => ({ ...prev, [questionIndex]: 'correct' }));
      toast({
        title: 'Correct!',
        description: 'Great job!',
        duration: 2000,
      });
    } else {
      setQuizStatus((prev) => ({ ...prev, [questionIndex]: 'incorrect' }));
      toast({
        variant: 'destructive',
        title: 'Not quite...',
        description: 'Try again or check the explanation.',
        duration: 3000,
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><PartyPopper /> {t(quiz.titleKey)}</CardTitle>
        <CardDescription>{t(quiz.descriptionKey)}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {quiz.questions.map((q, i) => (
          <div key={i} className="space-y-4 p-4 border rounded-lg">
            <p className="font-semibold">Question {i + 1}: {t(q.questionKey)}</p>
            <RadioGroup
              onValueChange={(value) => handleAnswerChange(i, value)}
              value={selectedAnswers[i]}
              disabled={quizStatus[i] === 'correct'}
            >
              {q.options.map((opt, j) => (
                <div key={j} className="flex items-center space-x-2">
                  <RadioGroupItem value={opt.value} id={`q${i}-opt${j}`} />
                  <label htmlFor={`q${i}-opt${j}`}>{t(opt.key)}</label>
                </div>
              ))}
            </RadioGroup>
            <Button onClick={() => checkAnswer(i)} disabled={!selectedAnswers[i] || quizStatus[i] === 'correct'}>
              Check Answer
            </Button>
            {quizStatus[i] === 'correct' && (
              <div className="p-3 rounded-md bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-bold">Correct!</h4>
                  <p className="text-sm">{t(q.explanationKey)}</p>
                </div>
              </div>
            )}
            {quizStatus[i] === 'incorrect' && (
              <div className="p-3 rounded-md bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200 flex items-start gap-3">
                <XCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-bold">Not quite...</h4>
                  <p className="text-sm">Give it another try!</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default function StudentQuizzesPage() {
    const { t } = useApp();
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-2">
                <ClipboardList className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold">{t('nav_student_quizzes')}</h1>
            </div>
            <p className="text-muted-foreground">{t('quiz_page_desc')}</p>
            <div className="space-y-6">
                {quizzes.map((quiz) => (
                    <QuizCard key={quiz.id} quiz={quiz} />
                ))}
            </div>
        </div>
    );
}
