'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useApp } from "@/context/app-context";
import { Target, Globe } from "lucide-react";
import { useState } from "react";

type Goal = {
  id: number;
  title: string;
  description: string;
  longDescription: string;
};

const goals: Goal[] = [
  {
    id: 1,
    title: 'No Poverty',
    description: 'End poverty in all its forms everywhere.',
    longDescription: 'Goal 1 is about ending poverty in all its forms everywhere. This includes eradicating extreme poverty, ensuring everyone has equal rights to economic resources, and building resilience to climate-related extreme events.',
  },
  {
    id: 2,
    title: 'Zero Hunger',
    description: 'End hunger, achieve food security and improved nutrition and promote sustainable agriculture.',
    longDescription: 'Goal 2 aims to end hunger and ensure access by all people to safe, nutritious and sufficient food all year round. It also focuses on promoting sustainable agriculture to support small-scale farmers.',
  },
  {
    id: 3,
    title: 'Good Health and Well-being',
    description: 'Ensure healthy lives and promote well-being for all at all ages.',
    longDescription: 'Goal 3 aims to ensure healthy lives and promote well-being for all. This includes reducing child mortality, fighting communicable diseases, and ensuring universal access to healthcare.',
  },
  {
    id: 4,
    title: 'Quality Education',
    description: 'Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.',
    longDescription: 'Goal 4 focuses on ensuring that all children have access to free, equitable, and quality primary and secondary education. It also aims to provide equal access to affordable vocational training.',
  },
  {
    id: 5,
    title: 'Gender Equality',
    description: 'Achieve gender equality and empower all women and girls.',
    longDescription: 'Goal 5 is about achieving gender equality by ending all forms of discrimination, violence, and any harmful practices against women and girls. It also aims to ensure full participation in leadership and decision-making.',
  },
  {
    id: 6,
    title: 'Clean Water and Sanitation',
    description: 'Ensure availability and sustainable management of water and sanitation for all.',
    longDescription: 'Goal 6 aims to ensure everyone has access to safe and affordable drinking water, sanitation, and hygiene. It also involves improving water quality by reducing pollution and protecting water-related ecosystems.',
  },
  {
    id: 7,
    title: 'Affordable and Clean Energy',
    description: 'Ensure access to affordable, reliable, sustainable and modern energy for all.',
    longDescription: 'Goal 7 focuses on ensuring access to affordable, reliable, and modern energy. It promotes increasing the share of renewable energy in the global energy mix and improving energy efficiency.',
  },
  {
    id: 8,
    title: 'Decent Work & Economic Growth',
    description: 'Promote sustained, inclusive and sustainable economic growth, full and productive employment and decent work for all.',
    longDescription: 'Goal 8 is about promoting inclusive and sustainable economic growth, employment and decent work for all. It aims to achieve higher levels of economic productivity through diversification and innovation.',
  },
  {
    id: 9,
    title: 'Industry, Innovation & Infrastructure',
    description: 'Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation.',
    longDescription: 'Goal 9 aims to build resilient infrastructure, promote sustainable industrialization and foster innovation. It focuses on developing quality, reliable, and sustainable infrastructure to support economic development.',
  },
  {
    id: 10,
    title: 'Reduced Inequalities',
    description: 'Reduce inequality within and among countries.',
    longDescription: 'Goal 10 calls for reducing inequalities in income as well as those based on age, sex, disability, race, ethnicity, origin, religion or economic or other status within a country. It also addresses inequalities among countries.',
  },
  {
    id: 11,
    title: 'Sustainable Cities',
    description: 'Make cities and human settlements inclusive, safe, resilient and sustainable.',
    longDescription: 'Goal 11 is about making cities inclusive, safe, resilient, and sustainable. This includes providing access to safe and affordable housing, upgrading slums, and investing in public transport.',
  },
  {
    id: 12,
    title: 'Responsible Consumption',
    description: 'Ensure sustainable consumption and production patterns.',
    longDescription: 'Goal 12 aims to promote resource and energy efficiency, sustainable infrastructure, and providing access to basic services. It encourages reducing waste and moving towards a circular economy.',
  },
  {
    id: 13,
    title: 'Climate Action',
    description: 'Take urgent action to combat climate change and its impacts.',
    longDescription: 'Goal 13 calls for urgent action to combat climate change. This involves strengthening resilience to climate-related hazards and integrating climate change measures into national policies.',
  },
  {
    id: 14,
    title: 'Life Below Water',
    description: 'Conserve and sustainably use the oceans, seas and marine resources.',
    longDescription: 'Goal 14 is about conserving and sustainably using the oceans, seas, and marine resources. It aims to prevent marine pollution, protect marine ecosystems, and end overfishing.',
  },
  {
    id: 15,
    title: 'Life on Land',
    description: 'Protect, restore and promote sustainable use of terrestrial ecosystems.',
    longDescription: 'Goal 15 aims to protect, restore, and promote the sustainable use of terrestrial ecosystems. This includes sustainably managing forests, combating desertification, and halting biodiversity loss.',
  },
  {
    id: 16,
    title: 'Peace, Justice & Strong Institutions',
    description: 'Promote peaceful and inclusive societies for sustainable development, provide access to justice for all and build effective, accountable and inclusive institutions at all levels.',
    longDescription: 'Goal 16 is about promoting peaceful and inclusive societies. It aims to significantly reduce all forms of violence, end abuse and trafficking of children, and promote the rule of law at the national and international levels.',
  },
  {
    id: 17,
    title: 'Partnerships for the Goals',
    description: 'Strengthen the means of implementation and revitalize the global partnership for sustainable development.',
    longDescription: 'Goal 17 aims to strengthen the means of implementation and revitalize the Global Partnership for Sustainable Development. It encourages and promotes effective public, public-private and civil society partnerships.',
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
          <CardTitle>All 17 Sustainable Development Goals</CardTitle>
          <CardDescription>Click on any goal to learn more about it.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {goals.map((goal) => (
            <Card 
              key={goal.id} 
              className="text-center p-4 flex flex-col items-center justify-center hover:shadow-lg transition-shadow cursor-pointer aspect-square"
              onClick={() => setSelectedGoal(goal)}
            >
               <div className="p-3 bg-muted rounded-full mb-3">
                 <Globe className="h-8 w-8 text-primary"/>
               </div>
               <div className="p-2">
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
            <div className="space-y-4">
                 <p className="text-base text-muted-foreground">
                    {t('sdg_what_are_sdgs_p1')}
                </p>
                <p className="text-base text-muted-foreground">
                    {t('sdg_what_are_sdgs_p2')}
                </p>
            </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedGoal} onOpenChange={() => setSelectedGoal(null)}>
        <DialogContent className="sm:max-w-lg">
          {selectedGoal && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-primary">Goal {selectedGoal.id}: {selectedGoal.title}</DialogTitle>
                <DialogDescription>{selectedGoal.description}</DialogDescription>
              </DialogHeader>
              <div className="mt-4 text-muted-foreground max-h-[60vh] overflow-y-auto pr-4">
                <p>{selectedGoal.longDescription}</p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
