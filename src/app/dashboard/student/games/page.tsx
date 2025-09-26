
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { games } from "@/lib/games-data";
import { useApp } from "@/context/app-context";
import { ArrowRight, Gamepad2, Recycle, Leaf, Droplet, Wind, Sun, Scale, Sprout, Users, Building, Wrench, LayoutGrid, Puzzle, Shield } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const iconMap: Record<string, React.ElementType> = {
    "waste-sorting": Recycle,
    "energy-sources": Sun,
    "animal-habitats": Leaf,
    "water-usage": Droplet,
    "recycling-actions": Wind,
    "community-actions": Users,
    "policy-simulator": Scale,
    "ecosystem-balance": Sprout,
    "sustainability-city": Building,
    "recycle-bot-workshop": Wrench,
    "river-rescue": Droplet,
    "eco-match": LayoutGrid,
    "eco-crossword": Puzzle,
    "forest-guardian": Shield,
};

export default function StudentGamesPage() {
  const { t } = useApp();

  const sortedGames = [...games].sort((a, b) => {
    const ageOrder: Record<string, number> = { '5-12': 1, '13-18': 2, '18-24': 3 };
    return ageOrder[a.ageGroup] - ageOrder[b.ageGroup];
  });

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Gamepad2 className="w-10 h-10" />
          {t('games_title')}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {t('games_page_subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedGames.map((game) => {
            const Icon = iconMap[game.id] || Gamepad2;
            return (
              <Card key={game.id} className="flex flex-col hover:shadow-lg transition-shadow">
                  <CardHeader>
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-xl">{t(game.titleKey)}</CardTitle>
                        <Badge variant="secondary">{game.ageGroup}</Badge>
                      </div>
                      <CardDescription className="flex items-center gap-4 pt-2">
                         <div className="p-3 bg-muted rounded-full">
                            <Icon className="h-6 w-6 text-primary" />
                         </div>
                         <p className="text-muted-foreground text-sm flex-1">{t(game.descriptionKey)}</p>
                      </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow" />
                  <div className="p-6 pt-0">
                        <Button asChild className="w-full">
                          <Link href={`/dashboard/student/play-game?id=${game.id}`}>
                              {t('play_game_button')} <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                      </Button>
                  </div>
              </Card>
            )
        })}
      </div>
    </div>
  );
}
