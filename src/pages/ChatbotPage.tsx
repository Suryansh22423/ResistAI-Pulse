import { useState, useRef, useEffect } from "react";
import { useChatMessages, ChatMessages } from "@/components/ChatbotWidget";
import { Bot, MessageCircle } from "lucide-react";

export default function ChatbotPage() {
  const { messages, sendMessage } = useChatMessages();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  return (
    <div className="max-w-[900px] mx-auto p-4 md:p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <MessageCircle className="w-7 h-7 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">AI Clinical Assistant</h1>
          <p className="text-sm text-muted-foreground">Ask questions about antibiotic resistance, treatment protocols, and regional trends</p>
        </div>
      </div>

      <div className="stat-card flex flex-col" style={{ height: "calc(100vh - 220px)", minHeight: "400px" }}>
        <div className="bg-primary text-primary-foreground px-4 py-3 -mx-5 -mt-5 rounded-t-xl flex items-center gap-2 mb-0">
          <Bot className="w-5 h-5" />
          <div>
            <p className="text-sm font-semibold">ResistAI Assistant</p>
            <p className="text-xs opacity-80">Powered by clinical intelligence • Always available</p>
          </div>
        </div>
        <ChatMessages messages={messages} input={input} setInput={setInput} sendMessage={sendMessage} scrollRef={scrollRef} />
      </div>
    </div>
  );
}
