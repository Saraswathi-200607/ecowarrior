import { cn } from "@/lib/utils";

export function EcoBotCharacter({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn("text-primary", className)}
        >
            <style>{`
                .eco-bot-eye { animation: eco-bot-blink 4s infinite; }
                @keyframes eco-bot-blink { 0%, 95%, 100% { transform: scaleY(1); } 97.5% { transform: scaleY(0.1); } }
            `}</style>
            <path d="M12 8V4H8" />
            <rect width="16" height="12" x="4" y="8" rx="2" />
            <path d="M2 14h2" />
            <path d="M20 14h2" />
            <path d="M15 13v2" />
            <path d="M9 13v2" />
            <circle cx="10" cy="14" r="1" className="eco-bot-eye" fill="hsl(var(--primary-foreground))" stroke="hsl(var(--primary))" />
            <circle cx="14" cy="14" r="1" className="eco-bot-eye" fill="hsl(var(--primary-foreground))" stroke="hsl(var(--primary))" />
        </svg>
    );
}
