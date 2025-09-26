
'use client';

import { cn } from "@/lib/utils";

export function PlayerRaft({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 60"
      className={cn("w-full h-full drop-shadow-lg", className)}
      aria-label="Raft with student avatars"
    >
        <defs>
            <filter id="raft-shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                <feOffset dx="2" dy="4" result="offsetblur"/>
                <feMerge>
                    <feMergeNode/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>

      <g className="raft-group" >
        {/* Raft Body - Side */}
        <path d="M10 50 C 5 55, 95 55, 90 50 L 87 35 L 13 35 Z" fill="#8B4513" />
        {/* Raft Body - Top */}
        <path d="M15 35 L 85 35 L 82 25 L 18 25 Z" fill="#A0522D" stroke="#6F4E37" strokeWidth="1" />
        
        <line x1="22" y1="28" x2="78" y2="28" stroke="#8B5A2B" strokeWidth="1.5" />
        <line x1="24" y1="32" x2="76" y2="32" stroke="#8B5A2B" strokeWidth="1.5" />
      </g>
      
      {/* Student 1 (Kid) */}
      <g className="avatar-1">
        <circle cx="30" cy="18" r="7" fill="#F4A460" stroke="#d38c51" strokeWidth="1"/>
        <path d="M25 25 h 10 v 8 h -10 Z" fill="#34D399" />
        <path d="M28 17 h 4" stroke="black" strokeWidth="0.5" strokeLinecap="round" />
      </g>
      
      {/* Student 2 (Teen) */}
      <g className="avatar-2">
        <circle cx="50" cy="16" r="8" fill="#D2B48C" stroke="#b09874" strokeWidth="1"/>
        <path d="M44 24 h 12 v 10 h -12 Z" fill="#60A5FA" />
        <path d="M48 15 h 4" stroke="black" strokeWidth="0.5" strokeLinecap="round" />
      </g>
      
      {/* Student 3 (College) */}
      <g className="avatar-3">
        <circle cx="70" cy="19" r="7" fill="#8B4513" stroke="#65330e" strokeWidth="1"/>
        <path d="M65 26 h 10 v 9 h -10 Z" fill="#F87171" />
        <path d="M68 18 h 4" stroke="white" strokeWidth="0.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

