'use client';

import { Card } from "@/components/ui/card";
import { useApp } from "@/context/app-context";
import { Award } from "lucide-react";

type BadgeKey = "badge_recycler" | "badge_tree_planter" | "badge_water_saver" | "badge_energy_hero" | "badge_waste_warrior";

const badges: BadgeKey[] = [
    "badge_recycler",
    "badge_tree_planter",
    "badge_water_saver",
    "badge_energy_hero",
    "badge_waste_warrior"
];

export default function StudentBadgesPage() {
  const { t } = useApp();

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">{t('badges_title')}</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {badges.map((badgeKey) => (
          <Card key={badgeKey} className="flex flex-col items-center justify-center p-6 text-center">
            <Award className="h-16 w-16 text-accent mb-4"/>
            <h3 className="font-semibold">{t(badgeKey)}</h3>
          </Card>
        ))}
         <Card className="flex flex-col items-center justify-center p-6 text-center opacity-50">
            <Award className="h-16 w-16 text-muted-foreground mb-4"/>
            <h3 className="font-semibold text-muted-foreground">{t('badge_locked')}</h3>
          </Card>
      </div>
    </div>
  );
}
