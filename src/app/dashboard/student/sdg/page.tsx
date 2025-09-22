'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/context/app-context";
import { Target, Globe, Heart, Leaf, Lightbulb, Droplets, Zap, Building } from "lucide-react";
import Image from "next/image";

const goals = [
  { id: 1, title: 'No Poverty', icon: Globe },
  { id: 6, title: 'Clean Water and Sanitation', icon: Droplets },
  { id: 7, title: 'Affordable and Clean Energy', icon: Zap },
  { id: 11, title: 'Sustainable Cities and Communities', icon: Building },
  { id: 12, title: 'Responsible Consumption and Production', icon: Heart },
  { id: 13, title: 'Climate Action', icon: Globe },
  { id: 14, title: 'Life Below Water', icon: Droplets },
  { id: 15, title: 'Life on Land', icon: Leaf },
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
          <CardTitle>Focus Goals for Eco Journey</CardTitle>
          <CardDescription>We focus on the SDGs most directly related to environmental action.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {goals.map((goal) => (
            <Card key={goal.id} className="text-center p-4 flex flex-col items-center justify-center hover:bg-accent/20 transition-colors">
              <goal.icon className="h-10 w-10 text-accent mb-3" />
              <p className="font-semibold text-sm">Goal {goal.id}</p>
              <p className="text-xs text-muted-foreground">{goal.title}</p>
            </Card>
          ))}
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
            <CardTitle>What are the SDGs?</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row items-center gap-6">
            <div className="md:w-2/3 space-y-4">
                 <p className="text-base text-muted-foreground">
                    The Sustainable Development Goals (SDGs), also known as the Global Goals, were adopted by the United Nations in 2015 as a universal call to action to end poverty, protect the planet, and ensure that by 2030 all people enjoy peace and prosperity.
                </p>
                <p className="text-base text-muted-foreground">
                    The 17 SDGs are integrated—they recognize that action in one area will affect outcomes in others, and that development must balance social, economic and environmental sustainability. Through the pledge to Leave No One Behind, countries have committed to fast-track progress for those furthest behind first.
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
