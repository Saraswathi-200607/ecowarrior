
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Fish, Play, RefreshCw, Star, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { PlayerRaft } from './player-raft';
import { TrashBottle, TrashTire } from './trash-icons';

type GameObjectType = 'trash' | 'fish' | 'obstacle';
type TrashType = 'bottle' | 'tire';

type GameObject = {
  id: number;
  type: GameObjectType;
  x: number;
  y: number;
  element: React.ReactNode;
  trashType?: TrashType;
};

const GAME_WIDTH = 400;
const GAME_HEIGHT = 600;
const GAME_DURATION = 45; // seconds
const PLAYER_WIDTH = 80;
const PLAYER_HEIGHT = 60;
const OBJECT_SPEED = 2.5;

const trashTypes: {type: TrashType, element: React.ReactNode}[] = [
    { type: 'bottle', element: <TrashBottle size={24} className="text-green-800" /> },
    { type: 'tire', element: <TrashTire size={24} className="text-gray-800" /> },
];

const objectConfigs: {type: GameObjectType, element: React.ReactNode, points: number, weight: number}[] = [
    { type: 'trash', element: <TrashBottle />, points: 10, weight: 6 },
    { type: 'fish', element: <Fish size={24} className="text-blue-500 animate-pulse" />, points: -20, weight: 2 },
    { type: 'obstacle', element: <ShieldAlert size={24} className="text-red-700" />, points: -15, weight: 2 },
];
const totalWeight = objectConfigs.reduce((sum, obj) => sum + obj.weight, 0);


