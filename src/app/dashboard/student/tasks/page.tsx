'use client';

import { useState } from 'react';
import { TaskSubmissionForm } from "@/components/dashboard/student/task-submission-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { useApp } from "@/context/app-context";
import { CheckCircle2, Lightbulb, Check } from "lucide-react";
import Link from 'next/link';

type Task = { 
    titleKey: "task_waste_audit_title" | "task_plant_sapling_title" | "task_diy_filter_title" | "task_energy_saver_title" | "task_community_cleanup_title" | "task_compost_pit_title" | "task_reduce_plastic_title" | "task_sustainable_transport_title";
    descriptionKey: "task_waste_audit_desc" | "task_plant_sapling_desc" | "task_diy_filter_desc" | "task_energy_saver_desc" | "task_community_cleanup_desc" | "task_compost_pit_desc" | "task_reduce_plastic_desc" | "task_sustainable_transport_desc";
    points: number;
    completed: boolean;
    learnTopic: string;
};

const tasks: Task[] = [
    { titleKey: "task_waste_audit_title", descriptionKey: "task_waste_audit_desc", points: 100, completed: true, learnTopic: "waste management" },
    { titleKey: "task_plant_sapling_title", descriptionKey: "task_plant_sapling_desc", points: 150, completed: true, learnTopic: "importance of trees" },
    { titleKey: "task_diy_filter_title", descriptionKey: "task_diy_filter_desc", points: 75, completed: false, learnTopic: "water pollution" },
    { titleKey: "task_energy_saver_title", descriptionKey: "task_energy_saver_desc", points: 200, completed: false, learnTopic: "renewable energy" },
    { titleKey: "task_community_cleanup_title", descriptionKey: "task_community_cleanup_desc", points: 250, completed: false, learnTopic: "community action for environment" },
    { titleKey: "task_compost_pit_title", descriptionKey: "task_compost_pit_desc", points: 180, completed: false, learnTopic: "composting" },
    { titleKey: "task_reduce_plastic_title", descriptionKey: "task_reduce_plastic_desc", points: 120, completed: false, learnTopic: "plastic pollution" },
    { titleKey: "task_sustainable_transport_title", descriptionKey: "task_sustainable_transport_desc", points: 90, completed: false, learnTopic: "sustainable transport" },
];

export default function StudentTasksPage() {
    const { t } = useApp();
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">{t('tasks_title')}</h1>
            <div className="grid gap-6 md:grid-cols-2">
                {tasks.map((task) => (
                    <Card key={task.titleKey} className={`flex flex-col ${task.completed ? "border-green-500 bg-green-50/50" : ""}`}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <CardTitle>{t(task.titleKey)}</CardTitle>
                                {task.completed && <CheckCircle2 className="h-6 w-6 text-green-600" />}
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-4">
                            <p className="text-muted-foreground">{t(task.descriptionKey)}</p>
                             <div className="font-bold text-primary">{task.points} {t('tasks_eco_points')}</div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                            <Button variant="outline" asChild>
                                <Link href={`/dashboard/student/learn?q=${encodeURIComponent(task.learnTopic)}`}>
                                    <Lightbulb className="mr-2 h-4 w-4" />
                                    Learn More
                                </Link>
                            </Button>
                            <Button onClick={() => setSelectedTask(task)} disabled={task.completed}>
                                <Check className="mr-2 h-4 w-4" />
                                {task.completed ? 'Completed' : 'Complete Task'}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
            
            {selectedTask && (
                <TaskSubmissionForm 
                    taskTitle={t(selectedTask.titleKey)}
                    isOpen={!!selectedTask}
                    onClose={() => setSelectedTask(null)}
                />
            )}
        </div>
    )
}
