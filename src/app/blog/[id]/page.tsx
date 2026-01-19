import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getBlog, getUser, getComments, getUsers, getAverageRating } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { StarRating } from '@/components/rating/star-rating';
import { CommentSection } from '@/components/comments/comment-section';
import { getCurrentUser } from '@/lib/auth';
import type { User, Comment } from '@/lib/definitions';
import { format } from 'date-fns';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';

export default async function BlogPage({ params }: { params: { id: string } }) {
  const blog = await getBlog(params.id);
  if (!blog) {
    notFound();
  }

  const [author, commentsData, allUsers, averageRating, currentUser] = await Promise.all([
    getUser(blog.authorId),
    getComments(blog.id),
    getUsers(),
    getAverageRating(blog.id),
    getCurrentUser(),
  ]);

  if (!author) {
    notFound();
  }

  const userMap = allUsers.reduce((acc, user) => {
    acc[user.id] = user;
    return acc;
  }, {} as Record<string, User>);

  const commentsWithUsers = commentsData.map(comment => ({
    ...comment,
    user: userMap[comment.userId],
  })).filter(comment => comment.user);

  const isAuthor = currentUser?.id === blog.authorId;

  return (
    <article className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
      <header className="mb-8">
        <div className="mb-4 flex flex-wrap gap-2">
          {blog.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-sm">
              {tag}
            </Badge>
          ))}
        </div>
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-4">
          {blog.title}
        </h1>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
            <Link href={`/profile/${author.id}`} className="flex items-center gap-3 hover:underline">
                <Avatar>
                <AvatarImage src={author.avatarUrl} alt={author.name} />
                <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                <p className="font-semibold text-foreground">{author.name}</p>
                <p>{format(new Date(blog.createdAt), 'MMMM d, yyyy')}</p>
                </div>
            </Link>
            </div>
            <StarRating initialRating={averageRating} />
        </div>
      </header>

      <div className="relative mb-8 h-64 md:h-96 w-full overflow-hidden rounded-lg shadow-lg">
        <Image
          src={blog.imageUrl}
          alt={blog.title}
          fill
          priority
          className="object-cover"
          data-ai-hint="blog post header image"
        />
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none mb-12 text-foreground/80">
        <p>{blog.content}</p>
      </div>

        {isAuthor && (
            <div className="mb-8 flex justify-end gap-2">
                <Link href={`/blog/${blog.id}/edit`}>
                    <Button variant="outline">
                        <Edit className="mr-2 h-4 w-4"/>
                        Edit
                    </Button>
                </Link>
                <Button variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4"/>
                    Delete
                </Button>
            </div>
        )}

      <Separator className="my-12" />

      <CommentSection 
        blogId={blog.id} 
        initialComments={commentsWithUsers} 
        currentUser={currentUser} 
      />
    </article>
  );
}
