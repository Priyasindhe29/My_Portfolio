import React, { useState, useRef, useEffect } from "react";

function ChatBot() {
  const [inputMessage, setInputMessage] = useState("");
  const [chat, setChat] = useState([]);
  const chatEndRef = useRef(null);

  // Scroll to bottom when new message added
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chat]);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: inputMessage }), // ✅ must match backend
      });

      const data = await res.json();

      setChat((prev) => [
        ...prev,
        { sender: "user", text: inputMessage },
        { sender: "ai", text: data.response },
      ]);

      setInputMessage("");
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="fixed bottom-5 right-5 w-80 bg-gray-100 dark:bg-[#1e293b] rounded-xl shadow-xl p-4 flex flex-col space-y-2 z-50">
      <div className="overflow-y-auto h-64 flex flex-col space-y-2">
        {chat.map((c, i) => (
          <div
            key={i}
            className={`p-2 rounded-lg max-w-[80%] ${
              c.sender === "user"
                ? "bg-purple-500 text-white self-end"
                : "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white self-start"
            }`}
          >
            {c.text}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="flex gap-2 mt-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask me anything..."
          className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-gray-800 text-black dark:text-white border border-gray-300 dark:border-gray-600"
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={sendMessage}
          className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatBot;
