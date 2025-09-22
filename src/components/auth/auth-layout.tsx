import type { ReactNode } from 'react';
import { Logo } from '@/components/logo';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-background p-4 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 bg-pan-and-zoom"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format&fit=crop')" }}
        data-ai-hint="vibrant forest"
      ></div>
      <div className="relative w-full max-w-md z-10">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        {children}
      </div>
    </main>
  );
}
