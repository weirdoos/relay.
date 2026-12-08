import { useParams } from "react-router-dom";

import type { User } from "../../types/User.types";
import type { Post } from "../../types/Post.types";
import PostCard from "../../Components/Post/Post";
import "./ProfilePage.css";
import { useAuth } from "../../context/userContext";
import { useProfile } from "../../Features/hooks/useProfile";
import NotFoundPage from "../NotFoundPage";
import axios from "axios";
import WhatsNew from "../../Components/Header/WhatsNew";
import ProfilePageLoader from "./ProfilePageLoader";

const ProfilePage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { data, isLoading, isError, error } = useProfile(id ?? "");
  const isOwner = user?.id === id;

  if (!id) return <NotFoundPage />;

  if (isLoading) return <ProfilePageLoader />;

  if (isError) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return <NotFoundPage />;
    }
  }

  const profileUser: User = data.profile;
  const posts: Post[] = data.posts;
  console.log(profileUser);
  return (
    <div className="ProfilePage">
      <div className="header">
        <div className="background">
          <div className="avatarContainer">
            {profileUser.avatarUrl !== null ? (
              <img
                className="ProfileAvatar"
                src={profileUser?.avatarUrl}
                alt="user avatar"
              />
            ) : (
              <img
                className="ProfileAvatar"
                src="/ProfileIcon.png"
                alt="user avatar"
              />
            )}
          </div>
        </div>
        <div className="userData">
          <h1>@{profileUser?.username}</h1>
          {isOwner ? (
            <button className="ProfileButton" type="button">
              Редактировать профиль
            </button>
          ) : (
            <button className="ProfileButton" type="button">
              Подписаться
            </button>
          )}
        </div>
        <div className="bio">
          <h3 className="bio">
            {profileUser?.bio === null
              ? "здесь пока что пусто :("
              : profileUser?.bio}
          </h3>
        </div>
      </div>

      <div className="postContainer">
        <WhatsNew url={profileUser?.avatarUrl} id={profileUser.id} />
        <h1>
          {posts.length < 1
            ? "У пользователи нет публикаций"
            : "Публикации пользователя"}
        </h1>
        {posts.map((post) => {
          return <PostCard key={post.id} post={post} />;
        })}
      </div>
    </div>
  );
};

export default ProfilePage;
