// src/pages/Hero.jsx
import React from "react";
import { FaGithub, FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import profilePic from "../assets/profile.jpg"; // Replace with your image path

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto p-10 gap-10">
      
      {/* Image Section - Left */}
      <div className="flex-1 flex justify-center md:justify-start">
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-yellow-500 shadow-lg">
          <img
            src={profilePic}
            alt="Priya"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 rounded-full border-2 border-yellow-200 animate-pulse"></div>
        </div>
      </div>

      {/* Text Section - Right */}
      <div className="flex-1 flex flex-col gap-5">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">
          Hey, I'm <span className="text-yellow-600">Priya</span>
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300">
          I'm a <span className="text-yellow-500">Frontend Developer</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-md">
          I build modern, responsive web applications with React, Tailwind, and FastAPI. 
          Passionate about clean design and smooth user experience.
        </p>
        
        {/* Social Icons */}
        <div className="flex gap-4 text-gray-700 dark:text-gray-300 text-2xl">
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="https://facebook.com/yourusername" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
        </div>

        {/* Download CV Button */}
        <a
          href="/Priya_Resume.pdf"
          download
          className="mt-5 inline-block bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-yellow-700 transition"
        >
          Download CV
        </a>
      </div>
    </section>
  );
}
