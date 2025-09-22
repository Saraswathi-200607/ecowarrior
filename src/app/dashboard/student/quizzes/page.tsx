'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/app-context";
import { ArrowRight, BookOpen, Recycle, Leaf, Droplet, Wind, Sun, Trash2 } from "lucide-react";
import Link from "next/link";
import type { TranslationKeys } from "@/lib/locales/en.json";

type QuizTopic = {
  titleKey: TranslationKeys;
  descriptionKey: TranslationKeys;
  icon: React.ElementType;
  learnTopic: string;
};

const quizTopics: QuizTopic[] = [
  {
    titleKey: "quiz_topic_climate_change_title",
    descriptionKey: "quiz_topic_climate_change_desc",
    icon: Wind,
    learnTopic: "climate change",
  },
  {
    titleKey: "quiz_topic_recycling_waste_title",
    descriptionKey: "quiz_topic_recycling_waste_desc",
    icon: Recycle,
    learnTopic: "recycling and waste",
  },
  {
    titleKey: "quiz_topic_renewable_energy_title",
    descriptionKey: "quiz_topic_renewable_energy_desc",
    icon: Sun,
    learnTopic: "renewable energy",
  },
  {
    titleKey: "quiz_topic_deforestation_title",
    descriptionKey: "quiz_topic_deforestation_desc",
    icon: Leaf,
    learnTopic: "deforestation",
  },
  {
    titleKey: "quiz_topic_water_conservation_title",
    descriptionKey: "quiz_topic_water_conservation_desc",
    icon: Droplet,
    learnTopic: "water conservation",
  },
  {
    titleKey: "quiz_topic_plastic_pollution_title",
    descriptionKey: "quiz_topic_plastic_pollution_desc",
    icon: Trash2,
    learnTopic: "plastic pollution",
  },
];


export default function StudentQuizzesPage() {
    const { t } = useApp();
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
                {quizTopics.map((topic) => (
                    <Card key={topic.learnTopic} className="flex flex-col hover:shadow-lg transition-shadow">
                        <CardHeader className="flex-row items-center gap-4 space-y-0">
                            <div className="p-3 bg-muted rounded-full">
                                <topic.icon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">{t(topic.titleKey)}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                             <p className="text-muted-foreground text-sm">{t(topic.descriptionKey)}</p>
                        </CardContent>
                        <div className="p-6 pt-0">
                             <Button asChild className="w-full">
                                <Link href={`/dashboard/student/learn?q=${encodeURIComponent(topic.learnTopic)}`}>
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
