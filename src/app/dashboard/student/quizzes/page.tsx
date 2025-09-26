
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/app-context";
import { ArrowRight, BookOpen, Recycle, Leaf, Droplet, Wind, Sun, Trash2, Globe, Scale, Lightbulb as InnovationIcon } from "lucide-react";
import Link from "next/link";
import type { TranslationKeys } from "@/lib/locales/en.json";
import { Badge } from "@/components/ui/badge";

type QuizTopic = {
  titleKey: TranslationKeys;
  descriptionKey: TranslationKeys;
  icon: React.ElementType;
  learnTopic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
};

const quizTopics: QuizTopic[] = [
  {
    titleKey: "quiz_topic_recycling_waste_title",
    descriptionKey: "quiz_topic_recycling_waste_desc",
    icon: Recycle,
    learnTopic: "recycling and waste",
    difficulty: "Beginner",
  },
  {
    titleKey: "quiz_topic_water_conservation_title",
    descriptionKey: "quiz_topic_water_conservation_desc",
    icon: Droplet,
    learnTopic: "water conservation",
    difficulty: "Beginner",
  },
  {
    titleKey: "quiz_topic_deforestation_title",
    descriptionKey: "quiz_topic_deforestation_desc",
    icon: Leaf,
    learnTopic: "deforestation",
    difficulty: "Beginner",
  },
  {
    titleKey: "quiz_topic_climate_change_title",
    descriptionKey: "quiz_topic_climate_change_desc",
    icon: Wind,
    learnTopic: "climate change",
    difficulty: "Intermediate",
  },
  {
    titleKey: "quiz_topic_renewable_energy_title",
    descriptionKey: "quiz_topic_renewable_energy_desc",
    icon: Sun,
    learnTopic: "renewable energy",
    difficulty: "Intermediate",
  },
  {
    titleKey: "quiz_topic_biodiversity_title",
    descriptionKey: "quiz_topic_biodiversity_desc",
    icon: Globe,
    learnTopic: "biodiversity",
    difficulty: "Intermediate",
  },
  {
    titleKey: "quiz_topic_env_policies_title",
    descriptionKey: "quiz_topic_env_policies_desc",
    icon: Scale,
    learnTopic: "environmental policies",
    difficulty: "Advanced",
  },
  {
    titleKey: "quiz_topic_sustainable_innovation_title",
    descriptionKey: "quiz_topic_sustainable_innovation_desc",
    icon: InnovationIcon,
    learnTopic: "sustainable innovation",
    difficulty: "Advanced",
  },
  {
    titleKey: "quiz_topic_plastic_pollution_title",
    descriptionKey: "quiz_topic_plastic_pollution_desc",
    icon: Trash2,
    learnTopic: "plastic pollution",
    difficulty: "Advanced",
  },
];


export default function StudentQuizzesPage() {
    const { t } = useApp();
    
    const sortedQuizzes = [...quizTopics].sort((a, b) => {
        const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
    });

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
                    <BookOpen className="w-10 h-10" />
                    AI Quiz Challenge
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    {t('quiz_page_subtitle')}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedQuizzes.map((topic) => (
                    <Card key={topic.learnTopic} className="flex flex-col hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex justify-between items-center">
                               <CardTitle className="text-xl">{t(topic.titleKey)}</CardTitle>
                               <Badge 
                                variant={topic.difficulty === 'Advanced' ? 'destructive' : topic.difficulty === 'Intermediate' ? 'default' : 'secondary'}
                                className={topic.difficulty === 'Intermediate' ? 'bg-amber-500 text-white' : ''}
                               >
                                {topic.difficulty}
                               </Badge>
                            </div>
                            <CardDescription className="flex items-center gap-4 pt-2">
                                <div className="p-3 bg-muted rounded-full">
                                    <topic.icon className="h-6 w-6 text-primary" />
                                </div>
                                <p className="text-muted-foreground text-sm flex-1">{t(topic.descriptionKey)}</p>
                           </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow" />
                        <div className="p-6 pt-0">
                             <Button asChild className="w-full">
                                <Link href={`/dashboard/student/take-quiz?topic=${encodeURIComponent(topic.learnTopic)}`}>
                                    Start Quiz <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
