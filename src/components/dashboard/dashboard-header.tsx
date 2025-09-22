import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { LanguageSwitcher } from './language-switcher';
import { AIVoiceAssistant } from './ai-voice-assistant';
import { TopicSearch } from './topic-search';
import { Leaf } from 'lucide-react';

export function DashboardHeader({ userName }: { userName: string }) {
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
        <AIVoiceAssistant />
        <UserNav userName={userName} />
      </div>
    </header>
  );
}
