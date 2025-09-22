'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SortingGame } from '@/components/dashboard/student/sorting-game';
import { games } from '@/lib/games-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/context/app-context';
import { Gamepad2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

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
                <CardContent className="p-6">
                    <SortingGame gameData={game.data} />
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
