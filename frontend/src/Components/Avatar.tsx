import { useAuth } from "../context/userContext";
import "./Components.css";
const Avatar = () => {
  const { user } = useAuth();
  return <img className="avatar" src={user?.avatarUrl} alt="user avatar" />;
};

export default Avatar;
