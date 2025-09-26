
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

export function RealisticFish({ className, size = 32 }: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            className={cn("drop-shadow-lg", className)}
        >
            <defs>
                <linearGradient id="fish-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{stopColor: '#f97316', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#fde047', stopOpacity: 1}} />
                </linearGradient>
            </defs>
            <path d="M21.08 11.23a1 1 0 0 0-1.12.18l-1.8 1.8a5.27 5.27 0 0 0-3.18-1.18c-3.8 0-6.19 2.87-7.23 4.14a.52.52 0 0 1-.7 0C5.92 14.87 3.53 12 0 12v1c3.1 0 4.93 2.58 6.13 4.05.74.9 1.55 1.95 2.87 1.95 1.5 0 2.4-1.23 3.32-2.31l.06-.07a9.54 9.54 0 0 0 2-2.84l1.8-1.8a1 1 0 0 0 .18-1.12z" fill="url(#fish-gradient)"/>
            <path d="M15.42 15.45c.3.91 1.09 2.1 2.58 2.1s2-1.39 2.37-2.13a1 1 0 0 0-1-.61 10.2 10.2 0 0 1-3.34.43 1 1 0 0 0-.61 1.21z" fill="#f97316"/>
            <path d="M15.16 8.5a1 1 0 0 0 .84-1.2A5.15 5.15 0 0 0 12.33 3a1 1 0 0 0-.25 2A3.15 3.15 0 0 1 14 7.3a1 1 0 0 0 1.16 1.2z" fill="#f97316"/>
            <circle cx="17.5" cy="12.5" r="1.5" fill="#1e293b"/>
            <circle cx="17.7" cy="12.3" r="0.5" fill="white"/>
        </svg>
    )
}

export function RealisticTurtle({ className, size = 32 }: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            className={cn("drop-shadow-lg", className)}
        >
            <path d="M15.14 7.1L13 5.5l-2.14 1.6L13 8.44l2.14-1.34z" fill="#166534"/>
            <path d="M11 5.5L8.86 7.1 11 8.44l-2.14 2.94L6.71 10.5 5.29 13.37l2.86.89 1 2.68L11 15.5l2-1.44 2 1.44 1.86-1.43-1-2.68 2.86-.89L17.29 10.5l-2.15-.88L13 8.44 11 5.5z" fill="#22c55e"/>
            <path d="M11 15.5L9.14 16.94l1 2.68L11 21l2-1.38 2 1.38.86-1.38-1-2.68L13 15.5l-2 1.44-2-1.44z" fill="#16a34a"/>
            <path d="M13 5.5l-2.14-2-1.57.9L11 5.5z" fill="#15803d"/>
            <path d="M15.14 7.1l1.57-.9L18.86 9l-2.15.88L15.14 7.1z" fill="#15803d"/>
            <circle cx="12" cy="4.5" r="2.5" fill="#16a34a"/>
            <circle cx="12" cy="4" r="0.75" fill="#1e293b"/>
        </svg>
    )
}

export function RealisticCrab({ className, size = 32 }: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            className={cn("drop-shadow-lg", className)}
        >
             <defs>
                <linearGradient id="crab-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#ef4444', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#b91c1c', stopOpacity: 1}} />
                </linearGradient>
            </defs>
            <path d="M22 10.5c0-4-3-4-3-4s-1 2-4 2-4-2-4-2-3 0-3 4c0 3.33 2 5.5 5 5.5h4c3 0 5-2.17 5-5.5z" fill="url(#crab-gradient)"/>
            <path d="M2.68 15.15a1 1 0 0 0 1.25-.19l2.4-3.6a1 1 0 0 0-1.66-1.1l-2.4 3.6a1 1 0 0 0 .41 1.29z" fill="#b91c1c"/>
            <path d="M21.32 15.15a1 1 0 0 1-1.25-.19l-2.4-3.6a1 1 0 1 1 1.66-1.1l2.4 3.6a1 1 0 0 1-.41 1.29z" fill="#b91c1c"/>
            <path d="M6 16s-4 0-4 3h3c-1-1 0-3 1-3z" fill="#ef4444" stroke="#991b1b" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M18 16s4 0 4 3h-3c1-1 0-3-1-3z" fill="#ef4444" stroke="#991b1b" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M8.5 12.5a.5.5 0 0 1 1 0 .5.5 0 0 1-1 0z" fill="#f8fafc"/>
            <path d="M14.5 12.5a.5.5 0 0 1 1 0 .5.5 0 0 1-1 0z" fill="#f8fafc"/>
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

    