import MessageBubble from "./Message";

type ChatWindowProps = {
  messages: { id: number; sender: "user" | "bot"; text: string }[];
};

export default function ChatWindow({ messages }: ChatWindowProps) {
  return (
    <div className="flex-1 p-4 space-y-3 overflow-y-auto h-[400px]">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} sender={msg.sender} text={msg.text} />
      ))}
    </div>
  );
}
