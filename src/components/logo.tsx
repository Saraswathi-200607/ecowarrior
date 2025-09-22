import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, title = "Eco Journey" }: { className?: string, title?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Leaf className="h-8 w-8 text-primary" />
      <h1 className="text-3xl font-bold text-primary font-headline">
        {title}
      </h1>
    </div>
  );
}
