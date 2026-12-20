"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const initialTheme: Theme = savedTheme === "dark" ? "dark" : "light";

    setTheme(initialTheme);

    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme: Theme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);

    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? (
        <Moon className="border-2 border-light-primary-light text-light-primary-light p-1 w-8 h-8 rounded-lg" />
      ) : (
        <Sun className="border-2 border-dark-gray-light text-dark-gray-light p-1 w-8 h-8 rounded-lg" />
      )}
    </button>
  );
};

export default ThemeToggle;
