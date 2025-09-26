'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Play, Pause, RotateCcw, AlertTriangle, Shield, XSquare } from 'lucide-react';
import { ForestGuardianCharacter } from './game-assets/forest-guardian';
import { WoodcutterCharacter } from './game-assets/woodcutter';
import { Tree } from './game-assets/tree';
import { cn } from '@/lib/utils';

const BOARD_SIZE = 20; // 20x20 grid
const TILE_SIZE = 32; // 32px per tile
const GAME_TICK_MS = 200;
const PLAYER_SPEED = 1;

type Position = { x: number; y: number };
type TreeState = { pos: Position; isCut: boolean };
type WoodcutterState = { id: number; pos: Position; path: Position[], state: 'walking' | 'cutting' };

export function ForestGuardianGame() {
  const { toast } = useToast();
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'paused' | 'over'>('idle');
  const [playerPos, setPlayerPos] = useState<Position>({ x: 10, y: 10 });
  const [trees, setTrees] = useState<TreeState[]>([]);
  const [woodcutters, setWoodcutters] = useState<WoodcutterState[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);

  const gameLoopRef = useRef<NodeJS.Timeout>();

  const isPositionOccupied = useCallback((pos: Position, checkTrees = true, checkWoodcutters = true) => {
    if (checkTrees && trees.some(t => !t.isCut && t.pos.x === pos.x && t.pos.y === pos.y)) {
        return true;
    }
    if (checkWoodcutters && woodcutters.some(w => w.pos.x === pos.x && w.pos.y === pos.y)) {
        return true;
    }
    return false;
  }, [trees, woodcutters]);

  const initializeGame = useCallback(() => {
    setPlayerPos({ x: 10, y: 10 });
    setScore(0);
    setTimeLeft(120);
    setWoodcutters([]);
    
    // Initialize trees
    const newTrees: TreeState[] = [];
    for (let i = 0; i < 30; i++) {
        let pos: Position;
        do {
            pos = {
                x: Math.floor(Math.random() * BOARD_SIZE),
                y: Math.floor(Math.random() * BOARD_SIZE),
            };
        } while (newTrees.some(t => t.pos.x === pos.x && t.pos.y === pos.y) || (pos.x === 10 && pos.y === 10));
        newTrees.push({ pos, isCut: false });
    }
    setTrees(newTrees);
    setGameState('playing');
  }, []);

  const moveWoodcutters = useCallback(() => {
    setWoodcutters(prev => {
        return prev.map(cutter => {
            const nearestTree = trees
                .filter(t => !t.isCut)
                .sort((a, b) => (Math.abs(a.pos.x - cutter.pos.x) + Math.abs(a.pos.y - cutter.pos.y)) - (Math.abs(b.pos.x - cutter.pos.x) + Math.abs(b.pos.y - cutter.pos.y)))[0];

            if (!nearestTree) return cutter;

            const dx = nearestTree.pos.x - cutter.pos.x;
            const dy = nearestTree.pos.y - cutter.pos.y;
            
            if (Math.abs(dx) + Math.abs(dy) === 1) { // Next to a tree
                return {...cutter, state: 'cutting'};
            }

            let newPos = { ...cutter.pos };
            if (Math.abs(dx) > Math.abs(dy)) {
                newPos.x += Math.sign(dx);
            } else {
                newPos.y += Math.sign(dy);
            }

            if (!isPositionOccupied(newPos, true, false)) {
              return { ...cutter, pos: newPos, state: 'walking' };
            }
            return cutter;
        });
    });
  }, [trees, isPositionOccupied]);
  
  const processWoodcutterActions = useCallback(() => {
      let pointsGained = 0;
      let pointsLost = 0;
      
      // Check for player stopping a woodcutter
      const stoppedWoodcutterIds = new Set<number>();
      woodcutters.forEach(cutter => {
          if (Math.abs(cutter.pos.x - playerPos.x) <= 1 && Math.abs(cutter.pos.y - playerPos.y) <= 1) {
              stoppedWoodcutterIds.add(cutter.id);
              pointsGained += 50;
          }
      });

      if (stoppedWoodcutterIds.size > 0) {
          setWoodcutters(prev => prev.filter(w => !stoppedWoodcutterIds.has(w.id)));
          toast({ title: "Woodcutter Stopped!", description: `You earned ${50 * stoppedWoodcutterIds.size} points for protecting the forest.` });
      }

      // Check for woodcutters cutting trees
      let newTrees = [...trees];
      woodcutters.forEach(cutter => {
          if(cutter.state === 'cutting') {
              const treeIndex = newTrees.findIndex(t => !t.isCut && (Math.abs(t.pos.x - cutter.pos.x) + Math.abs(t.pos.y - cutter.pos.y) === 1));
              if(treeIndex !== -1) {
                  newTrees[treeIndex].isCut = true;
                  pointsLost -= 100;
                  toast({ variant: 'destructive', title: "A Tree Was Cut Down!", description: "Act faster to protect the forest!" });
              }
          }
      });
      setTrees(newTrees);

      setScore(prev => prev + pointsGained + pointsLost);

  }, [woodcutters, playerPos, trees, toast]);

  const gameTick = useCallback(() => {
    if (gameState !== 'playing') return;

    // Spawn new woodcutter
    if (Math.random() < 0.1 && woodcutters.length < 5) {
        let spawnPos: Position;
        do {
            spawnPos = { x: Math.random() > 0.5 ? 0 : BOARD_SIZE -1, y: Math.floor(Math.random() * BOARD_SIZE) };
        } while (isPositionOccupied(spawnPos));
        setWoodcutters(prev => [...prev, { id: Date.now(), pos: spawnPos, path: [], state: 'walking' }]);
    }
    
    moveWoodcutters();
    processWoodcutterActions();

  }, [gameState, woodcutters.length, isPositionOccupied, moveWoodcutters, processWoodcutterActions]);

  useEffect(() => {
    if (gameState === 'playing') {
      gameLoopRef.current = setInterval(gameTick, GAME_TICK_MS);
      return () => clearInterval(gameLoopRef.current);
    }
  }, [gameState, gameTick]);
  
   useEffect(() => {
    if (gameState !== 'playing') return;
    const timer = setInterval(() => {
        setTimeLeft(prev => {
            if(prev <= 1) {
                setGameState('over');
                return 0;
            }
            return prev - 1;
        });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState]);


  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return;

      setPlayerPos(prevPos => {
        let newPos = { ...prevPos };
        if (e.key === 'ArrowUp') newPos.y -= PLAYER_SPEED;
        if (e.key === 'ArrowDown') newPos.y += PLAYER_SPEED;
        if (e.key === 'ArrowLeft') newPos.x -= PLAYER_SPEED;
        if (e.key === 'ArrowRight') newPos.x += PLAYER_SPEED;
        
        newPos.x = Math.max(0, Math.min(BOARD_SIZE - 1, newPos.x));
        newPos.y = Math.max(0, Math.min(BOARD_SIZE - 1, newPos.y));
        
        if (!isPositionOccupied(newPos, true, false)) {
            return newPos;
        }
        return prevPos;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, isPositionOccupied]);
  
  if (gameState === 'idle' || gameState === 'over') {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h2 className="text-3xl font-bold text-primary">{gameState === 'over' ? 'Game Over!' : 'Forest Guardian'}</h2>
            <p className="text-muted-foreground mt-2 mb-4 max-w-md">
                {gameState === 'over' ? `You protected the forest and scored ${score} points!` : "Use the arrow keys to move. Intercept woodcutters before they chop down the trees!"}
            </p>
            <Button onClick={initializeGame} size="lg">
                <Play className="mr-2"/>
                {gameState === 'over' ? 'Play Again' : 'Start Game'}
            </Button>
        </div>
    )
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
        <Card>
            <CardContent className="p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="font-bold text-lg">Score: <span className="text-primary">{score}</span></div>
                <div className="font-bold text-lg">Time Left: {timeLeft}s</div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setGameState(gameState === 'playing' ? 'paused' : 'playing')}>
                        {gameState === 'paused' ? <Play className="mr-2"/> : <Pause className="mr-2"/>}
                        {gameState === 'paused' ? 'Resume' : 'Pause'}
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => setGameState('over')}>
                        <XSquare className="mr-2"/>
                        End Game
                    </Button>
                </div>
            </CardContent>
        </Card>

        <div 
            className="relative bg-green-100 dark:bg-green-900/30 rounded-lg border-4 border-green-800/20 overflow-hidden" 
            style={{ width: BOARD_SIZE * TILE_SIZE, height: BOARD_SIZE * TILE_SIZE }}
        >
            {trees.map((tree, i) => (
                <Tree key={i} style={{ left: tree.pos.x * TILE_SIZE, top: tree.pos.y * TILE_SIZE, transition: 'opacity 0.5s' }} className={cn("absolute w-8 h-8", tree.isCut ? 'opacity-30' : 'opacity-100')} />
            ))}
            
            {woodcutters.map(cutter => (
                <WoodcutterCharacter key={cutter.id} style={{ left: cutter.pos.x * TILE_SIZE, top: cutter.pos.y * TILE_SIZE, transition: 'left 0.2s linear, top 0.2s linear' }} className="absolute w-8 h-8" />
            ))}

            <ForestGuardianCharacter style={{ left: playerPos.x * TILE_SIZE, top: playerPos.y * TILE_SIZE, transition: 'left 0.1s linear, top 0.1s linear' }} className="absolute w-8 h-8" />
            
            {gameState === 'paused' && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <h3 className="text-3xl font-bold text-white">Paused</h3>
                </div>
            )}
        </div>
    </div>
  );
}
