'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SortingGame } from "@/components/dashboard/student/sorting-game";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { games } from "@/lib/games-data";
import { useApp } from "@/context/app-context";
import { Gamepad2 } from "lucide-react";

export default function StudentGamesPage() {
  const { t } = useApp();

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        <Gamepad2 className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">{t('games_title')}</h1>
      </div>
      
      <Card>
        <CardContent className="p-6">
          <Tabs defaultValue={games[0].id}>
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              {games.map((game) => (
                <TabsTrigger key={game.id} value={game.id}>{t(game.titleKey)}</TabsTrigger>
              ))}
            </TabsList>
            {games.map((game) => (
               <TabsContent key={game.id} value={game.id}>
                 <Card className="mt-4">
                  <CardHeader>
                    <CardTitle>{t(game.titleKey)}</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-muted-foreground mb-4">{t(game.descriptionKey)}</p>
                      <SortingGame gameData={game.data} />
                  </CardContent>
                 </Card>
               </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
