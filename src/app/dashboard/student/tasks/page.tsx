'use client';

import { TaskSubmissionForm } from "@/components/dashboard/student/task-submission-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/context/app-context";
import { CheckCircle2 } from "lucide-react";

type Task = { 
    titleKey: "task_waste_audit_title" | "task_plant_sapling_title" | "task_diy_filter_title" | "task_energy_saver_title" | "task_community_cleanup_title" | "task_compost_pit_title" | "task_reduce_plastic_title" | "task_sustainable_transport_title";
    descriptionKey: "task_waste_audit_desc" | "task_plant_sapling_desc" | "task_diy_filter_desc" | "task_energy_saver_desc" | "task_community_cleanup_desc" | "task_compost_pit_desc" | "task_reduce_plastic_desc" | "task_sustainable_transport_desc";
    points: number;
    completed: boolean;
};

const tasks: Task[] = [
    { titleKey: "task_waste_audit_title", descriptionKey: "task_waste_audit_desc", points: 100, completed: true },
    { titleKey: "task_plant_sapling_title", descriptionKey: "task_plant_sapling_desc", points: 150, completed: true },
    { titleKey: "task_diy_filter_title", descriptionKey: "task_diy_filter_desc", points: 75, completed: false },
    { titleKey: "task_energy_saver_title", descriptionKey: "task_energy_saver_desc", points: 200, completed: false },
    { titleKey: "task_community_cleanup_title", descriptionKey: "task_community_cleanup_desc", points: 250, completed: false },
    { titleKey: "task_compost_pit_title", descriptionKey: "task_compost_pit_desc", points: 180, completed: false },
    { titleKey: "task_reduce_plastic_title", descriptionKey: "task_reduce_plastic_desc", points: 120, completed: false },
    { titleKey: "task_sustainable_transport_title", descriptionKey: "task_sustainable_transport_desc", points: 90, completed: false },
];

export default function StudentTasksPage() {
    const { t } = useApp();
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">{t('tasks_title')}</h1>
            <div className="grid gap-6 md:grid-cols-2">
                {tasks.map((task) => (
                    <Card key={task.titleKey} className={task.completed ? "border-green-500 bg-green-50" : ""}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle>{t(task.titleKey)}</CardTitle>
                                    <CardDescription>{task.points} {t('tasks_eco_points')}</CardDescription>
                                </div>
                                {task.completed && <CheckCircle2 className="h-6 w-6 text-green-600" />}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{t(task.descriptionKey)}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
            
            <TaskSubmissionForm />
        </div>
    )
}
