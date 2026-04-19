import { useState, useRef, useEffect } from "react";
import { getChatbotResponse } from "@/data/demoData";
import { MessageCircle, Send, Bot, User, Minimize2 } from "lucide-react";

interface Message { role: "user" | "assistant"; content: string; time: string }

export function useChatMessages() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: getChatbotResponse("hello"), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
  ]);

  const sendMessage = (text: string) => {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages(prev => [...prev, { role: "user", content: text, time }]);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: getChatbotResponse(text),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }]);
    }, 600 + Math.random() * 800);
  };

  return { messages, sendMessage };
}

function ChatMessages({ messages, input, setInput, sendMessage, scrollRef }: {
  messages: Message[]; input: string; setInput: (v: string) => void; sendMessage: (t: string) => void; scrollRef: React.RefObject<HTMLDivElement>;
}) {
  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput("");
  };

  return (
    <>
      <div ref={scrollRef} className="flex-1 overflow-auto p-3 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
              m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
            }`}>
              <div className="whitespace-pre-wrap" style={{ lineHeight: "1.5" }}>
                {m.content.split(/(\*\*.*?\*\*)/).map((part, j) =>
                  part.startsWith("**") && part.endsWith("**")
                    ? <strong key={j}>{part.slice(2, -2)}</strong>
                    : part
                )}
              </div>
              <p className={`text-xs mt-1 ${m.role === "user" ? "text-primary-foreground/60" : "text-muted-foreground"}`}>{m.time}</p>
            </div>
            {m.role === "user" && (
              <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-border">
        <div className="flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            className="flex-1 border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Ask about resistance patterns, treatments..." />
          <button onClick={handleSend} className="bg-primary text-primary-foreground p-2 rounded-lg hover:opacity-90">
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {["Cipro resistance?", "Rajasthan trends", "MDR info", "Treatment for UTI"].map(q => (
            <button key={q} onClick={() => { sendMessage(q); }}
              className="text-xs px-2 py-1 rounded-full bg-accent text-accent-foreground hover:bg-primary/10">
              {q}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const { messages, sendMessage } = useChatMessages();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-pulse-soft">
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] h-[520px] bg-card rounded-xl shadow-2xl border border-border flex flex-col overflow-hidden animate-fade-in">
          <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <div>
                <p className="text-sm font-semibold">ResistAI Assistant</p>
                <p className="text-xs opacity-80">Online • AI Clinical Support</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)}><Minimize2 className="w-4 h-4" /></button>
          </div>
          <ChatMessages messages={messages} input={input} setInput={setInput} sendMessage={sendMessage} scrollRef={scrollRef} />
        </div>
      )}
    </>
  );
}

export { ChatMessages };
