
'use client';

import { cn } from "@/lib/utils";

export function PlayerRaft({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 60"
      className={cn("w-full h-full", className)}
      aria-label="Raft with student avatars"
    >
      <g className="raft-group">
        {/* Raft Body */}
        <path d="M10 50 C 5 55, 95 55, 90 50 L 85 30 L 15 30 Z" fill="#A0522D" stroke="#6F4E37" strokeWidth="2" />
        <line x1="20" y1="35" x2="80" y2="35" stroke="#6F4E37" strokeWidth="2" />
        <line x1="25" y1="45" x2="75" y2="45" stroke="#6F4E37" strokeWidth="2" />
      </g>
      
      {/* Student 1 (Kid) */}
      <g className="avatar-1">
        <circle cx="30" cy="20" r="8" fill="#F4A460" />
        <path d="M25 28 h 10 v 10 h -10 Z" fill="#228B22" />
      </g>
      
      {/* Student 2 (Teen) */}
      <g className="avatar-2">
        <circle cx="50" cy="18" r="9" fill="#D2B48C" />
        <path d="M44 27 h 12 v 13 h -12 Z" fill="#4682B4" />
      </g>
      
      {/* Student 3 (College) */}
      <g className="avatar-3">
        <circle cx="70" cy="21" r="8" fill="#8B4513" />
        <path d="M65 29 h 10 v 12 h -10 Z" fill="#B22222" />
      </g>
    </svg>
  );
}

