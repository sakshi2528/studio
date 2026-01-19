'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import type { Comment, User } from '@/lib/definitions';
import { formatDistanceToNow } from 'date-fns';

type CommentWithUser = Comment & { user: User };

type CommentSectionProps = {
  blogId: string;
  initialComments: CommentWithUser[];
  currentUser: User | null;
};

export function CommentSection({ blogId, initialComments, currentUser }: CommentSectionProps) {
  const [comments, setComments] = useState<CommentWithUser[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    if (!currentUser) {
      toast({
        title: 'Login Required',
        description: 'You must be logged in to post a comment.',
        variant: 'destructive',
      });
      return;
    }

    const optimisticComment: CommentWithUser = {
      id: `temp-${Date.now()}`,
      blogId,
      userId: currentUser.id,
      text: newComment,
      createdAt: new Date().toISOString(),
      user: currentUser,
    };

    setComments((prev) => [optimisticComment, ...prev]);
    setNewComment('');

    toast({
      title: 'Success!',
      description: 'Your comment has been posted.',
    });
    // In a real app, you would make an API call here to save the comment
    // and then update the comment list with the actual comment from the server response.
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Comments ({comments.length})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {currentUser && (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className='flex gap-4'>
                <Avatar>
                    <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
                    <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <Textarea
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
                />
            </div>
            <Button type="submit" className="self-end" disabled={!newComment.trim()}>
              Post Comment
            </Button>
          </form>
        )}
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-4">
              <Avatar>
                <AvatarImage src={comment.user.avatarUrl} alt={comment.user.name} />
                <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{comment.user.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">{comment.text}</p>
              </div>
            </div>
          ))}
          {comments.length === 0 && (
            <p className="text-center text-sm text-muted-foreground py-4">
              Be the first to comment.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
