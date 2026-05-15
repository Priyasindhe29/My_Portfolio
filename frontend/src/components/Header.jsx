// src/components/Header.jsx
import React from "react";

export default function Header({ darkMode, setDarkMode }) {
  return (
    <header className="fixed top-0 w-full flex justify-between items-center p-5 bg-gray-100 dark:bg-gray-800 z-50 shadow">
      <div className="text-xl font-bold">
        <a href="#hero">Priya S</a>
      </div>
      <nav className="flex gap-4">
        <a href="#hero" className="hover:underline">Home</a>
        <a href="#about" className="hover:underline">About</a>
        <a href="#projects" className="hover:underline">Projects</a>
        <a href="#contact" className="hover:underline">Contact</a>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-2 py-1 bg-gray-300 dark:bg-gray-700 rounded"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </nav>
    </header>
  );
}
