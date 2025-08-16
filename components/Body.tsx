"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // import router

type Shape = {
  id: number;
  size: number;
  top: number;
  left: number;
  color: string;
};

export default function Body() {
  const router = useRouter(); // initialize router
  const [gradientAngle, setGradientAngle] = useState(45);
  const [shapes, setShapes] = useState<Shape[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setGradientAngle((prev) => (prev + 0.5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const colors = [
      "rgba(255, 99, 132, 0.35)",
      "rgba(54, 162, 235, 0.35)",
      "rgba(255, 206, 86, 0.35)",
      "rgba(75, 192, 192, 0.35)",
      "rgba(153, 102, 255, 0.35)",
      "rgba(255, 159, 64, 0.35)",
    ];
    const generatedShapes = Array.from({ length: 7 }).map((_, i) => ({
      id: i,
      size: Math.random() * 120 + 60,
      top: Math.random() * 100,
      left: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setShapes(generatedShapes);
  }, []);

  return (
    <section
      className="relative w-full min-h-screen overflow-visible flex flex-col items-center justify-center text-center py-16 px-6"
      style={{
        backgroundImage: `linear-gradient(${gradientAngle}deg, #0a0a0a, #1a1a1a, #0f0f0f, #111111)`,
        backgroundSize: "400% 400%",
        transition: "background-image 0.5s ease",
      }}
    >
      {shapes.map((shape) => (
        <div
          key={shape.id}
          className="absolute rounded-full blur-3xl"
          style={{
            width: shape.size,
            height: shape.size,
            backgroundColor: shape.color,
            top: `${shape.top}%`,
            left: `${shape.left}%`,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm z-0"></div>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-extrabold text-white mb-4 relative z-10"
      >
        Welcome to <span className="text-pink-500">DesiDiet</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-lg text-gray-300 max-w-2xl mb-8 relative z-10"
      >
        AI CHATBOT FOR DIETS — Ask me anything and get personalized suggestions!
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-3 bg-pink-500 text-white rounded-lg shadow-lg hover:bg-pink-600 transition-colors relative z-10"
        onClick={() => router.push("/chat")} // redirect to chat page
      >
        Start Chatting
      </motion.button>
    </section>
  );
}
