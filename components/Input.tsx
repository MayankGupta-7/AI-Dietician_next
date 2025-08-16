import { PaperAirplaneIcon } from "@heroicons/react/24/solid";
import { useState } from "react";

type ChatInputProps = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: ChatInputProps) {
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <div className="flex border-t border-gray-300">
      <input
        type="text"
        className="flex-1 p-3 outline-none text-black placeholder-gray-500"
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button
        onClick={sendMessage}
        className="p-3 bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center"
      >
        <PaperAirplaneIcon className="w-5 h-5 rotate-90" />
      </button>
    </div>
  );
}
