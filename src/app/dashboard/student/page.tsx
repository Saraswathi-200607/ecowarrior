'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, BookCheck, Users, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { useApp } from "@/context/app-context";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";


const weeklyData = [
  { week: "Week 1", tasks: 3, points: 350 },
  { week: "Week 2", tasks: 5, points: 550 },
  { week: "Week 3", tasks: 2, points: 200 },
  { week: "Week 4", tasks: 4, points: 400 },
];

export default function StudentDashboardPage() {
  const { t } = useApp();

  return (
    <div className="space-y-8">
      <div className="rounded-xl bg-gradient-to-r from-green-100 via-yellow-50 to-blue-100 p-8 text-center md:text-left md:flex items-center justify-between shadow-inner-lg">
        <div>
            <h1 className="text-4xl font-bold text-primary font-headline">{t('student_dashboard_welcome')}</h1>
            <p className="mt-2 text-lg text-muted-foreground">{t('student_dashboard_subtitle')}</p>
        </div>
        <div className="mt-4 md:mt-0 text-center">
            <p className="text-sm font-semibold text-gray-600">{t('student_dashboard_eco_score')}</p>
            <p className="text-5xl font-bold text-accent-foreground drop-shadow-md" style={{color: "hsl(var(--accent))"}}>1,250</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('student_dashboard_completed_tasks_title')}</CardTitle>
            <BookCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">{t('student_dashboard_completed_tasks_subtitle')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('student_dashboard_badges_earned_title')}</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">{t('student_dashboard_badges_earned_subtitle')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('student_dashboard_class_rank_title')}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">#3</div>
            <p className="text-xs text-muted-foreground">{t('student_dashboard_class_rank_subtitle')}</p>
          </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('student_dashboard_weekly_progress_title')}</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">75%</div>
                <Progress value={75} className="mt-2 h-2" />
            </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>{t('student_dashboard_weekly_performance_title')}</CardTitle>
          <CardDescription>{t('student_dashboard_weekly_performance_desc')}</CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" orientation="left" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--primary))" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ 
                    backgroundColor: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "var(--radius)"
                }}
              />
              <Legend iconType="circle" />
              <Bar yAxisId="left" dataKey="tasks" name="Tasks Completed" fill="hsl(var(--secondary-foreground))" radius={[4, 4, 0, 0]} />
              <Bar yAxisId="right" dataKey="points" name="Points Obtained" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

       <Card>
          <CardHeader>
            <CardTitle>{t('student_dashboard_new_task_title')}</CardTitle>
            <CardDescription>{t('student_dashboard_new_task_desc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <p>{t('student_dashboard_new_task_text')}</p>
          </CardContent>
          <CardFooter>
            <Link href="/dashboard/student/tasks">
                <Button>{t('student_dashboard_new_task_button')}</Button>
            </Link>
          </CardFooter>
        </Card>
    </div>
  );
}
