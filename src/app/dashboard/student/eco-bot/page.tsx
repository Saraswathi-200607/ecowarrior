'use client';

import { useState, useRef, useEffect } from 'react';
import { ecoBot } from '@/ai/flows/eco-bot-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/app-context';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Send, Sparkles } from 'lucide-react';
import { EcoBotCharacter } from '@/components/dashboard/student/eco-bot-character';

export default function EcoBotPage() {
  const { t } = useApp();
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversation, setConversation] = useState<{ type: 'user' | 'bot', text: string, audio?: string }[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    const userMessage = { type: 'user' as const, text: query };
    setConversation(prev => [...prev, userMessage]);
    setIsLoading(true);
    setQuery('');

    try {
      const result = await ecoBot({ question: query });
      const botMessage = { type: 'bot' as const, text: result.answer, audio: result.audioDataUri };
      setConversation(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('EcoBot Error:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'EcoBot could not answer your question. Please try again.',
      });
      setConversation(prev => prev.filter(m => m.text !== query)); // remove user question on error
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    const lastMessage = conversation[conversation.length - 1];
    if (lastMessage?.type === 'bot' && lastMessage.audio && audioRef.current) {
      audioRef.current.src = lastMessage.audio;
      audioRef.current.play().catch(console.error);
    }
  }, [conversation]);

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)]">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
                <Bot className="w-10 h-10" />
                {t('ecobot_title')}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                {t('ecobot_subtitle')}
            </p>
        </div>

        <Card className="flex-1 flex flex-col">
            <CardContent className="flex-1 flex flex-col-reverse gap-4 p-6 overflow-y-auto">
                {conversation.length > 0 ? (
                    [...conversation].reverse().map((msg, index) => (
                        <div key={index} className={`flex items-start gap-3 ${msg.type === 'bot' ? '' : 'justify-end'}`}>
                            {msg.type === 'bot' && (
                                <div className="p-2 bg-muted rounded-full">
                                    <Bot className="h-6 w-6 text-primary" />
                                </div>
                            )}
                            <div className={`rounded-lg px-4 py-2 max-w-lg ${msg.type === 'bot' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                                <p>{msg.text}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center text-center flex-1">
                        <EcoBotCharacter className="w-40 h-40" />
                        <p className="mt-4 text-muted-foreground font-medium">{t('ecobot_initial_message')}</p>
                    </div>
                )}
                 {isLoading && (
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-muted rounded-full">
                            <Bot className="h-6 w-6 text-primary" />
                        </div>
                        <div className="rounded-lg px-4 py-2 bg-muted flex items-center gap-2">
                           <Loader2 className="h-5 w-5 animate-spin text-primary" />
                           <p className="text-muted-foreground">{t('ecobot_thinking')}</p>
                        </div>
                    </div>
                )}
            </CardContent>
             <div className="p-4 border-t">
                <form onSubmit={handleAskQuestion} className="flex gap-2">
                    <Input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t('ecobot_placeholder')}
                        disabled={isLoading}
                        className="flex-1"
                    />
                    <Button type="submit" disabled={isLoading || !query.trim()}>
                        <Send className="mr-2 h-4 w-4" />
                        {t('ecobot_ask_button')}
                    </Button>
                </form>
            </div>
        </Card>
        <audio ref={audioRef} className="hidden">
            <source type="audio/mpeg" />
        </audio>
    </div>
  );
}
