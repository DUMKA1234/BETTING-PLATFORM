import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../api/axios";

const Logout = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const performLogout = async () => {
      try {
        await logoutUser();
      } finally {
        setIsLoggedIn(false);
        navigate("/Login");
      }
    };
    performLogout();
  }, [navigate, setIsLoggedIn]);

  return (
    <div style={{ background: "#020617", height: "100vh", color: "white", textAlign: "center", paddingTop: "20%" }}>
      <h2>Logging out...</h2>
    </div>
  );
};

export default Logout;