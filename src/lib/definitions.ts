export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
};

export type Blog = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  tags: string[];
  imageUrl: string;
  createdAt: string; // ISO 8601 date string
};

export type Comment = {
  id: string;
  blogId: string;
  userId: string;
  text: string;
  createdAt: string; // ISO 8601 date string
};

export type Rating = {
  id: string;
  blogId: string;
  userId: string;
  value: number; // 1-5
};
