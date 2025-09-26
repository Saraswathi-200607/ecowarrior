'use client';

import { cn } from "@/lib/utils";

export function Tree({ className, ...props }: React.HTMLAttributes<SVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={cn("drop-shadow-md", className)}
      {...props}
    >
      <rect x="11" y="14" width="2" height="6" rx="1" fill="#8B4513" />
      <path d="M12 2C8.686 2 6 4.686 6 8c0 4 6 10 6 10s6-6 6-10c0-3.314-2.686-6-6-6z" fill="#22c55e" />
       <path d="M12 3.5C9.5 3.5 8 5.5 8 8c0 3 4 7 4 7s4-4 4-7c0-2.5-1.5-4.5-4-4.5z" fill="#16a34a" />
    </svg>
  );
}
