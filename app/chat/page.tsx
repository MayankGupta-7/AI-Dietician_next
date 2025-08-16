

"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Message = {
  id: number;
  sender: "user" | "bot";
  text: string;
};

type Chat = {
  id: number;
  title: string;
  messages: Message[];
};

export default function ChatPage() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((chat) => chat.id === activeChatId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages]);

  const startNewChat = () => {
    const newChat: Chat = {
      id: Date.now(),
      title: `Chat ${chats.length + 1}`,
      messages: [],
    };
    setChats((prev) => [...prev, newChat]);
    setActiveChatId(newChat.id);
  };

  const handleSend = () => {
    if (!input.trim() || activeChatId === null) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: "user",
      text: input.trim(),
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId
          ? { ...chat, messages: [...chat.messages, userMessage] }
          : chat
      )
    );

    setInput("");

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        sender: "bot",
        text: `You said: "${userMessage.text}"`,
      };
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === activeChatId
            ? { ...chat, messages: [...chat.messages, botMessage] }
            : chat
        )
      );
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-gray-100">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar / Chat history */}
        <div className="w-64 bg-gray-900 p-4 flex flex-col">
          <button
            onClick={startNewChat}
            className="mb-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            + New Chat
          </button>

          <div className="flex-1 overflow-y-auto space-y-2">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveChatId(chat.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  chat.id === activeChatId
                    ? "bg-blue-500 text-white"
                    : "bg-black text-white hover:bg-green-700"
                }`}
              >
                {chat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Chat window */}
        <div className="flex-1 flex flex-col">
          {activeChat ? (
            <>
              <div
                className="flex-grow overflow-y-auto p-6 flex flex-col gap-3 rounded-xl"
                style={{
                  background: "linear-gradient(to bottom right, #fef9c3, #bbf7d0, #bfdbfe, #fbcfe8)",
                }}
              >
                {activeChat.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`max-w-[70%] px-4 py-2 rounded-lg ${
                      msg.sender === "user"
                        ? "self-end bg-blue-300 text-black"
                        : "self-start bg-blue-200 text-black"
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
                <div ref={messagesEndRef}></div>
              </div>

              <div className="p-4 bg-black-100 flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black text-black"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}    
                />
                <button
                  onClick={handleSend}
                  className="px-6 py-3 bg-black text-white rounded-lg shadow-lg hover:bg-green-600 transition-colors"
                >
                  Send
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-gray-400">
              Start a new chat or select an existing one.
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
