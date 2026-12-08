import type { UserCard } from "../types/UserCard.types";
import UserCardList from "./UserCard";

const MayInterestsArtist = ({ users }: { users: UserCard[] }) => {
  return (
    <div className="MayInterestsArtist">
      {users.map((user) => {
        return <UserCardList user={user} />;
      })}
    </div>
  );
};

export default MayInterestsArtist;
