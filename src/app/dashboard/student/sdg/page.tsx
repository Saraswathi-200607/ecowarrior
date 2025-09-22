'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/context/app-context";
import { Target } from "lucide-react";
import Image from "next/image";

const goals = [
  { id: 1, title: 'No Poverty', imageUrl: 'https://picsum.photos/seed/sdg1/200/200', imageHint: "community help" },
  { id: 6, title: 'Clean Water and Sanitation', imageUrl: 'https://picsum.photos/seed/sdg6/200/200', imageHint: "clean water" },
  { id: 7, title: 'Affordable and Clean Energy', imageUrl: 'https://picsum.photos/seed/sdg7/200/200', imageHint: "solar panels" },
  { id: 11, title: 'Sustainable Cities and Communities', imageUrl: 'https://picsum.photos/seed/sdg11/200/200', imageHint: "sustainable city" },
  { id: 12, title: 'Responsible Consumption and Production', imageUrl: 'https://picsum.photos/seed/sdg12/200/200', imageHint: "recycling bins" },
  { id: 13, title: 'Climate Action', imageUrl: 'https://picsum.photos/seed/sdg13/200/200', imageHint: "earth protest" },
  { id: 14, title: 'Life Below Water', imageUrl: 'https://picsum.photos/seed/sdg14/200/200', imageHint: "coral reef" },
  { id: 15, title: 'Life on Land', imageUrl: 'https://picsum.photos/seed/sdg15/200/200', imageHint: "forest trees" },
];

export default function SDGPage() {
  const { t } = useApp();

  return (
    <div className="space-y-8">
       <div className="text-center">
            <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
                <Target className="w-10 h-10" />
                {t('sdg_page_title')}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                {t('sdg_page_description')}
            </p>
        </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('sdg_focus_title')}</CardTitle>
          <CardDescription>{t('sdg_focus_desc')}</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {goals.map((goal) => (
            <Card key={goal.id} className="text-center p-0 overflow-hidden hover:shadow-lg transition-shadow">
               <div className="relative aspect-square">
                <Image 
                    src={goal.imageUrl}
                    alt={`SDG ${goal.id}: ${goal.title}`}
                    fill
                    className="object-cover"
                    data-ai-hint={goal.imageHint}
                />
               </div>
               <div className="p-3">
                <p className="font-semibold text-sm">Goal {goal.id}</p>
                <p className="text-xs text-muted-foreground">{goal.title}</p>
               </div>
            </Card>
          ))}
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
            <CardTitle>{t('sdg_what_are_sdgs_title')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row items-center gap-6">
            <div className="md:w-2/3 space-y-4">
                 <p className="text-base text-muted-foreground">
                    {t('sdg_what_are_sdgs_p1')}
                </p>
                <p className="text-base text-muted-foreground">
                    {t('sdg_what_are_sdgs_p2')}
                </p>
            </div>
            <div className="md:w-1/3">
                 <Image 
                    src="https://picsum.photos/seed/sdg/600/400" 
                    alt="SDG Color Wheel" 
                    width={600} 
                    height={400} 
                    className="rounded-lg object-cover"
                    data-ai-hint="sustainability goals"
                 />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
