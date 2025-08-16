
import { useState, useEffect } from "react";
import "../styles/global.css";

function MyApp({ Component, pageProps }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <>
      <div className="header">
        <div className="header-inner container">
          <button onClick={toggleTheme} className="theme-toggle-btn">
            {theme === "light" ? " Dark" : "Light"}
          </button>
        </div>
      </div>

      <main className="container">
        <Component {...pageProps} />
      </main>
    </>
  );
}

export default MyApp;
