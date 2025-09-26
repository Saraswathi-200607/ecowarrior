
'use client';

import { cn } from "@/lib/utils";

interface IconProps {
    className?: string;
    size?: number;
}

export function TrashBottle({ className, size = 24 }: IconProps) {
  return (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={cn("lucide lucide-glass-water", className)}
    >
        <path d="M15.2 3.2a1 1 0 0 0-.9.5l-2.4 4.5 5.2-1.2a1 1 0 0 0 .5-1.7l-1-1.1a1 1 0 0 0-1.4 0Z"/>
        <path d="M4.1 14.8a7.5 7.5 0 0 1 .4-9.3l.3-.4a1 1 0 0 1 1.4 0l1 1.1a1 1 0 0 1-.5 1.7L5.5 9.1l2.4 4.5a1 1 0 0 1-.9.5z"/>
        <path d="m5 16 1 4h8l1-4"/>
        <path d="M5.8 19.3c.3.8.9 1.4 1.7 1.7"/>
    </svg>
  );
}


export function TrashTire({ className, size = 24 }: IconProps) {
  return (
     <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={cn("lucide lucide-circle-dot", className)}
     >
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="1"/>
    </svg>
  );
}
