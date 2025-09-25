'use client';

import { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, HelpCircle, Shuffle, ThumbsUp, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type Item = {
  name: string;
  category: string;
};

type GameData = {
  title: string;
  description: string;
  categories: string[];
  items: Item[];
};

type ItemState = {
  item: Item;
  status: 'unplaced' | 'correct' | 'incorrect';
  placedCategory: string | null;
};

export function SortingGame({ gameData }: { gameData: GameData }) {
  const { toast } = useToast();
  
  const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const [items, setItems] = useState<ItemState[]>(() => 
    shuffleArray(gameData.items).map(item => ({
      item,
      status: 'unplaced',
      placedCategory: null
    }))
  );
  
  const [draggedItem, setDraggedItem] = useState<Item | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const allCorrect = items.every(i => i.status === 'correct');
    if (allCorrect) {
        setIsFinished(true);
    }
  }, [items]);

  const unplacedItems = useMemo(() => items.filter(i => i.status === 'unplaced'), [items]);
  const placedItems = useMemo(() => {
    const placed: Record<string, ItemState[]> = {};
    gameData.categories.forEach(cat => {
      placed[cat] = items.filter(i => i.placedCategory === cat);
    });
    return placed;
  }, [items, gameData.categories]);

  const handleDragStart = (item: Item) => {
    setDraggedItem(item);
  };

  const handleDrop = (category: string) => {
    if (!draggedItem) return;

    const isCorrect = draggedItem.category === category;

    setItems(prevItems => prevItems.map(i => 
      i.item.name === draggedItem.name
        ? { ...i, status: isCorrect ? 'correct' : 'incorrect', placedCategory: category }
        : i
    ));
    
    toast({
        title: isCorrect ? 'Correct!' : 'Oops!',
        description: isCorrect ? `'${draggedItem.name}' belongs in '${category}'.` : `That's not the right spot for '${draggedItem.name}'.`,
        variant: isCorrect ? 'default' : 'destructive',
        duration: 2000,
    });
    
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const resetGame = () => {
    setItems(shuffleArray(gameData.items).map(item => ({
        item,
        status: 'unplaced',
        placedCategory: null
    })));
    setIsFinished(false);
  };
  
  const getItemClasses = (status: ItemState['status']) => {
      return cn(
        'p-2 rounded-md border-2 cursor-grab transition-all text-center font-semibold',
        status === 'unplaced' && 'bg-background hover:bg-muted',
        status === 'correct' && 'bg-green-100 border-green-500 text-green-800 cursor-default',
        status === 'incorrect' && 'bg-red-100 border-red-500 text-red-800'
      );
  }

  return (
    <div className="space-y-4">
      {isFinished ? (
         <Card className="bg-gradient-to-br from-green-100 to-blue-100 text-center p-8">
            <CardContent className="space-y-4">
                <ThumbsUp className="h-16 w-16 mx-auto text-primary" />
                <h3 className="text-2xl font-bold">Congratulations!</h3>
                <p className="text-muted-foreground">You've sorted all the items correctly. Great job!</p>
                <Button onClick={resetGame}>
                    <Shuffle className="mr-2" />
                    Play Again
                </Button>
            </CardContent>
        </Card>
      ) : (
        <>
            <Card className="bg-muted/50 p-4">
                <h3 className="font-bold mb-2 text-center">Items to Sort</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                {unplacedItems.map(({ item }) => (
                    <div
                        key={item.name}
                        draggable
                        onDragStart={() => handleDragStart(item)}
                        className={getItemClasses('unplaced')}
                    >
                        {item.name}
                    </div>
                ))}
                {unplacedItems.length === 0 && <p className="text-sm text-muted-foreground">All items placed!</p>}
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gameData.categories.map((category) => (
                <div
                    key={category}
                    onDrop={() => handleDrop(category)}
                    onDragOver={handleDragOver}
                    className="p-4 border-2 border-dashed rounded-lg min-h-[150px] bg-background"
                >
                    <h4 className="font-bold text-lg text-center mb-4">{category}</h4>
                    <div className="space-y-2">
                        {placedItems[category]?.map(({ item, status }) => (
                            <div
                                key={item.name}
                                className={getItemClasses(status)}
                            >
                                <div className="flex items-center justify-center gap-2">
                                    {status === 'correct' && <CheckCircle size={16} />}
                                    {status === 'incorrect' && <XCircle size={16} />}
                                    <span>{item.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                ))}
            </div>
             <div className="flex justify-center mt-4">
                <Button variant="outline" onClick={resetGame}>
                    <Shuffle className="mr-2" />
                    Reset Game
                </Button>
            </div>
        </>
      )}
    </div>
  );
}
