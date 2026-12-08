import type { UserCard } from "../types/UserCard.types";
import Avatar from "./Avatar";

const UserCardList = ({ user }: { user: UserCard }) => {
  return (
    <div className="userCard">
      <div className="icon-name">
        <Avatar avatarUrl={user.avatarUrl} id={user.id} />
        <h2>{user.username}</h2>
      </div>
      <div className="subscribe">
        <button className="btn subBtn" type="button">
          Подписаться
        </button>
      </div>
    </div>
  );
};

export default UserCardList;
