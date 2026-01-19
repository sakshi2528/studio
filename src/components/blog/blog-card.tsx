import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { Blog, User } from '@/lib/definitions';
import { getAverageRating } from '@/lib/data';
import { StarRating } from '../rating/star-rating';
import { format } from 'date-fns';

type BlogCardProps = {
  blog: Blog;
  author: User;
};

export async function BlogCard({ blog, author }: BlogCardProps) {
  const averageRating = await getAverageRating(blog.id);

  return (
    <Link href={`/blog/${blog.id}`} className="group block">
      <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={blog.imageUrl}
              alt={blog.title}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint="blog post image"
            />
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-6">
          <div className="mb-4 flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
          <CardTitle className="mb-2 font-headline text-2xl leading-tight">
            {blog.title}
          </CardTitle>
          <p className="text-muted-foreground line-clamp-3">
            {blog.content}
          </p>
        </CardContent>
        <CardFooter className="flex items-center justify-between bg-muted/50 p-6">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={author.avatarUrl} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{author.name}</p>
              <p className="text-xs text-muted-foreground">
                {format(new Date(blog.createdAt), 'MMMM d, yyyy')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <StarRating initialRating={averageRating} readOnly />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
