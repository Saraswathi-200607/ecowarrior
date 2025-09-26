

'use client';

import { useState, useEffect, useCallback, useRef, MouseEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Star } from 'lucide-react';
import { PlayerRaft } from './player-raft';
import { TrashBottle, TrashTire, RealisticFish, LogObstacle, RealisticTurtle, RealisticCrab } from './trash-icons';

type GameObjectType = 'trash' | 'fish' | 'obstacle' | 'animal';

type GameObject = {
  id: number;
  type: GameObjectType;
  x: number;
  y: number;
  element: React.ReactNode;
  points: number;
};

type ScoreAnimation = {
  id: number;
  value: number;
  x: number;
  y: number;
}

const GAME_WIDTH = '100%';
const GAME_HEIGHT = 600;
const GAME_DURATION = 45; // seconds
const PLAYER_WIDTH = 80;
const PLAYER_HEIGHT = 60;
const OBJECT_SPEED = 2.5;

const objectConfigs: {type: GameObjectType, element: React.ReactNode, points: number, weight: number, size: {w: number, h: number}}[] = [
    { type: 'trash', element: <TrashBottle />, points: 10, weight: 5, size: {w: 24, h: 24} },
    { type: 'trash', element: <TrashTire />, points: 15, weight: 3, size: {w: 24, h: 24} },
    { type: 'fish', element: <RealisticFish className="w-8 h-8" />, points: -20, weight: 2, size: {w: 32, h: 32} },
    { type: 'animal', element: <RealisticTurtle className="w-8 h-8" />, points: -25, weight: 1.5, size: {w: 32, h: 32} },
    { type: 'animal', element: <RealisticCrab className="w-8 h-8" />, points: -15, weight: 2, size: {w: 32, h: 32} },
    { type: 'obstacle', element: <LogObstacle className="w-10 h-6" />, points: -10, weight: 2.5, size: {w: 40, h: 24} },
];
const totalWeight = objectConfigs.reduce((sum, obj) => sum + obj.weight, 0);


