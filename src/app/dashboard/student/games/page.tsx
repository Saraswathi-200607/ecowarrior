'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { games } from "@/lib/games-data";
import { useApp } from "@/context/app-context";
import { ArrowRight, Gamepad2, Recycle, Leaf, Droplet, Wind, Sun, Trash2, Users } from "lucide-react";
import Link from "next/link";
import type { TranslationKeys } from "@/lib/locales/en.json";

const iconMap: Record<string, React.ElementType> = {
    "waste-sorting": Recycle,
    "energy-sources": Sun,
    "animal-habitats": Leaf,
    "water-usage": Droplet,
    "recycling-actions": Wind,
    "community-actions": Users,
};

export default function StudentGamesPage() {
  const { t } = useApp();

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
        {games.map((game) => {
            const Icon = iconMap[game.id] || Gamepad2;
            return (
              <Card key={game.id} className="flex flex-col hover:shadow-lg transition-shadow">
                  <CardHeader className="flex-row items-center gap-4 space-y-0">
                      <div className="p-3 bg-muted rounded-full">
                          <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                          <CardTitle className="text-xl">{t(game.titleKey)}</CardTitle>
                      </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                        <p className="text-muted-foreground text-sm">{t(game.descriptionKey)}</p>
                  </CardContent>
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
