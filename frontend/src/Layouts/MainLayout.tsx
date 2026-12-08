import { Outlet, useNavigate } from "react-router-dom";
import "./MainLayout.css";
import { useAuth } from "../context/userContext";
import { useEffect } from "react";
import SideBar from "../Components/SideBar/SideBar";

const MainLayout = () => {
  const { isLogged, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLogged === false) {
      navigate("/login");
    }
  }, [isLogged]);

  if (isLoading === true) {
    return <h1 className="loading">Загрузка...</h1>;
  }

  return (
    <div className="app-layout">
      <div className="logo">
        <img src="/favicon.png" alt="relay." />
      </div>
      <SideBar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
