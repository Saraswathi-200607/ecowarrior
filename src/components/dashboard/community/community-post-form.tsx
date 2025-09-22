'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useApp } from '@/context/app-context';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import { useState } from 'react';

interface CommunityPostFormProps {
  onPost: (content: string) => void;
}

export function CommunityPostForm({ onPost }: CommunityPostFormProps) {
  const { t } = useApp();
  const { toast } = useToast();
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsLoading(true);
    // Simulate a network request
    setTimeout(() => {
      onPost(content);
      setContent('');
      setIsLoading(false);
      toast({
        title: t('community_post_form_success_toast'),
      });
    }, 500);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('community_post_form_title')}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t('community_post_form_placeholder')}
            rows={4}
            disabled={isLoading}
          />
          <div className="flex justify-end">
            <Button type="submit" disabled={isLoading || !content.trim()}>
              <Send className="mr-2" />
              {t('community_post_form_button')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
