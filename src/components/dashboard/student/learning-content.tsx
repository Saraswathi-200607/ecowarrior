'use client';

import { generateLearningContent, GenerateLearningContentOutput } from "@/ai/flows/generate-learning-content";
import { generateVideo } from "@/ai/flows/generate-video-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, Gamepad2, Loader2, PartyPopper, Sparkles, Video, XCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, useMemo } from "react";
import { SortingGame } from "./sorting-game";
import Image from 'next/image';

type QuizStatus = 'unanswered' | 'correct' | 'incorrect';

export function LearningContent() {
    const searchParams = useSearchParams();
    const topic = searchParams.get('q');
    const [isLoading, setIsLoading] = useState(false);
    const [isVideoGenerating, setIsVideoGenerating] = useState(false);
    const [content, setContent] = useState<GenerateLearningContentOutput | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
    const [quizStatus, setQuizStatus] = useState<Record<number, QuizStatus>>({});
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        if (topic) {
            setIsLoading(true);
            setContent(null);
            setError(null);
            setSelectedAnswers({});
            setQuizStatus({});
            setVideoUrl(null);

            generateLearningContent({ topic })
                .then(result => {
                    setContent(result);
                })
                .catch(err => {
                    console.error("Failed to generate learning content:", err);
                    setError("Sorry, I couldn't generate content for this topic. Please try another one.");
                    toast({
                        variant: 'destructive',
                        title: 'Error',
                        description: 'Failed to generate learning content.',
                    });
                })
                .finally(() => {
                    setIsLoading(false);
                });
        }
    }, [topic, toast]);

    const handleAnswerChange = (questionIndex: number, answer: string) => {
        setSelectedAnswers(prev => ({...prev, [questionIndex]: answer}));
    };

    const handleGenerateVideo = async () => {
        if (!content?.explanation) return;
        setIsVideoGenerating(true);
        setVideoUrl(null);
        try {
            const result = await generateVideo({ prompt: `Create a short, engaging animated video for students about ${topic}. The key points are: ${content.explanation.substring(0, 500)}` });
            
            if (result.videoDataUri) {
                setVideoUrl(result.videoDataUri);
                toast({
                    title: 'Video Ready!',
                    description: 'Your animated video has been generated.',
                });
            } else {
                 toast({
                    variant: 'destructive',
                    title: 'Video Generation Failed',
                    description: 'This feature requires a billing-enabled Google Cloud account. Please check your project setup.',
                    duration: 8000,
                 });
            }
        } catch (err) {
             console.error("Failed to generate video:", err);
             toast({
                variant: 'destructive',
                title: 'Video Generation Failed',
                description: 'An unexpected error occurred while creating the video.',
             });
        } finally {
            setIsVideoGenerating(false);
        }
    }

    const checkAnswer = (questionIndex: number) => {
        if (!content) return;
        const question = content.quiz[questionIndex];
        const selectedAnswer = selectedAnswers[questionIndex];
        
        if (selectedAnswer === question.correctAnswer) {
            setQuizStatus(prev => ({...prev, [questionIndex]: 'correct'}));
             toast({
                title: "Correct!",
                description: "Great job!",
                duration: 2000,
             });
        } else {
            setQuizStatus(prev => ({...prev, [questionIndex]: 'incorrect'}));
            toast({
                variant: 'destructive',
                title: "Not quite...",
                description: "Try again or check the explanation.",
                duration: 3000,
            });
        }
    };
    
    const formattedExplanation = useMemo(() => {
        if (!content?.explanation) return null;
        return content.explanation.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-base/loose text-foreground/80 mb-4">{paragraph}</p>
        ));
    }, [content?.explanation]);

    if (!topic) {
        return null;
    }

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <h2 className="text-2xl font-semibold">Generating Learning Module...</h2>
                <p className="text-muted-foreground">Our AI is creating a custom lesson about '{topic}' just for you!</p>
            </div>
        )
    }

    if (error) {
        return <p className="text-destructive text-center">{error}</p>
    }

    if (!content) {
        return null;
    }

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-bold text-primary flex items-center gap-2">
                        <Sparkles className="w-6 h-6" />
                        Let's Learn About: {topic}
                    </CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        {formattedExplanation}
                    </div>
                     <div className="relative aspect-video rounded-lg overflow-hidden">
                       <Image 
                           src={content.imageUrl}
                           alt={`An image related to ${topic}`}
                           fill
                           className="object-cover"
                           data-ai-hint={content.imageHint}
                           unoptimized // Required for data URIs
                       />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Video /> Animated Video</CardTitle>
                    <CardDescription>Watch a short, AI-generated video about this topic.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isVideoGenerating ? (
                        <div className="flex items-center justify-center flex-col gap-2 h-48 bg-muted/50 rounded-lg">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            <p className="text-muted-foreground">Generating your video... This can take a minute.</p>
                        </div>
                    ) : videoUrl ? (
                         <div className="aspect-video bg-muted/50 rounded-lg">
                           <video src={videoUrl} controls className="w-full h-full rounded-lg" />
                         </div>
                    ) : (
                         <div className="flex items-center justify-center flex-col gap-2 h-48 bg-muted/50 rounded-lg">
                            <p className="text-muted-foreground text-center">Click the button to generate an animated video.</p>
                         </div>
                    )}
                </CardContent>
                <CardFooter>
                    <Button onClick={handleGenerateVideo} disabled={isVideoGenerating}>
                        {isVideoGenerating ? <Loader2 className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                        {videoUrl ? 'Re-generate Video' : 'Generate Video'}
                    </Button>
                </CardFooter>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Gamepad2 /> Eco-Game: {content.game.title}</CardTitle>
                        <CardDescription>{content.game.description}</CardDescription>
                </CardHeader>
                <CardContent>
                   <SortingGame gameData={content.game} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl font-bold flex items-center gap-2"><PartyPopper /> Knowledge Check!</CardTitle>
                    <CardDescription>Test what you've learned with this quick quiz.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {content.quiz.map((q, i) => (
                        <div key={i} className="space-y-4 p-4 border rounded-lg">
                           <p className="font-semibold">Question {i + 1}: {q.question}</p>
                           <RadioGroup onValueChange={(value) => handleAnswerChange(i, value)} value={selectedAnswers[i]} disabled={quizStatus[i] === 'correct'}>
                               {q.options.map((opt, j) => (
                                   <div key={j} className="flex items-center space-x-2">
                                       <RadioGroupItem value={opt} id={`q${i}-opt${j}`} />
                                       <label htmlFor={`q${i}-opt${j}`}>{opt}</label>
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
                                       <p className="text-sm">{q.explanation}</p>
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
        </div>
    );
}
