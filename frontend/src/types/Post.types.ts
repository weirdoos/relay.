import type { Comment } from "./Comment.types";

export interface Post {
  description: string | null;
  id: string;
  title: string;
  dataUrl: string | null;
  created_At: Date;
  updated_At: Date;
  authorId: string;
  author: {
    username: string;
    email: string;
    avatarUrl: string;
  };
  comments: Comment[];
  _count: {
    comments: number;
    likes: number;
  };
}
