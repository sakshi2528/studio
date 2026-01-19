import type { User, Blog, Comment, Rating } from './definitions';

const users: User[] = [
  { id: '1', name: 'Jane Doe', email: 'jane.doe@example.com', avatarUrl: 'https://picsum.photos/seed/avatar1/200/200' },
  { id: '2', name: 'John Smith', email: 'john.smith@example.com', avatarUrl: 'https://picsum.photos/seed/avatar2/200/200' },
  { id: '3', name: 'Alice Johnson', email: 'alice.j@example.com', avatarUrl: 'https://picsum.photos/seed/avatar3/200/200' },
];

const blogs: Blog[] = [
  {
    id: '1',
    title: 'The Future of Web Development',
    content: `The web is constantly evolving, and so are the tools and technologies we use to build it. In this post, we'll explore some of the most exciting trends in web development, from serverless architecture to the rise of AI-powered coding assistants. We are on the verge of a new era, where frameworks become more integrated and development experience is paramount. Static site generation, once a niche technique, is now mainstream, offering unparalleled performance and security. At the same time, the Jamstack architecture is enabling developers to build fast, scalable, and secure websites and applications.`,
    authorId: '1',
    tags: ['webdev', 'future', 'tech'],
    imageUrl: 'https://picsum.photos/seed/tech/1200/800',
    createdAt: '2023-10-01T10:00:00Z',
  },
  {
    id: '2',
    title: 'A Guide to Mindful Writing',
    content: `Writing is not just about putting words on a page. It's an act of creation, a way to connect with our thoughts and with others. This guide offers practical tips for cultivating a mindful writing practice, helping you to write with more clarity, focus, and joy. From setting intentions to embracing imperfection, we'll cover techniques that can transform your relationship with writing. Whether you're a seasoned author or just starting out, these practices can help you find your voice and tell your story with authenticity.`,
    authorId: '2',
    tags: ['writing', 'mindfulness', 'creativity'],
    imageUrl: 'https://picsum.photos/seed/writing/1200/800',
    createdAt: '2023-10-02T12:30:00Z',
  },
  {
    id: '3',
    title: 'Exploring Urban Landscapes',
    content: `Cities are complex, vibrant ecosystems, full of hidden stories and unexpected beauty. This post is a visual journey through the heart of urban landscapes, capturing the energy and diversity of city life. Through a series of photographs, we will explore the architectural marvels, the bustling streets, and the quiet corners that make each city unique. We'll also discuss the challenges and opportunities of urban development in the 21st century.`,
    authorId: '1',
    tags: ['travel', 'photography', 'urban'],
    imageUrl: 'https://picsum.photos/seed/city/1200/800',
    createdAt: '2023-10-03T15:00:00Z',
  },
  {
    id: '4',
    title: 'The Serenity of Nature',
    content: `Step away from the hustle and bustle and immerse yourself in the tranquility of nature. This article celebrates the profound impact that the natural world can have on our well-being. We'll journey through lush forests, across serene lakes, and up majestic mountains, reflecting on the lessons nature teaches us about resilience, change, and connection. Finding peace in the great outdoors is an essential part of a balanced life.`,
    authorId: '3',
    tags: ['nature', 'wellness', 'adventure'],
    imageUrl: 'https://picsum.photos/seed/forest/1200/800',
    createdAt: '2023-10-04T09:00:00Z',
  },
  {
    id: '5',
    title: 'Conquering the Peaks',
    content: 'An exhilarating account of a trek through the Himalayas, this post captures the challenge and triumph of high-altitude mountaineering. Follow along as we navigate treacherous passes, acclimatize to the thin air, and witness breathtaking panoramic views. This is a story of endurance, teamwork, and the raw power of the mountains.',
    authorId: '2',
    tags: ['mountains', 'hiking', 'adventure'],
    imageUrl: 'https://picsum.photos/seed/mountains/1200/800',
    createdAt: '2023-10-05T18:00:00Z',
  },
  {
    id: '6',
    title: 'The Art of a Perfect Espresso',
    content: 'From bean to cup, crafting the perfect espresso is both a science and an art. This blog post delves into the nuances of coffee making, exploring different bean origins, grinding techniques, and extraction methods. Whether you are a home barista or a coffee aficionado, these tips will help you elevate your coffee game.',
    authorId: '1',
    tags: ['coffee', 'lifestyle', 'food'],
    imageUrl: 'https://picsum.photos/seed/coffee/1200/800',
    createdAt: '2023-10-06T08:20:00Z',
  },
];

const comments: Comment[] = [
  { id: '1', blogId: '1', userId: '2', text: 'Great insights! The future is exciting.', createdAt: '2023-10-01T11:00:00Z' },
  { id: '2', blogId: '1', userId: '3', text: 'I agree, especially about the Jamstack.', createdAt: '2023-10-01T11:30:00Z' },
  { id: '3', blogId: '2', userId: '1', text: 'This is exactly what I needed. Thank you!', createdAt: '2023-10-02T13:00:00Z' },
];

const ratings: Rating[] = [
  { id: '1', blogId: '1', userId: '2', value: 5 },
  { id: '2', blogId: '1', userId: '3', value: 4 },
  { id: '3', blogId: '2', userId: '1', value: 5 },
  { id: '4', blogId: '3', userId: '2', value: 4 },
  { id: '5', blogId: '4', userId: '1', value: 5 },
  { id: '6', blogId: '4', userId: '2', value: 4 },
];

// Simulate API latency
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// User functions
export async function getUsers(): Promise<User[]> {
  await delay(100);
  return users;
}

export async function getUser(id: string): Promise<User | undefined> {
  await delay(100);
  return users.find(user => user.id === id);
}

// Blog functions
export async function getBlogs(): Promise<Blog[]> {
  await delay(200);
  return blogs;
}

export async function getBlog(id: string): Promise<Blog | undefined> {
  await delay(200);
  return blogs.find(blog => blog.id === id);
}

export async function getBlogsByAuthor(authorId: string): Promise<Blog[]> {
  await delay(200);
  return blogs.filter(blog => blog.authorId === authorId);
}

// Comment functions
export async function getComments(blogId: string): Promise<Comment[]> {
  await delay(150);
  return comments.filter(comment => comment.blogId === blogId);
}

// Rating functions
export async function getRatings(blogId: string): Promise<Rating[]> {
  await delay(150);
  return ratings.filter(rating => rating.blogId === blogId);
}

export async function getAverageRating(blogId: string): Promise<number> {
  await delay(150);
  const blogRatings = ratings.filter(rating => rating.blogId === blogId);
  if (blogRatings.length === 0) return 0;
  const sum = blogRatings.reduce((acc, rating) => acc + rating.value, 0);
  return sum / blogRatings.length;
}
