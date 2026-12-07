import { Outlet, useNavigate } from "react-router-dom";
import "./MainLayout.css";
import { useAuth } from "../context/userContext";
import { useEffect } from "react";

const MainLayout = () => {
  const { isLogged } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLogged === false) {
      navigate("/login");
    }
  }, []);

  return (
    <div className="app-layout">
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
