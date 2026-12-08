import { useNavigate } from "react-router-dom";

import "./Components.css";

const Avatar = ({
  avatarUrl,
  id,
}: {
  avatarUrl: string | undefined;
  id: string | undefined;
}) => {
  const navigate = useNavigate();
  return (
    <div className="iconContainer">
      {avatarUrl !== null ? (
        <img
          className="avatar"
          onClick={() => navigate(`/profile/${id}`)}
          src={avatarUrl}
          alt="user avatar"
        />
      ) : (
        <img
          className="avatar"
          onClick={() => navigate(`/profile/${id}`)}
          src="/ProfileIcon.png"
          alt="user avatar"
        />
      )}
    </div>
  );
};

export default Avatar;
