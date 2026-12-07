import { useEffect } from "react";
import { useAuth } from "../../context/userContext";
import { ApiClient } from "../../Features/api/app.api";

const FeedPage = () => {
  const { accessToken, setUser, user, isLoading } = useAuth();
  async function getMe() {
    const response = await ApiClient.get("/user/me");
    setUser(response.data);
  }

  useEffect(() => {
    getMe();
  }, []);
  if (isLoading === true) {
    return <h1 className="loading">Загрузка...</h1>;
  }
  return (
    <div>
      FeedPage {accessToken} {user?.username}
    </div>
  );
};

export default FeedPage;
