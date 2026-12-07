import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/userContext";
import "./SideBar.css";

const SideBar = () => {
  const { user, logoutHandle } = useAuth();

  return (
    <div className="sidebar">
      <NavLink className="link" to="/feed">
        <img className="icon" src="public/FeedIcon.png" alt="" />
      </NavLink>
      <NavLink className="link" to="/search">
        <img className="icon" src="public/SearchIcon.png" alt="" />
      </NavLink>

      <button className="icon" id="createBtn" type="button">
        +
      </button>

      <NavLink className="link" to={`/profile/${user?.id}`}>
        <img className="icon" src="public/ProfileIcon.png" alt="" />
      </NavLink>

      <img
        className="icon btn"
        src="public/LogoutIcon.png"
        alt=""
        onClick={logoutHandle}
      />
    </div>
  );
};

export default SideBar;
