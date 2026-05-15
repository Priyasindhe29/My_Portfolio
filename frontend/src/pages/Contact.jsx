// src/pages/Contact.jsx
import React from "react";
import { FaEnvelope, FaPhone, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="p-10 max-w-md mx-auto">
      <h2 className="text-3xl font-bold mb-5 text-center">Contact Me</h2>
      <div className="flex flex-col gap-4 text-gray-700 dark:text-gray-300">
        <div className="flex items-center gap-3">
          <FaEnvelope className="text-blue-500" />
          <span>priya@example.com</span>
        </div>
        <div className="flex items-center gap-3">
          <FaPhone className="text-green-500" />
          <span>+91 98765 43210</span>
        </div>
        <div className="flex items-center gap-3">
          <FaLinkedin className="text-blue-700" />
          <a
            href="https://www.linkedin.com/in/priya"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            linkedin.com/in/priya
          </a>
        </div>
        <div className="flex items-center gap-3">
          <FaMapMarkerAlt className="text-red-500" />
          <span>Harihara, Karnataka, India</span>
        </div>
      </div>
    </section>
  );
}
