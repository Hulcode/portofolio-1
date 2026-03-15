import { useState, useEffect } from "react";
import { Moon } from "lucide-react";
import { Sun } from "lucide-react";

export default function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "true") {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDarkMode(false);
    }
  }, []);

  function handleChange() {
    const newTheme = !isDarkMode;

    setIsDarkMode(newTheme);

    document.documentElement.classList.toggle("dark");

    localStorage.setItem("theme", newTheme);
  }

  return (
    <button
      onClick={handleChange}
      className="fixed rounded-full transition-colors duration-300 focus:outline-hidden top-5 right-5 z-50 p-2"
    >
      {isDarkMode ? (
        <Sun className="text-amber-300 h-6 w-6" />
      ) : (
        <Moon className="text-blue-700 h-6 w-6" />
      )}
    </button>
  );
}
