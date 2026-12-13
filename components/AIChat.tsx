import React, { useState, useRef, useEffect } from 'react';
import { getAIResponse } from '../geminiService';
import { X } from './Icons';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    {
      role: 'ai',
      text: 'Hello. I can help with McCOY unit selection, BTU sizing, installation, and service questions.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const response = await getAIResponse(userMsg);
    setMessages((prev) => [
      ...prev,
      { role: 'ai', text: response || 'Sorry, I could not process that right now. Please contact the team for help.' }
    ]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-4 left-4 z-[80] sm:bottom-6 sm:left-6">
      {isOpen ? (
        <div className="bento flex h-[min(32rem,calc(100vh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between gap-3 border-b border-hairline bg-[var(--surface)] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(229,9,20,0.1)] text-brand">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-body">Cooling Assistant</p>
                <p className="text-[11px] muted-2">Quick product & service guidance</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="btn btn-ghost btn-icon btn-sm"
              aria-label="Close assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow space-y-3 overflow-y-auto bg-[var(--surface-2)] p-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-3 text-[13px] leading-6 ${
                    msg.role === 'user'
                      ? 'bg-brand text-white'
                      : 'border border-hairline bg-[var(--surface)] text-[var(--text-2)]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping ? (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-hairline bg-[var(--surface)] px-3.5 py-3 text-[12px] muted-2">
                  Typing...
                </div>
              </div>
            ) : null}
          </div>

          <form onSubmit={handleSend} className="border-t border-hairline bg-[var(--surface)] p-3">
            <div className="flex gap-2">
              <label htmlFor="ai-chat-input" className="sr-only">Message the cooling assistant</label>
              <input
                id="ai-chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about BTU, price, or service..."
                className="field min-h-[42px]"
              />
              <button type="submit" className="btn btn-primary btn-sm shrink-0" aria-label="Send message">
                Send
              </button>
            </div>
            <p className="mt-2 text-[10px] leading-4 muted-2">
              For confirmed pricing or bookings, the team will assist you directly.
            </p>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-[rgba(255,255,255,0.12)] bg-[#0b0b0d] px-3.5 text-white shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-0.5 active:scale-[0.99] sm:px-4"
          aria-label="Open cooling assistant"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white">AI</span>
          <span className="hidden text-[11px] font-bold tracking-[0.08em] sm:inline">Assistant</span>
        </button>
      )}
    </div>
  );
};

export default AIChat;
