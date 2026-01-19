import { notFound } from 'next/navigation';
import { getBlog } from '@/lib/data';
import { getCurrentUser } from '@/lib/auth';
import { BlogForm } from "@/components/blog/blog-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export default async function EditBlogPage({ params }: { params: { id: string }}) {
  const blog = await getBlog(params.id);
  const currentUser = await getCurrentUser();

  if (!blog) {
    notFound();
  }

  if (currentUser?.id !== blog.authorId) {
    return (
        <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
            <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Access Denied</AlertTitle>
                <AlertDescription>
                    You are not authorized to edit this post.
                </AlertDescription>
            </Alert>
        </div>
    )
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Edit Post</CardTitle>
          <CardDescription>Make changes to your post below. Your updates will be saved upon submission.</CardDescription>
        </CardHeader>
        <CardContent>
            <BlogForm blog={blog} />
        </CardContent>
      </Card>
    </div>
  );
}
