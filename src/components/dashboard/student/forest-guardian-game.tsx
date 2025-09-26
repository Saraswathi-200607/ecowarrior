'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateGameEvent, GameMasterOutput } from '@/ai/flows/game-master-flow';
import { DollarSign, Loader2, Send, Sparkles, Trees, AlertTriangle } from 'lucide-react';

type GameState = {
  treesSaved: number;
  budget: number;
  loggerActivity: number;
  lastPlayerAction: string;
};

export function ForestGuardianGame() {
  const { toast } = useToast();
  const [gameState, setGameState] = useState<GameState>({
    treesSaved: 850,
    budget: 1500,
    loggerActivity: 7,
    lastPlayerAction: 'Initial game start.',
  });
  const [currentEvent, setCurrentEvent] = useState<GameMasterOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleNextEvent = async () => {
    setIsLoading(true);
    setCurrentEvent(null);
    try {
      const event = await generateGameEvent(gameState);
      setCurrentEvent(event);
      // Example of how state might change after an event
      setGameState(prev => ({
          ...prev,
          lastPlayerAction: `Responded to '${event.urgentTitle}'.`,
          loggerActivity: Math.min(10, prev.loggerActivity + 1) // Events can increase logger activity
      }));
    } catch (error) {
      console.error('Failed to generate game event:', error);
      toast({
        variant: 'destructive',
        title: 'Game Master Error',
        description: 'Could not generate the next event. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  // A simple action the player can take
  const handlePlantTrees = () => {
    const cost = 250;
    if(gameState.budget >= cost) {
        setGameState(prev => ({
            ...prev,
            budget: prev.budget - cost,
            treesSaved: prev.treesSaved + 50,
            lastPlayerAction: "Player planted 50 saplings."
        }));
        toast({ title: "Saplings Planted!", description: "You spent $250 to plant 50 new saplings." });
    } else {
        toast({ variant: "destructive", title: "Not enough funds!" });
    }
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Forest Status</CardTitle>
          <CardDescription>Your current resources and challenges.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-muted rounded-lg">
                <Trees className="mx-auto h-8 w-8 text-primary" />
                <p className="text-2xl font-bold">{gameState.treesSaved.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Trees Saved</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
                <DollarSign className="mx-auto h-8 w-8 text-primary" />
                <p className="text-2xl font-bold">${gameState.budget.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Budget</p>
            </div>
            <div className="p-4 bg-muted rounded-lg col-span-2 md:col-span-1">
                <AlertTriangle className="mx-auto h-8 w-8 text-destructive" />
                <p className="text-2xl font-bold">{gameState.loggerActivity}/10</p>
                <p className="text-sm text-muted-foreground">Logger Activity</p>
            </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
          <h3 className="text-lg font-semibold text-center">Player Actions</h3>
          <div className="flex justify-center gap-4">
            <Button onClick={handlePlantTrees} disabled={isLoading}>
                <Trees className="mr-2" /> Plant 50 Saplings ($250)
            </Button>
          </div>
      </div>


      {currentEvent ? (
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
                <AlertTriangle /> URGENT EVENT: {currentEvent.urgentTitle}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">{currentEvent.eventDescription}</p>
            <div className="p-3 bg-destructive/10 rounded-md">
                <p className="font-semibold text-destructive">{currentEvent.immediateCost}</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
            <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">The forest is quiet... for now. Advance to see what happens next.</p>
            </CardContent>
        </Card>
      )}

      <div className="flex justify-center mt-6">
        <Button onClick={handleNextEvent} disabled={isLoading} size="lg">
          {isLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-5 w-5" />
          )}
          {isLoading ? 'Generating Event...' : 'Advance to Next Event'}
        </Button>
      </div>
    </div>
  );
}
