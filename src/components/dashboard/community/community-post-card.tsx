'use client';

import { Post } from '@/app/dashboard/community/page';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { MessageSquare, ThumbsUp } from 'lucide-react';

export function CommunityPostCard({ post }: { post: Post }) {
  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };
  
  const getRoleColor = (role: 'Student' | 'Teacher' | 'NGO') => {
      switch (role) {
          case 'Student': return 'text-green-600';
          case 'Teacher': return 'text-blue-600';
          case 'NGO': return 'text-purple-600';
          default: return 'text-muted-foreground';
      }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center gap-4 p-4 bg-muted/50">
        <Avatar>
          <AvatarImage src={post.avatar} />
          <AvatarFallback>{getInitials(post.author)}</AvatarFallback>
        </Avatar>
        <div className="grid gap-0.5">
          <p className="font-semibold">{post.author}</p>
          <p className={`text-xs font-medium ${getRoleColor(post.role)}`}>{post.role}</p>
        </div>
        <p className="text-xs text-muted-foreground ml-auto">{post.timestamp}</p>
      </CardHeader>
      <CardContent className="p-4">
        <p className="text-foreground/90">{post.content}</p>
      </CardContent>
      <CardFooter className="p-2 bg-muted/50 flex justify-end gap-2">
        <Button variant="ghost" size="sm">
          <ThumbsUp className="mr-2" /> {post.likes}
        </Button>
        <Button variant="ghost" size="sm">
          <MessageSquare className="mr-2" /> {post.comments}
        </Button>
      </CardFooter>
    </Card>
  );
}
