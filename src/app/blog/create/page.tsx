import { BlogForm } from "@/components/blog/blog-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CreateBlogPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Create a New Post</CardTitle>
          <CardDescription>Share your thoughts with the world. Fill out the form below to publish a new blog post.</CardDescription>
        </CardHeader>
        <CardContent>
            <BlogForm />
        </CardContent>
      </Card>
    </div>
  );
}