export function RiverRescueGame() {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [objects, setObjects] = useState<GameObject[]>([]);
  const [playerX, setPlayerX] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [scoreAnimations, setScoreAnimations] = useState<ScoreAnimation[]>([]);
  const gameLoopRef = useRef<number>();
  const gameContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedHighScore = localStorage.getItem('riverRescueHighScore') || '0';
    setHighScore(parseInt(storedHighScore, 10));
    if (gameContainerRef.current) {
        setPlayerX(gameContainerRef.current.offsetWidth / 2 - PLAYER_WIDTH / 2);
    }
  }, []);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setObjects([]);
    setScoreAnimations([]);
    if (gameContainerRef.current) {
        setPlayerX(gameContainerRef.current.offsetWidth / 2 - PLAYER_WIDTH / 2);
    }
    gameContainerRef.current?.focus();
  };
  
  const createScoreAnimation = (value: number, x: number) => {
    const newAnimation = {
      id: Date.now(),
      value,
      x,
      y: GAME_HEIGHT - PLAYER_HEIGHT - 50,
    };
    setScoreAnimations(prev => [...prev, newAnimation]);
    setTimeout(() => {
      setScoreAnimations(prev => prev.filter(anim => anim.id !== newAnimation.id));
    }, 1000);
  };

  const spawnObject = useCallback(() => {
    const gameWidth = gameContainerRef.current?.offsetWidth || 0;
    if (gameWidth === 0) return;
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
    
    const newObject: GameObject = {
      id: Date.now() + Math.random(),
      type: selectedConfig.type,
      x: Math.random() * (gameWidth - selectedConfig.size.w),
      y: -40,
      element: selectedConfig.element,
      points: selectedConfig.points,
    };
    setObjects(prev => [...prev, newObject]);
  }, []);


  const gameLoop = useCallback(() => {
    if (gameState !== 'playing') return;

    setObjects(prevObjects => {
        let newScore = score;
        const remainingObjects = prevObjects.map(obj => ({ ...obj, y: obj.y + OBJECT_SPEED }))
            .filter(obj => {
                const gameHeight = gameContainerRef.current?.offsetHeight || GAME_HEIGHT;
                if (obj.y > gameHeight) return false;

                const playerRect = { x: playerX, y: gameHeight - PLAYER_HEIGHT - 20, width: PLAYER_WIDTH, height: PLAYER_HEIGHT };
                
                const config = objectConfigs.find(c => c.element === obj.element);
                const objSize = config ? config.size : { w: 30, h: 30 };
                const objectRect = { x: obj.x, y: obj.y, width: objSize.w, height: objSize.h };

                if (
                    playerRect.x < objectRect.x + objectRect.width &&
                    playerRect.x + playerRect.width > objectRect.x &&
                    playerRect.y < objectRect.y + objectRect.height &&
                    playerRect.y + playerRect.height > objectRect.y
                ) {
                    newScore += obj.points;
                    createScoreAnimation(obj.points, playerRect.x + playerRect.width / 2);
                    return false;
                }
                return true;
            });
        setScore(newScore);
        return remainingObjects;
    });

    spawnObject();

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, playerX, score, spawnObject]);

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
            if (gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
            }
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
    if (gameState !== 'playing' || !gameContainerRef.current) return;
    const gameWidth = gameContainerRef.current.offsetWidth;
    if (e.key === 'ArrowLeft') {
      setPlayerX(prev => Math.max(0, prev - 25));
    } else if (e.key === 'ArrowRight') {
      setPlayerX(prev => Math.min(gameWidth - PLAYER_WIDTH, prev + 25));
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
      if (gameState !== 'playing' || !gameContainerRef.current) return;
      const gameRect = gameContainerRef.current.getBoundingClientRect();
      const mouseX = e.clientX - gameRect.left;
      const newPlayerX = mouseX - PLAYER_WIDTH / 2;
      setPlayerX(Math.max(0, Math.min(gameRect.width - PLAYER_WIDTH, newPlayerX)));
  }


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
                    Move your mouse or use Arrow Keys to control the raft. Collect falling trash to score points, but avoid the fish and logs!
                </p>
            </>
          )}
          <Button onClick={startGame} size="lg">
            <Play className="mr-2" />
            {gameState === 'finished' ? 'Play Again' : 'Start Game'}
          </Button>
           {highScore > 0 && <p className="text-lg font-bold mt-4">High Score: {highScore}</p>}
        </div>
      );
    }

    return (
      <div 
        className="w-full h-full relative overflow-hidden cursor-none"
        onMouseMove={handleMouseMove}
      >
        <div className="absolute inset-0 animate-flow bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(33,150,243,0.3),rgba(255,255,255,0))]" style={{backgroundSize: '200% 200%', animation: 'flow 8s linear infinite'}}></div>
        <div className="absolute inset-0 bg-blue-500/30 dark:bg-blue-900/40"></div>


        <div
          className="absolute bottom-[20px] transition-transform duration-75 ease-linear"
          style={{ left: playerX, width: PLAYER_WIDTH, height: PLAYER_HEIGHT, transform: `translateX(${playerX}px)` }}
        >
            <PlayerRaft />
        </div>

        {objects.map(obj => (
          <div
            key={obj.id}
            className="absolute flex items-center justify-center"
            style={{ left: `${obj.x}px`, top: `${obj.y}px` }}
          >
            {obj.element}
          </div>
        ))}
         {scoreAnimations.map(anim => (
          <div
            key={anim.id}
            className="absolute font-bold text-lg animate-score-popup"
            style={{
              left: anim.x,
              top: anim.y,
              color: anim.value > 0 ? 'hsl(var(--primary))' : 'hsl(var(--destructive))',
            }}
          >
            {anim.value > 0 ? `+${anim.value}` : anim.value}
          </div>
        ))}
      </div>
    );
  };
  
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="w-full flex justify-around items-center font-bold text-lg p-2 bg-muted rounded-lg">
        <div className="flex items-center gap-2">
            <Star className="text-yellow-500 w-5 h-5" />
            <span>Score: {score}</span>
        </div>
        <div>Time: {timeLeft}s</div>
         <div className="flex items-center gap-2">
            <Star className="text-transparent w-5 h-5" />
            <span>High Score: {highScore}</span>
        </div>
      </div>
      <div 
        ref={gameContainerRef}
        className="w-full flex items-center justify-center border-4 border-muted rounded-lg overflow-hidden"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
        onKeyDown={handleKeyDown}
        tabIndex={0}
      >
         {renderContent()}
      </div>
       <style>{`
        @keyframes flow {
            from { background-position: 0% 0%; }
            to { background-position: -200% 0%; }
        }
        @keyframes score-popup {
            0% { transform: translateY(0) scale(1); opacity: 1; }
            100% { transform: translateY(-50px) scale(1.2); opacity: 0; }
        }
        .animate-score-popup {
            animation: score-popup 1s ease-out forwards;
        }
        .animate-flow {
            animation: flow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}

    
