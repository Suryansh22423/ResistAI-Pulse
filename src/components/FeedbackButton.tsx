import { useState } from "react";
import { MessageSquarePlus, X, Send } from "lucide-react";
import { toast } from "sonner";

export default function FeedbackButton() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    toast.success("Thank you for your feedback!");
    setText("");
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-6 z-40 bg-secondary text-secondary-foreground p-2.5 rounded-full shadow-lg hover:shadow-xl transition-all"
        title="Send Feedback"
      >
        <MessageSquarePlus className="w-4 h-4" />
      </button>
      {open && (
        <div className="fixed bottom-24 right-16 z-50 w-80 glass-card p-4 animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-sm">Send Feedback</span>
            <button onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
          </div>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Tell us how we can improve..."
            className="w-full border border-input rounded-lg p-2 text-sm bg-background resize-none h-24 focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button onClick={submit} className="mt-2 w-full bg-primary text-primary-foreground rounded-lg py-2 text-sm font-medium flex items-center justify-center gap-2 hover:opacity-90">
            <Send className="w-3.5 h-3.5" /> Submit
          </button>
        </div>
      )}
    </>
  );
}
