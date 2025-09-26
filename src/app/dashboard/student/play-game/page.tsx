
'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SortingGame } from '@/components/dashboard/student/sorting-game';
import { games } from '@/lib/games-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/context/app-context';
import { Gamepad2, Loader2, Wrench } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { RiverRescueGame } from '@/components/dashboard/student/river-rescue-game';
import { EcoCrosswordGame } from '@/components/dashboard/student/eco-crossword-game';
import { EcoMatchGame } from '@/components/dashboard/student/eco-match-game';
import { ForestGuardianGame } from '@/components/dashboard/student/forest-guardian-game';

function PlayGameContent() {
    const { t } = useApp();
    const searchParams = useSearchParams();
    const gameId = searchParams.get('id');

    const game = games.find(g => g.id === gameId);

    if (!game) {
        return (
             <div className="text-center">
                <h2 className="text-2xl font-semibold mb-2">Game Not Found</h2>
                <p className="text-muted-foreground mb-4">The game you are looking for does not exist.</p>
                <Button asChild>
                    <Link href="/dashboard/student/games">Back to Games</Link>
                </Button>
            </div>
        )
    }

    const renderGame = () => {
      switch(game.id) {
        case 'river-rescue':
          return <RiverRescueGame />;
        case 'eco-crossword':
            if (game.data && 'grid' in game.data) {
                return <EcoCrosswordGame gameData={game.data} />;
            }
            break;
        case 'eco-match':
            return <EcoMatchGame />;
        case 'forest-guardian':
            return <ForestGuardianGame />;
        case 'waste-sorting':
        case 'policy-simulator':
        case 'ecosystem-balance':
          if (game.data && 'categories' in game.data) {
            return <SortingGame gameData={game.data} />;
          }
          break;
        default:
          return (
             <Card>
                <CardHeader>
                    <CardTitle>Coming Soon!</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center text-center p-8">
                    <Wrench className="h-16 w-16 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-6">
                        This game is under construction. Check back soon for a new way to play!
                    </p>
                    <Button asChild>
                       <Link href="/dashboard/student/games">Back to Games</Link>
                    </Button>
                </CardContent>
            </Card>
          );
      }
    }

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
                    <Gamepad2 className="w-10 h-10" />
                    {t(game.titleKey)}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    {t(game.descriptionKey)}
                </p>
            </div>
            
            <Card>
                <CardContent className="p-0 sm:p-6 flex justify-center">
                    {renderGame()}
                </CardContent>
            </Card>
        </div>
    );
}


export default function PlayGamePage() {
    return (
        <Suspense fallback={
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        }>
            <PlayGameContent />
        </Suspense>
    )
}
