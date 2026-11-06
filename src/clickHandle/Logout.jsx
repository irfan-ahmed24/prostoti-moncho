import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Remove Login Data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("profile_image_url");

    // Update Navbar and Sidebar
    window.dispatchEvent(new Event("authChange"));

    // Redirect to Login
    navigate("/Login", { replace: true });

  }, [navigate]);

  return null;
}

export default Logout;