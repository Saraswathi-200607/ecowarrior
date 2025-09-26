'use client';

import { cn } from "@/lib/utils";

export function ForestGuardianCharacter({ className, ...props }: React.HTMLAttributes<SVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={cn("drop-shadow-lg", className)}
      {...props}
    >
      <path d="M12 12.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" fill="#F4A460" stroke="#d38c51" strokeWidth="0.5"/>
      <path d="M9.5 12.5v-2h5v2a2.5 2.5 0 0 1-5 0Z" fill="#22c55e" />
      <path d="M9.5 15.5v-3h5v3l-2.5 3-2.5-3Z" fill="#166534" />
      <circle cx="11" cy="7" r="0.5" fill="black" />
      <circle cx="13" cy="7" r="0.5" fill="black" />
    </svg>
  );
}
