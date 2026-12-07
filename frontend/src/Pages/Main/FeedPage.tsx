import WhatsNew from "../../Components/Header/WhatsNew";
import { useAuth } from "../../context/userContext";
import "./FeedPage.css";

const FeedPage = () => {
  const { user } = useAuth();

  return (
    <div className="feedContainer">
      <div className="mainSectionFeedPage">
        <WhatsNew />
        {user?.email}
      </div>

      <div className="secondarySectionFeedPage">sdfsdf</div>
    </div>
  );
};

export default FeedPage;
