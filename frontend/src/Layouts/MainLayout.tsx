import { Outlet, useNavigate } from "react-router-dom";
import "./MainLayout.css";
import { useAuth } from "../context/userContext";
import { useEffect } from "react";
import SideBar from "../Components/SideBar/SideBar";

const MainLayout = () => {
  const { isLogged } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLogged === false) {
      navigate("/login");
    }
  }, [isLogged]);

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
