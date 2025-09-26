import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { LanguageSwitcher } from './language-switcher';
import { AIVoiceAssistant } from './ai-voice-assistant';
import { TopicSearch } from './topic-search';
import { Award, Leaf } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { useApp } from '@/context/app-context';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

export function DashboardHeader({ userName }: { userName: string }) {
  const { t } = useApp();
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex flex-1 items-center gap-4">
        <div className="hidden md:flex items-center gap-2">
            <Leaf className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold text-primary font-headline">
                Eco Journey
            </h1>
        </div>
        <TopicSearch />
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        <LanguageSwitcher />
         <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/dashboard/student/leaderboard">
                            <Award className="h-5 w-5" />
                            <span className="sr-only">{t('nav_student_leaderboard')}</span>
                        </Link>
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{t('nav_student_leaderboard')}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
        <AIVoiceAssistant />
        <UserNav userName={userName} />
      </div>
    </header>
  );
}
