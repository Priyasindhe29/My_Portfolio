import React, { useState, useEffect, useRef } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import profilePic from "./assets/profile.jpg";
import cvPdf from "./assets/PriyaCV.pdf";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    darkMode ? html.classList.add("dark") : html.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isLoading]);

  const projects = [
    {
      title: "SkinSafe AI",
      short: "AI-based system for early melanoma detection.",
      full: "SkinSafe AI uses deep learning CNNs to analyze skin images and detect melanoma with >85% accuracy. Built with TensorFlow, Flask, and a React frontend. Helps dermatologists identify high-risk lesions early.",
      tech: ["Python", "TensorFlow", "React", "Flask"],
    },
    {
      title: "Automated Drug Dispenser",
      short: "IoT-based smart medication system.",
      full: "Award-winning automated drug dispenser with scheduled alerts, QR-based prescriptions, and an admin dashboard. Reduces medication errors and improves patient compliance.",
      tech: ["IoT", "Python", "Arduino", "React"],
    },
    {
      title: "Car Rental Management System",
      short: "Full-stack rental booking platform.",
      full: "End-to-end system managing vehicles, bookings, users, and payments. Built with React frontend and FastAPI backend with PostgreSQL database. Includes admin analytics dashboard.",
      tech: ["React", "FastAPI", "PostgreSQL", "Python"],
    },
  ];

  const skills = [
    { name: "Python", level: 95 },
    { name: "React / JS", level: 90 },
    { name: "GenAI / LLMs", level: 88 },
    { name: "FastAPI", level: 85 },
    { name: "AWS", level: 80 },
    { name: "TensorFlow", level: 78 },
  ];

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || isLoading) return;

    const userMsg = chatInput.trim();
    setChatMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");
    setIsLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_URL || "https://hopeful-sparkle-production-ff7a.up.railway.app";
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });

      const data = await res.json();
      setChatMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.response || data.error || "No response." },
      ]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ AI server not responding. Make sure the backend is running on port 8000." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="font-inter bg-gray-50 dark:bg-[#0f172a] text-gray-900 dark:text-white transition-colors duration-500">

      {/* HEADER */}
      <header className="fixed top-0 w-full h-16 bg-white dark:bg-[#1e293b] flex justify-end items-center px-8 shadow-md z-50">
        <nav className="flex items-center space-x-6">
          {["Home", "About", "Skills", "Projects", "Chatbot", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-3 py-1 rounded-md hover:outline hover:outline-2 hover:outline-purple-500 transition-all text-sm font-medium"
            >
              {item}
            </a>
          ))}
          <motion.button
            whileHover={{ rotate: 20, scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </motion.button>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="pt-28 min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 gap-12"
      >
        <motion.img
          src={profilePic}
          alt="Priya S"
          className="w-72 h-72 rounded-full object-cover shadow-2xl ring-4 ring-purple-500"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        />

        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <h1 className="text-5xl font-bold mb-2">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Priya S
            </span>
          </h1>
          <h2 className="text-2xl text-purple-400 mb-4 font-semibold">
            AI Product Engineer
          </h2>
          <p className="text-lg mb-6 text-gray-600 dark:text-gray-300">
            1.5+ years building Generative AI products. AWS Certified Cloud Practitioner. Patent holder.
            I create intelligent, modern applications with real-world impact.
          </p>

          <div className="flex gap-5 mb-6 text-2xl">
            <a href="https://github.com/Priyasindhe29" target="_blank" rel="noopener noreferrer"
              className="hover:text-purple-400 transition-colors"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/priya-s-423431258/" target="_blank" rel="noopener noreferrer"
              className="hover:text-purple-400 transition-colors"><FaLinkedin /></a>
            <a href="mailto:priyasindhe745@gmail.com"
              className="hover:text-purple-400 transition-colors"><FaEnvelope /></a>
          </div>

          <a
            href={cvPdf}
            download
            className="inline-block px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-400 text-white shadow-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Download CV
          </a>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-6 md:px-20 bg-gray-100 dark:bg-[#1e293b]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">About Me</h2>
          <p className="max-w-3xl text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            I'm an AI Product Engineer with 1.5+ years of experience building Generative AI solutions.
            I hold an <strong>AWS Certified Cloud Practitioner</strong> certification and am a patent holder.
            I specialize in RAG pipelines, LLM integrations, and full-stack web development — from FastAPI
            backends to beautiful React frontends.
          </p>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-20 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-10">Skills</h2>
          <div className="max-w-3xl grid md:grid-cols-2 gap-6">
            {skills.map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1 text-sm font-medium">
                  <span>{skill.name}</span>
                  <span className="text-purple-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <motion.div
                    className="bg-gradient-to-r from-purple-500 to-cyan-400 h-2.5 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 px-6 md:px-20 bg-gray-100 dark:bg-[#1e293b]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-10">Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="p-6 rounded-2xl bg-white dark:bg-[#0f172a] shadow-xl cursor-pointer"
                onClick={() => setSelectedProject(p)}
              >
                <h3 className="text-xl font-semibold text-purple-400 mb-2">{p.title}</h3>
                <p className="mb-4 text-gray-600 dark:text-gray-300">{p.short}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map((t, ti) => (
                    <span key={ti} className="text-xs bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                <button className="text-cyan-400 hover:underline text-sm font-medium">
                  View More →
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-white dark:bg-[#1e293b] rounded-2xl p-8 max-w-lg w-full shadow-2xl relative"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* ✅ Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-400 transition-colors"
                aria-label="Close"
              >
                <FaTimes size={20} />
              </button>

              <h3 className="text-2xl font-bold text-purple-400 mb-3">{selectedProject.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">{selectedProject.full}</p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t, i) => (
                  <span key={i} className="text-sm bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CHATBOT */}
      <section id="chatbot" className="py-20 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-2">Ask Me Anything 🤖</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">AI-powered chatbot trained on Priya's resume</p>

          <div className="max-w-xl mx-auto flex flex-col gap-4">
            <div className="h-72 overflow-y-auto bg-white dark:bg-[#0f172a] p-4 rounded-xl shadow-inner border border-gray-200 dark:border-gray-700">
              {chatMessages.length === 0 && (
                <p className="text-gray-400 text-sm text-center mt-8">
                  Try asking: "What are Priya's skills?" or "Tell me about her projects"
                </p>
              )}
              {chatMessages.map((m, i) => (
                <div
                  key={i}
                  className={`mb-3 p-3 rounded-xl max-w-[85%] text-sm leading-relaxed ${m.sender === "user"
                      ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white ml-auto"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                    }`}
                >
                  {m.text}
                </div>
              ))}

              {/* Loading indicator */}
              {isLoading && (
                <div className="mb-3 p-3 rounded-xl max-w-[85%] bg-gray-100 dark:bg-gray-700">
                  <div className="flex gap-1 items-center">
                    <span className="text-gray-400 text-sm">Thinking</span>
                    <span className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-purple-400 inline-block"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleChatSubmit} className="flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 p-3 rounded-xl bg-white dark:bg-[#0f172a] border border-gray-300 dark:border-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ask about Priya's skills, projects, experience..."
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isLoading ? "..." : "Send"}
              </button>
            </form>
          </div>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 md:px-20 bg-gray-100 dark:bg-[#1e293b]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">Contact</h2>
          <div className="flex flex-col gap-3 text-lg">
            <p>📧 <a href="mailto:priyasindhe745@gmail.com" className="text-purple-400 hover:underline">priyasindhe745@gmail.com</a></p>
            <p>💼 <a href="https://www.linkedin.com/in/priya-s-423431258/" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">LinkedIn Profile</a></p>
            <p>🐙 <a href="https://github.com/Priyasindhe29" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">GitHub Profile</a></p>
          </div>
        </motion.div>
      </section>

      <footer className="py-6 text-center text-sm text-gray-400">
        © 2026 Priya S · AI Product Engineer
      </footer>
    </div>
  );
}

export default App;
