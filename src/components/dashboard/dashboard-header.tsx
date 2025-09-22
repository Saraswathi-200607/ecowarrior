import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { LanguageSwitcher } from './language-switcher';
import { AIVoiceAssistant } from './ai-voice-assistant';
import { TopicSearch } from './topic-search';

export function DashboardHeader({ userName }: { userName: string }) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card/80 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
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
