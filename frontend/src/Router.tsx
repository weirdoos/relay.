import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import FeedPage from "./Pages/Main/FeedPage";
import ProfilePage from "./Pages/Main/ProfilePage";
import PostPage from "./Pages/Main/PostPage";
import SearchPage from "./Pages/Main/SearchPage";
import AuthLayout from "./Layouts/AuthLayout";
import RegisterPage from "./Pages/Auth/RegisterPage";
import NotFoundPage from "./Pages/NotFoundPage";
import LoginPage from "./Pages/Auth/LoginPage";
import LandingPage from "./Pages/LandingPage";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        element: <FeedPage />,
        path: "/feed",
      },
      {
        element: <ProfilePage />,
        path: "/profile/:id",
      },
      {
        element: <PostPage />,
        path: "/post/:postId",
      },
      {
        element: <SearchPage />,
        path: "/search",
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        element: <RegisterPage />,
        path: "/registration",
      },
      {
        element: <LoginPage />,
        path: "/login",
      },
    ],
  },
  {
    element: <NotFoundPage />,
    path: "*",
  },
  {
    element: <LandingPage />,
    path: "/",
  },
]);
