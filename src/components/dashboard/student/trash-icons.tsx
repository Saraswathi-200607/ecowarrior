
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
        fill="#A1B5C1"
        stroke="#4A5568"
        strokeWidth="0.5" 
        className={cn("drop-shadow-md", className)}
    >
        <path d="M8 3h8v3H8z" fill="#60a917"/>
        <path d="M10 6h4l-1 2H11z" fill="#E2E8F0"/>
        <path d="M8 8h8l1 14H7l1-14z" />
        <path d="M9 10h6v1H9z" fill="#718096"/>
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
        fill="#2D3748" 
        stroke="#1A202C" 
        strokeWidth="1"
        className={cn("drop-shadow-md", className)}
     >
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="6" fill="#4A5568"/>
        <path d="M12 2 L 12 5 M22 12 l-3 0 M12 22 l 0 -3 M2 12 l 3 0" stroke="#1A202C" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M19.07 4.93 L 17 7 M4.93 19.07 L 7 17 M19.07 19.07 L 17 17 M4.93 4.93 L 7 7" stroke="#1A202C" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function RealisticFish({ className, size = 24 }: IconProps) {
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
            className={cn("animate-pulse", className)}
        >
            <g transform="rotate(45 12 12)">
                <path d="M6.5 12.5C6.5 12.5 2 11 2 8C2 5 6.5 4.5 6.5 4.5L14 12L6.5 19.5C6.5 19.5 2 17 2 14C2 11 6.5 12.5 6.5 12.5Z" fill="#F59E0B" stroke="#D97706"/>
                <path d="M14 12L22 7V17L14 12Z" fill="#FBBE24" stroke="#D97706"/>
                <circle cx="8" cy="9" r="1" fill="black" />
            </g>
        </svg>
    )
}

export function LogObstacle({ className, size = 24 }: IconProps) {
    return (
         <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 12"
            className={cn(className)}
        >
            <path d="M2 2 H 22 L 20 10 H 4 Z" fill="#8B5A2B" stroke="#5A381B" strokeWidth="0.5"/>
            <circle cx="3" cy="6" r="1.5" fill="#A0522D" stroke="#5A381B" strokeWidth="0.5" />
            <path d="M2.5 6 A 0.5 0.5 0 1 0 3.5 6" stroke="#5A381B" strokeWidth="0.3" />
        </svg>
    )
}
