'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useApp } from "@/context/app-context";
import { Target } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Goal = {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  imageHint: string;
};

const goals: Goal[] = [
  { 
    id: 1, 
    title: 'No Poverty', 
    description: 'End poverty in all its forms everywhere.',
    longDescription: 'Goal 1 is about ending poverty in all its forms everywhere. This includes eradicating extreme poverty, ensuring everyone has equal rights to economic resources, and building resilience to climate-related extreme events.',
    imageUrl: 'https://picsum.photos/seed/sdg-poverty/200/200', 
    imageHint: "helping poor" 
  },
  { 
    id: 6, 
    title: 'Clean Water and Sanitation', 
    description: 'Ensure availability and sustainable management of water and sanitation for all.',
    longDescription: 'Goal 6 aims to ensure everyone has access to safe and affordable drinking water, sanitation, and hygiene. It also involves improving water quality by reducing pollution and protecting water-related ecosystems.',
    imageUrl: 'https://picsum.photos/seed/sdg-water/200/200', 
    imageHint: "clean water tap" 
  },
  { 
    id: 7, 
    title: 'Affordable and Clean Energy', 
    description: 'Ensure access to affordable, reliable, sustainable and modern energy for all.',
    longDescription: 'Goal 7 focuses on ensuring access to affordable, reliable, and modern energy. It promotes increasing the share of renewable energy in the global energy mix and improving energy efficiency.',
    imageUrl: 'https://picsum.photos/seed/sdg-energy/200/200', 
    imageHint: "wind turbines" 
  },
  { 
    id: 11, 
    title: 'Sustainable Cities', 
    description: 'Make cities and human settlements inclusive, safe, resilient and sustainable.',
    longDescription: 'Goal 11 is about making cities inclusive, safe, resilient, and sustainable. This includes providing access to safe and affordable housing, upgrading slums, and investing in public transport.',
    imageUrl: 'https://picsum.photos/seed/sdg-cities/200/200', 
    imageHint: "green city" 
  },
  { 
    id: 12, 
    title: 'Responsible Consumption', 
    description: 'Ensure sustainable consumption and production patterns.',
    longDescription: 'Goal 12 aims to promote resource and energy efficiency, sustainable infrastructure, and providing access to basic services. It encourages reducing waste and moving towards a circular economy.',
    imageUrl: 'https://picsum.photos/seed/sdg-consumption/200/200', 
    imageHint: "recycling logo" 
  },
  { 
    id: 13, 
    title: 'Climate Action', 
    description: 'Take urgent action to combat climate change and its impacts.',
    longDescription: 'Goal 13 calls for urgent action to combat climate change. This involves strengthening resilience to climate-related hazards and integrating climate change measures into national policies.',
    imageUrl: 'https://picsum.photos/seed/sdg-climate/200/200', 
    imageHint: "earth hour" 
  },
  { 
    id: 14, 
    title: 'Life Below Water', 
    description: 'Conserve and sustainably use the oceans, seas and marine resources.',
    longDescription: 'Goal 14 is about conserving and sustainably using the oceans, seas, and marine resources. It aims to prevent marine pollution, protect marine ecosystems, and end overfishing.',
    imageUrl: 'https://picsum.photos/seed/sdg-ocean/200/200', 
    imageHint: "sea turtle" 
  },
  { 
    id: 15, 
    title: 'Life on Land', 
    description: 'Protect, restore and promote sustainable use of terrestrial ecosystems.',
    longDescription: 'Goal 15 aims to protect, restore, and promote the sustainable use of terrestrial ecosystems. This includes sustainably managing forests, combating desertification, and halting biodiversity loss.',
    imageUrl: 'https://picsum.photos/seed/sdg-land/200/200', 
    imageHint: "amazon rainforest" 
  },
];

export default function SDGPage() {
  const { t } = useApp();
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);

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
            <Card 
              key={goal.id} 
              className="text-center p-0 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedGoal(goal)}
            >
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

      <Dialog open={!!selectedGoal} onOpenChange={() => setSelectedGoal(null)}>
        <DialogContent className="sm:max-w-lg">
          {selectedGoal && (
            <>
              <DialogHeader>
                <div className="relative h-40 w-full mb-4 rounded-lg overflow-hidden">
                    <Image 
                        src={selectedGoal.imageUrl.replace('200/200', '600/300')}
                        alt={selectedGoal.title}
                        fill
                        className="object-cover"
                        data-ai-hint={selectedGoal.imageHint}
                    />
                </div>
                <DialogTitle className="text-2xl text-primary">Goal {selectedGoal.id}: {selectedGoal.title}</DialogTitle>
                <DialogDescription>{selectedGoal.description}</DialogDescription>
              </DialogHeader>
              <div className="mt-4 text-muted-foreground">
                <p>{selectedGoal.longDescription}</p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
