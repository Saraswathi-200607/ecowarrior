'use client';

import { cn } from "@/lib/utils";

export function WoodcutterCharacter({ className, ...props }: React.HTMLAttributes<SVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={cn("drop-shadow-lg", className)}
      {...props}
    >
        <g transform="translate(0, 2)">
            <path d="M12 11.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" fill="#D2B48C" stroke="#b09874" strokeWidth="0.5"/>
            <path d="M10 11.5v-2h4v2a2 2 0 0 1-4 0Z" fill="#ef4444" />
            <path d="M10 14v-2.5h4V14l-2 2.5-2-2.5Z" fill="#713f12" />
            <path d="M14 7l2-2 1 1-2 2m-5-1l-2 2-1-1 2-2" stroke="#451a03" strokeWidth="1" strokeLinecap="round"/>
        </g>
    </svg>
  );
}