export function RiverRescueGame() {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [objects, setObjects] = useState<GameObject[]>([]);
  const [playerX, setPlayerX] = useState(GAME_WIDTH / 2 - PLAYER_WIDTH / 2);
  const [highScore, setHighScore] = useState(0);
  const gameLoopRef = useRef<number>();
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const storedHighScore = localStorage.getItem('riverRescueHighScore') || '0';
    setHighScore(parseInt(storedHighScore, 10));
  }, []);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setObjects([]);
    setPlayerX(GAME_WIDTH / 2 - PLAYER_WIDTH / 2);
    gameContainerRef.current?.focus();
  };

  const spawnObject = useCallback(() => {
    if (Math.random() < 0.95) return;
    
    let random = Math.random() * totalWeight;
    let selectedConfig;
    for(const config of objectConfigs) {
        if(random < config.weight) {
            selectedConfig = config;
            break;
        }
        random -= config.weight;
    }

    if (!selectedConfig) return;

    let element = selectedConfig.element;
    let trashType: TrashType | undefined;

    if (selectedConfig.type === 'trash') {
        const selectedTrash = trashTypes[Math.floor(Math.random() * trashTypes.length)];
        element = selectedTrash.element;
        trashType = selectedTrash.type;
    }
    
    const newObject: GameObject = {
      id: Date.now() + Math.random(),
      type: selectedConfig.type,
      x: Math.random() * (GAME_WIDTH - 30),
      y: -40,
      element: element,
      trashType: trashType,
    };
    setObjects(prev => [...prev, newObject]);
  }, []);


  const gameLoop = useCallback(() => {
    if (gameState !== 'playing') return;

    setObjects(prevObjects => {
        const newObjects = prevObjects.map(obj => ({ ...obj, y: obj.y + OBJECT_SPEED })).filter(obj => obj.y < GAME_HEIGHT);

        let newScore = score;
        const remainingObjects = newObjects.filter(obj => {
            const playerRect = { x: playerX, y: GAME_HEIGHT - PLAYER_HEIGHT - 20, width: PLAYER_WIDTH, height: PLAYER_HEIGHT };
            const objectRect = { x: obj.x, y: obj.y, width: 30, height: 30 };

            if (
                playerRect.x < objectRect.x + objectRect.width &&
                playerRect.x + playerRect.width > objectRect.x &&
                playerRect.y < objectRect.y + objectRect.height &&
                playerRect.y + playerRect.height > objectRect.y
            ) {
                const config = objectConfigs.find(o => o.type === obj.type);
                if (config) {
                    newScore += config.points;
                    toast({
                        title: config.points > 0 ? `+${config.points} Points!` : `${config.points} Points!`,
                        description: config.points > 0 ? "You collected some trash!" : `Ouch! You hit a ${obj.type}.`,
                        variant: config.points > 0 ? 'default' : 'destructive',
                        duration: 1500,
                    });
                }
                return false;
            }
            return true;
        });
        setScore(newScore);
        return remainingObjects;
    });

    spawnObject();

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, playerX, score, spawnObject, toast]);

  useEffect(() => {
    if (gameState === 'playing') {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
      
      const timerInterval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameState('finished');
            clearInterval(timerInterval);
            if (score > highScore) {
              setHighScore(score);
              localStorage.setItem('riverRescueHighScore', score.toString());
            }
            cancelAnimationFrame(gameLoopRef.current!);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => {
        clearInterval(timerInterval);
        if (gameLoopRef.current) {
          cancelAnimationFrame(gameLoopRef.current);
        }
      };
    }
  }, [gameState, gameLoop, score, highScore]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (gameState !== 'playing') return;
    if (e.key === 'ArrowLeft') {
      setPlayerX(prev => Math.max(0, prev - 25));
    } else if (e.key === 'ArrowRight') {
      setPlayerX(prev => Math.min(GAME_WIDTH - PLAYER_WIDTH, prev + 25));
    }
  };


  const renderContent = () => {
    if (gameState === 'idle' || gameState === 'finished') {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4 bg-blue-100 dark:bg-blue-900/50">
          {gameState === 'finished' ? (
            <>
              <h2 className="text-3xl font-bold">Game Over!</h2>
              <p className="text-xl mt-2 mb-4">Your final score: <span className="font-bold text-primary">{score}</span></p>
            </>
          ) : (
            <>
                <h2 className="text-2xl font-bold mb-2">Save the River!</h2>
                <p className="text-muted-foreground max-w-md mb-4">
                    Use your Arrow Keys to move the raft. Collect falling trash to score points, but avoid the fish and hazards!
                </p>
            </>
          )}
          <Button onClick={startGame} size="lg">
            <Play className="mr-2" />
            {gameState === 'finished' ? 'Play Again' : 'Start Game'}
          </Button>
          <p className="text-lg font-bold mt-4">High Score: {highScore}</p>
        </div>
      );
    }

    return (
      <div className="w-full h-full relative overflow-hidden bg-gradient-to-b from-blue-300 to-cyan-500 dark:from-blue-800 dark:to-cyan-900">
        <div className="absolute inset-0 bg-repeat-y animate-[flow_10s_linear_infinite]" style={{backgroundImage: 'linear-gradient(to bottom, hsl(var(--primary) / 0.1), transparent 50%)', backgroundSize: '100% 200px'}}></div>

        <div
          className="absolute bottom-[20px] transition-transform duration-75 ease-linear"
          style={{ left: playerX, width: PLAYER_WIDTH, height: PLAYER_HEIGHT }}
        >
            <PlayerRaft />
        </div>

        {objects.map(obj => (
          <div
            key={obj.id}
            className="absolute w-8 h-8 flex items-center justify-center"
            style={{ left: `${obj.x}px`, top: `${obj.y}px` }}
          >
            {obj.element}
          </div>
        ))}
      </div>
    );
  };
  
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-full flex justify-around items-center font-bold text-xl p-4 bg-muted rounded-lg">
        <div className="flex items-center gap-2">
            <Star className="text-yellow-500" />
            <span>Score: {score}</span>
        </div>
        <div>Time Left: {timeLeft}s</div>
      </div>
      <div 
        ref={gameContainerRef}
        className="flex items-center justify-center border-4 border-muted rounded-lg overflow-hidden"
        style={{ width: `${GAME_WIDTH}px`, height: `${GAME_HEIGHT}px` }}
        onKeyDown={handleKeyDown}
        tabIndex={0}
      >
         {renderContent()}
      </div>
       <style>{`
        @keyframes flow {
            from { background-position-y: 0; }
            to { background-position-y: 200px; }
        }
      `}</style>
    </div>
  );
}
