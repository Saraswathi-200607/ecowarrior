'use client';
import { CommunityPostCard } from '@/components/dashboard/community/community-post-card';
import { CommunityPostForm } from '@/components/dashboard/community/community-post-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/context/app-context';
import { Flame } from 'lucide-react';
import { useState } from 'react';

export type Post = {
  id: number;
  author: string;
  role: 'Student' | 'Teacher' | 'NGO';
  avatar: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
};

const initialPosts: Post[] = [
  {
    id: 1,
    author: 'Ananya Sharma',
    role: 'Student',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Ananya%20Sharma',
    content: "Just organized a small cleanup drive in our local park! We collected 3 bags of plastic waste. It feels great to make a difference, however small. What's everyone else up to?",
    timestamp: '2h ago',
    likes: 15,
    comments: 4,
  },
  {
    id: 2,
    author: 'GreenFuture NGO',
    role: 'NGO',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=GreenFuture%20NGO',
    content: "We're launching a 'Million Tree Challenge' next month! We're looking for partner schools to join us. Interested teachers, please get in touch. Let's make our cities greener together! #GoGreen",
    timestamp: '1d ago',
    likes: 42,
    comments: 12,
  },
   {
    id: 3,
    author: 'Mr. Verma',
    role: 'Teacher',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Mr%20Verma',
    content: "My class 8B students built some amazing DIY water filters as part of their Eco Journey task. So proud of their creativity and understanding of water conservation. Great job, everyone!",
    timestamp: '3d ago',
    likes: 28,
    comments: 7,
  },
];

export default function CommunityPage() {
  const { t } = useApp();
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const handleNewPost = (content: string) => {
    const userName = localStorage.getItem('userName') || 'Anonymous';
    const userRole = (localStorage.getItem('userRole') || 'student') as 'student' | 'teacher' | 'ngo';
    
    const roleMap = {
      student: 'Student',
      teacher: 'Teacher',
      ngo: 'NGO',
    }
    
    const newPost: Post = {
      id: posts.length + 1,
      author: userName,
      role: roleMap[userRole],
      avatar: `https://api.dicebear.com/8.x/initials/svg?seed=${userName}`,
      content,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Flame className="w-10 h-10" />
          {t('community_hub_title')}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {t('community_hub_subtitle')}
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <CommunityPostForm onPost={handleNewPost} />
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>{t('community_recent_posts_title')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {posts.map((post) => (
            <CommunityPostCard key={post.id} post={post} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
