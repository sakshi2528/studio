import { getBlogs, getUsers } from '@/lib/data';
import { BlogCard } from '@/components/blog/blog-card';
import type { User } from '@/lib/definitions';

export default async function Home() {
  const blogs = await getBlogs();
  const users = await getUsers();

  const userMap = users.reduce((acc, user) => {
    acc[user.id] = user;
    return acc;
  }, {} as Record<string, User>);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Welcome to SimpleBlog
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Discover stories, thinking, and expertise from writers on any topic.
        </p>
      </header>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => {
          const author = userMap[blog.authorId];
          return <BlogCard key={blog.id} blog={blog} author={author} />;
        })}
      </div>
    </div>
  );
}
