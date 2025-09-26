
'use client';

import { useState, useRef, useEffect, ChangeEvent, KeyboardEvent } from 'react';
import { CrosswordData } from '@/lib/games-data';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Lightbulb, ThumbsUp } from 'lucide-react';

interface EcoCrosswordGameProps {
  gameData: CrosswordData;
}

type GridState = (string | null)[][];

export function EcoCrosswordGame({ gameData }: EcoCrosswordGameProps) {
  const [gridState, setGridState] = useState<GridState>(
    gameData.grid.map(row => row.map(() => ''))
  );
  const [isFinished, setIsFinished] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[][]>([]);

  useEffect(() => {
    inputRefs.current = gameData.grid.map(() => []);
  }, [gameData.grid]);

  const checkSolution = () => {
    let allCorrect = true;
    for (let r = 0; r < gameData.grid.length; r++) {
      for (let c = 0; c < gameData.grid[r].length; c++) {
        if (gameData.grid[r][c] && gridState[r][c]?.toUpperCase() !== gameData.grid[r][c]?.letter) {
          allCorrect = false;
          break;
        }
      }
      if (!allCorrect) break;
    }
    if (allCorrect) {
      setIsFinished(true);
    }
    return allCorrect;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>, row: number, col: number) => {
    const value = e.target.value.toUpperCase();
    const newGridState = gridState.map(r => [...r]);
    newGridState[row][col] = value;
    setGridState(newGridState);

    if (value) {
        // Find next available input
        let nextRow = row;
        let nextCol = col + 1;
        while(nextRow < gameData.grid.length) {
            while(nextCol < gameData.grid[nextRow].length) {
                if (gameData.grid[nextRow][nextCol] && inputRefs.current[nextRow][nextCol]) {
                    inputRefs.current[nextRow][nextCol]?.focus();
                    return;
                }
                nextCol++;
            }
            nextRow++;
            nextCol = 0;
        }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, row: number, col: number) => {
    if (e.key === 'Backspace' && !gridState[row][col]) {
        let prevRow = row;
        let prevCol = col - 1;

        while(prevRow >= 0) {
            while(prevCol >= 0) {
                if(gameData.grid[prevRow][prevCol] && inputRefs.current[prevRow][prevCol]) {
                    inputRefs.current[prevRow][prevCol]?.focus();
                    return;
                }
                prevCol--;
            }
            prevRow--;
            if(prevRow >=0) {
              prevCol = gameData.grid[prevRow].length - 1;
            }
        }
    } else if (e.key === 'ArrowRight') {
      let c = col + 1;
      while (c < gameData.grid[row].length) {
        if (gameData.grid[row][c]) {
          inputRefs.current[row][c]?.focus();
          return;
        }
        c++;
      }
    } else if (e.key === 'ArrowLeft') {
       let c = col - 1;
      while (c >= 0) {
        if (gameData.grid[row][c]) {
          inputRefs.current[row][c]?.focus();
          return;
        }
        c--;
      }
    } else if (e.key === 'ArrowDown') {
      let r = row + 1;
      while (r < gameData.grid.length) {
        if (gameData.grid[r][col]) {
          inputRefs.current[r][col]?.focus();
          return;
        }
        r++;
      }
    } else if (e.key === 'ArrowUp') {
       let r = row - 1;
      while (r >= 0) {
        if (gameData.grid[r][col]) {
          inputRefs.current[r][col]?.focus();
          return;
        }
        r--;
      }
    }
  };
  
  const handleCheckAnswers = () => {
    if(checkSolution()) {
        // The isFinished state will trigger the win screen
    } else {
        alert("Not quite! Keep trying.");
    }
  };
  
   if (isFinished) {
      return (
         <Card className="bg-gradient-to-br from-green-100 to-blue-100 text-center p-8">
            <CardContent className="space-y-4">
                <ThumbsUp className="h-16 w-16 mx-auto text-primary" />
                <h3 className="text-2xl font-bold">Puzzle Solved!</h3>
                <p className="text-muted-foreground">You have an excellent environmental vocabulary!</p>
                <Button onClick={() => {
                    setGridState(gameData.grid.map(row => row.map(() => '')));
                    setIsFinished(false);
                }}>
                    Play Again
                </Button>
            </CardContent>
        </Card>
      );
   }

  return (
    <div className="p-4 md:p-6 space-y-6">
        <h2 className="text-2xl font-bold text-center text-primary">{gameData.theme}</h2>
        <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
                <div className="grid gap-1 bg-muted-foreground p-1 rounded-md" style={{gridTemplateColumns: `repeat(${gameData.grid[0].length}, minmax(0, 1fr))`}}>
                {gameData.grid.map((row, rIdx) => (
                    row.map((cell, cIdx) => (
                    <div key={`${rIdx}-${cIdx}`} className="relative aspect-square">
                        {cell ? (
                        <>
                            {cell.num > 0 && <div className="absolute top-0 left-0.5 text-xs font-bold text-muted-foreground" style={{fontSize: '0.6rem'}}>{cell.num}</div>}
                            <input
                            ref={el => {
                                if (!inputRefs.current[rIdx]) inputRefs.current[rIdx] = [];
                                inputRefs.current[rIdx][cIdx] = el;
                            }}
                            type="text"
                            maxLength={1}
                            value={gridState[rIdx][cIdx] || ''}
                            onChange={(e) => handleInputChange(e, rIdx, cIdx)}
                            onKeyDown={(e) => handleKeyDown(e, rIdx, cIdx)}
                            className={cn(
                                'w-full h-full text-center font-bold text-lg uppercase rounded-sm border',
                                gridState[rIdx][cIdx] && gridState[rIdx][cIdx] === cell.letter ? 'bg-green-100 border-green-300' : 'bg-background'
                            )}
                            />
                        </>
                        ) : (
                        <div className="w-full h-full bg-muted-foreground rounded-sm"></div>
                        )}
                    </div>
                    ))
                ))}
                </div>
                 <div className="flex justify-center mt-6 gap-4">
                    <Button onClick={handleCheckAnswers}>
                        <Check className="mr-2" /> Check My Answers
                    </Button>
                </div>
            </div>
            <div className="w-full lg:w-80 space-y-4">
                <div>
                    <h3 className="font-bold text-lg text-primary mb-2">Across</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                        {gameData.clues.across.map(({num, clue}) => <li key={`a-${num}`}><strong>{num}.</strong> {clue}</li>)}
                    </ul>
                </div>
                 <div>
                    <h3 className="font-bold text-lg text-primary mb-2">Down</h3>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                        {gameData.clues.down.map(({num, clue}) => <li key={`d-${num}`}><strong>{num}.</strong> {clue}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    </div>
  );
}
