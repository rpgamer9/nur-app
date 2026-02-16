import "../styles/globals.css";
import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/Layout/Navbar";
import { getThemePreference } from "../utils/localStorage";

function MyApp({ Component, pageProps }) {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const loadTheme = async () => {
      const savedTheme = await getThemePreference();
      setDarkMode(savedTheme === "dark");
    };
    loadTheme();
  }, []);

  useEffect(() => {
    if (mounted) {
      if (darkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [darkMode, mounted]);

  if (!mounted) {
    return null;
  }

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <Component {...pageProps} />
      </main>
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: darkMode ? "#1f2937" : "#fff",
            color: darkMode ? "#fff" : "#000",
            border: `1px solid ${darkMode ? "#374151" : "#e5e7eb"}`,
          },
        }}
      />
    </>
  );
}

export default MyApp;
