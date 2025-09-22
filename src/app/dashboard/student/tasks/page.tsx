import { TaskSubmissionForm } from "@/components/dashboard/student/task-submission-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const tasks = [
    { title: "Home Waste Audit", description: "Sort your home waste for one day and upload a photo.", points: 100, completed: true },
    { title: "Plant a Sapling", description: "Plant a tree in your neighborhood and share a picture.", points: 150, completed: true },
    { title: "DIY Water Filter", description: "Create a water filter using household items.", points: 75, completed: false },
    { title: "Energy Saver Challenge", description: "Reduce your family's electricity usage for a week.", points: 200, completed: false },
]

export default function StudentTasksPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Your Tasks</h1>
            <div className="grid gap-6 md:grid-cols-2">
                {tasks.map((task) => (
                    <Card key={task.title} className={task.completed ? "border-green-500 bg-green-50" : ""}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle>{task.title}</CardTitle>
                                    <CardDescription>{task.points} Eco-Points</CardDescription>
                                </div>
                                {task.completed && <CheckCircle2 className="h-6 w-6 text-green-600" />}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{task.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
            
            <TaskSubmissionForm />
        </div>
    )
}
