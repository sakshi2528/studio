import { notFound } from "next/navigation";
import { getUser, getBlogsByAuthor, getUsers } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BlogCard } from "@/components/blog/blog-card";
import type { User as UserType } from "@/lib/definitions";

export default async function ProfilePage({ params }: { params: { userId: string } }) {
  const user = await getUser(params.userId);
  if (!user) {
    notFound();
  }
  
  const [blogs, allUsers] = await Promise.all([
    getBlogsByAuthor(user.id),
    getUsers()
  ]);

  const userMap = allUsers.reduce((acc, u) => {
    acc[u.id] = u;
    return acc;
  }, {} as Record<string, UserType>);


  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-12 flex flex-col items-center text-center">
        <Avatar className="h-24 w-24 mb-4 border-4 border-primary/20">
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h1 className="font-headline text-4xl font-bold">{user.name}</h1>
        <p className="text-muted-foreground">{user.email}</p>
      </header>
      
      <section>
        <h2 className="font-headline text-2xl font-semibold mb-6">Posts by {user.name} ({blogs.length})</h2>
        {blogs.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => {
                const author = userMap[blog.authorId];
                return <BlogCard key={blog.id} blog={blog} author={author} />
            })}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">{user.name} hasn't published any posts yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}
