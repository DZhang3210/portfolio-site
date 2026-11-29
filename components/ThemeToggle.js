"use client";
import { Moon, Sun } from "lucide-react";

// The theme is the `dark` class on <html>, set before first paint by the script in layout.js.
// CSS picks the icon, so the button needs no state and matches on first load.
const ThemeToggle = () => {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {} // storage blocked: the switch still works for this visit
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      className="border-2 border-gray-500 hover:bg-main hover:border-transparent hover:text-white transition rounded-lg p-1 sm:p-2"
    >
      <Moon className="w-5 h-5 sm:w-7 sm:h-7 dark:hidden" />
      <Sun className="hidden w-5 h-5 sm:w-7 sm:h-7 dark:block" />
    </button>
  );
};

export default ThemeToggle;
