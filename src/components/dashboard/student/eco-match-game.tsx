
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Droplet, Leaf, Sun, Wind, Recycle, Star, Move, RotateCcw, PartyPopper } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';

const TILE_TYPES = [
    { name: 'droplet', Icon: Droplet, color: 'text-blue-500' },
    { name: 'leaf', Icon: Leaf, color: 'text-green-500' },
    { name: 'sun', Icon: Sun, color: 'text-yellow-500' },
    { name: 'wind', Icon: Wind, color: 'text-slate-500' },
    { name: 'recycle', Icon: Recycle, color: 'text-emerald-500' },
];

const BOARD_SIZE = 8;
const SCORE_PER_TILE = 10;
const INITIAL_MOVES = 25;
const SCORE_GOAL = 5000;

type Tile = {
    id: number;
    type: typeof TILE_TYPES[number];
};

export function EcoMatchGame() {
    const [board, setBoard] = useState<Tile[][]>([]);
    const [selectedTile, setSelectedTile] = useState<{ row: number; col: number } | null>(null);
    const [score, setScore] = useState(0);
    const [movesLeft, setMovesLeft] = useState(INITIAL_MOVES);
    const [gameState, setGameState] = useState<'playing' | 'win' | 'lose'>('playing');

    const createBoard = useCallback(() => {
        let newBoard: Tile[][] = [];
        for (let row = 0; row < BOARD_SIZE; row++) {
            newBoard[row] = [];
            for (let col = 0; col < BOARD_SIZE; col++) {
                let randomType;
                do {
                    randomType = TILE_TYPES[Math.floor(Math.random() * TILE_TYPES.length)];
                } while (
                    (col >= 2 && newBoard[row][col-1].type === randomType && newBoard[row][col-2].type === randomType) ||
                    (row >= 2 && newBoard[row-1][col].type === randomType && newBoard[row-2][col].type === randomType)
                );
                newBoard[row][col] = { id: row * BOARD_SIZE + col + Math.random(), type: randomType };
            }
        }
        return newBoard;
    }, []);
    
    useEffect(() => {
        setBoard(createBoard());
    }, [createBoard]);
    
    const checkForMatches = useCallback((currentBoard: Tile[][]) => {
        const matchedTiles = new Set<string>();
        let points = 0;

        // Check horizontal matches
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let col = 0; col < BOARD_SIZE - 2; col++) {
                const tile1 = currentBoard[row][col];
                const tile2 = currentBoard[row][col + 1];
                const tile3 = currentBoard[row][col + 2];
                if (tile1 && tile2 && tile3 && tile1.type === tile2.type && tile2.type === tile3.type) {
                    matchedTiles.add(`${row}-${col}`);
                    matchedTiles.add(`${row}-${col + 1}`);
                    matchedTiles.add(`${row}-${col + 2}`);
                }
            }
        }

        // Check vertical matches
        for (let col = 0; col < BOARD_SIZE; col++) {
            for (let row = 0; row < BOARD_SIZE - 2; row++) {
                const tile1 = currentBoard[row][col];
                const tile2 = currentBoard[row + 1][col];
                const tile3 = currentBoard[row + 2][col];
                if (tile1 && tile2 && tile3 && tile1.type === tile2.type && tile2.type === tile3.type) {
                    matchedTiles.add(`${row}-${col}`);
                    matchedTiles.add(`${row + 1}-${col}`);
                    matchedTiles.add(`${row + 2}-${col}`);
                }
            }
        }

        if (matchedTiles.size > 0) {
            points = matchedTiles.size * SCORE_PER_TILE;
            let newBoard = currentBoard.map(row => row.slice());
            matchedTiles.forEach(tilePos => {
                const [row, col] = tilePos.split('-').map(Number);
                newBoard[row][col] = null as any;
            });
            return { newBoard, points, hasMatches: true };
        }

        return { newBoard: currentBoard, points, hasMatches: false };
    }, []);

    const dropTiles = useCallback((currentBoard: Tile[][]) => {
        let newBoard = currentBoard.map(row => row.slice());
        for (let col = 0; col < BOARD_SIZE; col++) {
            let emptySpaces = 0;
            for (let row = BOARD_SIZE - 1; row >= 0; row--) {
                if (newBoard[row][col] === null) {
                    emptySpaces++;
                } else if (emptySpaces > 0) {
                    newBoard[row + emptySpaces][col] = newBoard[row][col];
                    newBoard[row][col] = null as any;
                }
            }
        }
        return newBoard;
    }, []);

    const fillBoard = useCallback((currentBoard: Tile[][]) => {
        let newBoard = currentBoard.map(row => row.slice());
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let col = 0; col < BOARD_SIZE; col++) {
                if (newBoard[row][col] === null) {
                    const randomType = TILE_TYPES[Math.floor(Math.random() * TILE_TYPES.length)];
                    newBoard[row][col] = { id: Math.random(), type: randomType };
                }
            }
        }
        return newBoard;
    }, []);
    
    const processBoard = useCallback(async (boardToProcess: Tile[][]) => {
        let currentBoard = boardToProcess;
        let totalPoints = 0;
        let hasMatches = false;

        do {
            const result = checkForMatches(currentBoard);
            hasMatches = result.hasMatches;
            if(hasMatches) {
                totalPoints += result.points;
                let boardAfterDrop = dropTiles(result.newBoard);
                currentBoard = fillBoard(boardAfterDrop);
            }
        } while (hasMatches);

        setBoard(currentBoard);
        if(totalPoints > 0) {
            setScore(prev => prev + totalPoints);
        }
    }, [checkForMatches, dropTiles, fillBoard]);

    useEffect(() => {
        if (board.length > 0) {
            processBoard(board);
        }
    }, [board.length]); // Only run on initial creation
    
    const handleTileClick = (row: number, col: number) => {
        if (gameState !== 'playing') return;

        if (selectedTile) {
            const { row: selRow, col: selCol } = selectedTile;

            const isAdjacent = Math.abs(selRow - row) + Math.abs(selCol - col) === 1;

            if (isAdjacent) {
                const newBoard = board.map(r => r.slice());
                [newBoard[selRow][selCol], newBoard[row][col]] = [newBoard[row][col], newBoard[selRow][selCol]];
                
                const { hasMatches } = checkForMatches(newBoard);
                
                if (hasMatches) {
                    setBoard(newBoard);
                    setMovesLeft(moves => moves - 1);
                    processBoard(newBoard);
                }
                
                setSelectedTile(null);
            } else {
                setSelectedTile({ row, col });
            }
        } else {
            setSelectedTile({ row, col });
        }
    };
    
     useEffect(() => {
        if (score >= SCORE_GOAL) {
            setGameState('win');
        } else if (movesLeft <= 0) {
            setGameState('lose');
        }
    }, [score, movesLeft]);

    const resetGame = () => {
        setScore(0);
        setMovesLeft(INITIAL_MOVES);
        setBoard(createBoard());
        setGameState('playing');
        setSelectedTile(null);
    }
    
    const GameEndOverlay = ({ status }: { status: 'win' | 'lose' }) => (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Card className="text-center p-8 max-w-sm">
                <CardContent className="flex flex-col items-center gap-4">
                     {status === 'win' ? (
                        <PartyPopper className="w-16 h-16 text-primary" />
                    ) : (
                        <RotateCcw className="w-16 h-16 text-destructive" />
                    )}
                    <h2 className="text-3xl font-bold">{status === 'win' ? 'Level Complete!' : 'Game Over'}</h2>
                    <p className="text-muted-foreground">Your Score: {score}</p>
                    <Button onClick={resetGame}>
                        {status === 'win' ? 'Next Level' : 'Try Again'}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
    

    return (
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 p-4">
            <div className="w-full lg:w-96 space-y-4">
                <Card>
                    <CardContent className="p-4 space-y-4">
                         <div className="flex justify-between items-center text-lg font-bold">
                            <div className="flex items-center gap-2 text-primary">
                                <Star />
                                <span>Score: {score.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Move />
                                <span>Moves: {movesLeft}</span>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm font-semibold mb-1">
                                <span>Goal: {SCORE_GOAL.toLocaleString()}</span>
                                <Progress value={(score / SCORE_GOAL) * 100} className="w-full mt-1" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <p className="text-sm text-muted-foreground text-center">Match 3 or more eco-icons to score points. Reach the goal before you run out of moves!</p>
                <Button onClick={resetGame} variant="outline" className="w-full">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset Game
                </Button>
            </div>
             <div className="relative">
                <div 
                    className="grid gap-1 bg-muted p-2 rounded-lg shadow-inner"
                    style={{ gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)` }}
                >
                    {board.map((row, rIndex) =>
                        row.map((tile, cIndex) => {
                            const { Icon, color } = tile.type;
                            return (
                                <div
                                    key={`${rIndex}-${cIndex}`}
                                    className={cn(
                                        "w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-background rounded-md cursor-pointer transition-transform duration-150",
                                        selectedTile?.row === rIndex && selectedTile?.col === cIndex && 'scale-110 ring-2 ring-primary'
                                    )}
                                    onClick={() => handleTileClick(rIndex, cIndex)}
                                >
                                    <Icon className={cn("w-7 h-7 md:w-8 md:h-8", color)} />
                                </div>
                            )
                        })
                    )}
                </div>
                 {gameState !== 'playing' && <GameEndOverlay status={gameState} />}
            </div>
        </div>
    );
}
