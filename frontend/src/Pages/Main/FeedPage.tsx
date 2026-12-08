import { useEffect, useState } from "react";
import WhatsNew from "../../Components/Header/WhatsNew";
import { useAuth } from "../../context/userContext";
import "./FeedPage.css";

import type { Post } from "../../types/Post.types";
import PostCard from "../../Components/Post/Post";
import MayInterestsArtist from "../../Components/MayInterestsArtist";
import type { UserCard } from "../../types/UserCard.types";
import { getProfilePage } from "../../Features/api/getProfilePage";

const FeedPage = () => {
  const { user } = useAuth();

  return (
    <div className="feedContainer">
      <div className="mainSectionFeedPage">
        <div className="PostsContainer"></div>
      </div>

      <div className="secondarySectionFeedPage"></div>
    </div>
  );
};

export default FeedPage;
