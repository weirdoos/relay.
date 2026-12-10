export interface Comment {
  author: {
    id: string;
    username: string;
    avatarUrl: string;
  };
  likes: {
    commentId: string;
    authorId: string;
    created_At: Date;
  };
  id: string;
  text: string;
  createdAt: Date;
  updatedAt: Date;
  authorId: string;
  postId: string;
  _count: {
    likes: number;
  };
}
