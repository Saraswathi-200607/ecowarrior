'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/context/app-context";
import { events } from "@/lib/events-data";
import { CalendarHeart, CalendarIcon } from "lucide-react";
import { format } from "date-fns";

export default function StudentEventsPage() {
    const { t } = useApp();

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
                    <CalendarHeart className="w-10 h-10" />
                    {t('nav_student_events')}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    {t('events_page_subtitle')}
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                    <Card key={event.name} className="flex flex-col">
                        <CardHeader>
                            <CardTitle>{event.name}</CardTitle>
                            <CardDescription className="flex items-center gap-2 pt-1">
                                <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                                {format(new Date(event.date), "MMMM d, yyyy")}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground">{event.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
