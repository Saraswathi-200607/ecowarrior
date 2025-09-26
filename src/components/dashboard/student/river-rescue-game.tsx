'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Fish, Trash2, Play, RefreshCw, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type GameObject = {
  id: number;
  type: 'trash' | 'fish';
  x: number;
  y: number;
};

const GAME_WIDTH = 500;
const GAME_HEIGHT = 400;
const GAME_DURATION = 30; // seconds

export function RiverRescueGame() {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [objects, setObjects] = useState<GameObject[]>([]);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const storedHighScore = localStorage.getItem('riverRescueHighScore') || '0';
    setHighScore(parseInt(storedHighScore, 10));
  }, []);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setObjects([]);
  };

  const handleObjectClick = (id: number, type: 'trash' | 'fish') => {
    if (gameState !== 'playing') return;

    if (type === 'trash') {
      setScore(prev => prev + 10);
    } else {
      setScore(prev => prev - 20);
    }
    setObjects(prev => prev.filter(obj => obj.id !== id));
  };

  const spawnObject = useCallback(() => {
    const newObject: GameObject = {
      id: Date.now() + Math.random(),
      type: Math.random() > 0.4 ? 'trash' : 'fish',
      x: Math.random() * (GAME_WIDTH - 40),
      y: Math.random() * (GAME_HEIGHT - 40),
    };
    setObjects(prev => [...prev, newObject]);

    // Self-destruct after some time
    setTimeout(() => {
        setObjects(prev => prev.filter(obj => obj.id !== newObject.id));
    }, 2000 + Math.random() * 1500);

  }, []);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const gameInterval = setInterval(spawnObject, 800);
    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('finished');
          clearInterval(gameInterval);
          clearInterval(timerInterval);
           if (score > highScore) {
            setHighScore(score);
            localStorage.setItem('riverRescueHighScore', score.toString());
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(gameInterval);
      clearInterval(timerInterval);
    };
  }, [gameState, spawnObject, score, highScore]);

  const renderContent = () => {
    if (gameState === 'idle' || gameState === 'finished') {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center">
          {gameState === 'finished' && (
            <>
              <h2 className="text-3xl font-bold">Game Over!</h2>
              <p className="text-xl mt-2 mb-4">Your final score: {score}</p>
            </>
          )}
          <h2 className="text-2xl font-bold mb-2">Save the River!</h2>
          <p className="text-muted-foreground max-w-md mb-6">
            Clean the river by clicking on the trash. Be careful not to click the fish! You have {GAME_DURATION} seconds. Good luck!
          </p>
          <Button onClick={startGame} size="lg">
            <Play className="mr-2" />
            {gameState === 'finished' ? 'Play Again' : 'Start Game'}
          </Button>
           <p className="text-lg font-bold mt-4">High Score: {highScore}</p>
        </div>
      );
    }

    return (
      <div
        className="relative w-full h-full bg-blue-200/50 dark:bg-blue-900/50 rounded-lg overflow-hidden"
        style={{ width: `${GAME_WIDTH}px`, height: `${GAME_HEIGHT}px` }}
      >
        {objects.map(obj => (
          <button
            key={obj.id}
            onClick={() => handleObjectClick(obj.id, obj.type)}
            className={cn(
              'absolute w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 transform hover:scale-110',
              obj.type === 'trash' && 'text-yellow-900',
              obj.type === 'fish' && 'text-blue-600'
            )}
            style={{ left: `${obj.x}px`, top: `${obj.y}px` }}
          >
            {obj.type === 'trash' ? <Trash2 size={24} /> : <Fish size={24} />}
          </button>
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
        <div>Time Left: {timeLeft}</div>
      </div>
       <div className="flex items-center justify-center">
         {renderContent()}
      </div>
    </div>
  );
}
