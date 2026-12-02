declare global {
  namespace Express {
    interface User {
      userId: string;
      refreshToken: string;
    }

    interface Request {
      user?: User;
    }
  }
}

export {};
