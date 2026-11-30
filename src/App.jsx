import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Import Components
import PageRoute from "./Routes/PageRoute";
import MobileNav from "./components/mobile/MobileNav";
import DesktopSideBar from "./components/DesktopSideBar";
import { DarkContext } from "./USE_CONTEXT_HOOkS/DarkContext";

// Protected Components
import ProtectedDeskTopSideBar from "./components/ProtectedNavbar/ProtectedDeskTopSideBar";
import ProtectedMobileNav from "./components/ProtectedNavbar/ProtectedMobileNav";
import AdminRoute from "./Routes/AdminRoute";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.toLowerCase().startsWith("/admin");

  // Check Login Status from LocalStorage
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("token")
  );

  // Theme
  const storedTheme = localStorage.getItem("isDark") || "light";
  const [theme, setTheme] = useState(storedTheme);

  const isDark = theme === "dark";

  useEffect(() => {
    localStorage.setItem("isDark", theme);
  }, [theme]);

  // Sidebar Open/Close
  const [open, setIsopen] = useState(false);

  const handleIsClick = (isOpen) => {
    setIsopen(isOpen);
  };

  // Listen for Login and Logout Events
  useEffect(() => {

    const checkAuth = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("authChange", checkAuth);

    // Also check when another tab changes localStorage
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("authChange", checkAuth);
      window.removeEventListener("storage", checkAuth);
    };

  }, []);

  if (isAdminRoute) {
    return (
      <DarkContext.Provider value={{ theme, setTheme }}>
        <AdminRoute />
      </DarkContext.Provider>
    );
  }

  return (
    <DarkContext.Provider value={{ theme, setTheme }}>

      <div className={`${isDark ? "dark" : ""}`}>

        {/* Mobile Navbar */}
        {isLoggedIn ? (
          <ProtectedMobileNav />
        ) : (
          <MobileNav />
        )}

        <div>

          {/* Desktop Sidebar */}
          <nav>
            {isLoggedIn ? (
              <ProtectedDeskTopSideBar
                onIsClick={handleIsClick}
              />
            ) : (
              <DesktopSideBar
                onIsClick={handleIsClick}
              />
            )}
          </nav>

          {/* Main Content */}
          <main className="bg-slate-100 dark:bg-[#1c1c31] min-h-screen mt-10 lg:mt-0 transition-all duration-200">

            <div
              className={`mx-auto lg:max-w-[75rem] 2xl:max-w-full transition-all duration-200 allsection ${
                !open ? "lg:pl-65" : "lg:pl-15"
              }`}
            >
              <PageRoute />
            </div>

          </main>

        </div>

      </div>

    </DarkContext.Provider>
  );
}

export default App;