export interface User {
  bio: string | null;
  id: string;
  email: string;
  username: string;
  avatarUrl: string | undefined;
  created_At: Date;
  updated_At: Date;
}
