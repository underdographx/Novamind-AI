import React, { useEffect, useRef, useState } from "react";
import {
  Brain,
  Clock,
  Home,
  Info,
  Menu,
  Moon,
  Plus,
  Search,
  Send,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import { getBotReply } from "./chatbot.js";

const suggestedPrompts = [
  "What is AI?",
  "Explain Machine Learning",
  "What is Deep Learning?",
  "What is NLP?",
  "Tell me about Python",
  "Career Advice",
  "Interview Tips",
  "Tell me a Joke",
  "Motivate Me",
  "Help",
];

const firstMessage = {
  sender: "bot",
  text: "Hello! I am NovaMind AI. How can I assist you today?",
  time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
};

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-2xl border border-pink-300/15 bg-pink-500/10 text-pink-300">
        <Brain size={23} />
      </div>
      <div className="font-extrabold tracking-tight">NovaMind AI</div>
    </div>
  );
}

function makeTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Chat({ goHome, goAbout }) {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("novamind_messages");
    return saved ? JSON.parse(saved) : [firstMessage];
  });
  const [memory, setMemory] = useState(() => {
    const saved = localStorage.getItem("novamind_memory");
    return saved ? JSON.parse(saved) : {};
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showSidebar, setShowSidebar] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("novamind_messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("novamind_memory", JSON.stringify(memory));
  }, [memory]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function sendMessage(text = input) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMessage = { sender: "user", text: trimmed, time: makeTime() };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const result = getBotReply(trimmed, memory);
      const botMessage = {
        sender: "bot",
        text: result.reply,
        intent: result.intent,
        time: makeTime(),
      };
      setMemory(result.memory);
      setMessages((current) => [...current, botMessage]);
      setIsTyping(false);
    }, 650);
  }

  function startNewChat() {
    const fresh = [{ ...firstMessage, time: makeTime() }];
    setMessages(fresh);
    setMemory({});
    setInput("");
  }

  function clearChat() {
    startNewChat();
    localStorage.removeItem("novamind_messages");
    localStorage.removeItem("novamind_memory");
  }

  const conversationItems = messages
    .filter((message) => message.sender === "user")
    .filter((message) => message.text.toLowerCase().includes(searchText.toLowerCase()))
    .slice(-8)
    .reverse();

  return (
    <main className="min-h-screen p-3 text-white md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-48px)] max-w-7xl gap-4 lg:grid-cols-[300px_1fr]">
        <aside className={`${showSidebar ? "fixed inset-3 z-40" : "hidden"} surface rounded-2xl p-5 lg:static lg:block`}>
          <div className="flex items-center justify-between">
            <Logo />
            <button className="rounded-xl p-2 text-white/70 lg:hidden" onClick={() => setShowSidebar(false)}><Menu /></button>
          </div>

          <button onClick={startNewChat} className="pink-gradient mt-9 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-bold shadow-[0_10px_22px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5">
            <Plus size={18} /> New Chat
          </button>

          <div className="mt-9">
            <p className="mb-3 text-sm font-semibold text-white/82">Conversations</p>
            <div className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.045] px-3 py-3 text-white/45">
              <Search size={17} />
              <input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Search chats..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40" />
            </div>
          </div>

          <div className="custom-scrollbar mt-5 max-h-[45vh] space-y-2 overflow-auto pr-1">
            {conversationItems.length === 0 && <p className="rounded-xl bg-white/[0.035] p-4 text-sm leading-6 text-white/48">No saved user prompts yet.</p>}
            {conversationItems.map((item, index) => (
              <button key={`${item.time}-${index}`} onClick={() => sendMessage(item.text)} className="flex w-full items-center gap-3 rounded-xl bg-white/[0.03] px-3 py-3 text-left text-sm text-white/70 transition hover:bg-white/[0.055]">
                <Clock size={15} className="text-pink-300" />
                <span className="line-clamp-1 flex-1">{item.text}</span>
                <span className="text-xs text-white/40">{item.time}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-2 border-t border-white/10 pt-5 text-sm text-white/72">
            <button onClick={clearChat} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-white/[0.055]"><Trash2 size={17} /> Clear Conversation</button>
            <button onClick={goHome} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-white/[0.055]"><Home size={17} /> Back Home</button>
            <button onClick={goAbout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-white/[0.055]"><Info size={17} /> About NovaMind AI</button>
          </div>
        </aside>

        <section className="surface flex min-h-[calc(100vh-48px)] flex-col overflow-hidden rounded-2xl">
          <header className="flex items-center justify-between border-b border-white/10 px-4 py-4 md:px-7">
            <div className="flex items-center gap-3">
              <button className="rounded-xl p-2 lg:hidden" onClick={() => setShowSidebar(true)}><Menu /></button>
              <Logo />
              <div className="hidden text-sm text-white/55 sm:block">Your Intelligent Assistant</div>
            </div>
            <div className="flex gap-2">
              <button className="rounded-xl bg-white/[0.055] p-3 text-white/80 transition hover:bg-white/10" title="Theme"><Moon size={18} /></button>
              <button onClick={goHome} className="rounded-xl bg-white/[0.055] p-3 text-white/80 transition hover:bg-white/10" title="Home"><Home size={18} /></button>
            </div>
          </header>

          <div className="custom-scrollbar flex-1 space-y-5 overflow-y-auto px-4 py-5 md:px-8">
            {messages.map((message, index) => (
              <div key={`${message.time}-${index}`} className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                {message.sender === "bot" && <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-pink-500/10 text-pink-300"><Brain size={19} /></div>}
                <div className={`max-w-[82%] rounded-2xl px-5 py-4 shadow-[0_8px_22px_rgba(0,0,0,0.18)] md:max-w-[62%] ${message.sender === "user" ? "pink-gradient" : "bg-white/[0.05] border border-white/8"}`}>
                  <p className="leading-7">{message.text}</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-white/55">
                    <span>{message.time}</span>
                    {message.intent && <span className="rounded-full bg-white/10 px-2 py-1">{message.intent}</span>}
                  </div>
                </div>
                {message.sender === "user" && <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-pink-200"><User size={18} /></div>}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <div className="mt-1 grid h-9 w-9 place-items-center rounded-2xl bg-pink-500/10 text-pink-300"><Brain size={19} /></div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.055] px-5 py-4">
                  <div className="flex gap-2">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-pink-300" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-pink-300 [animation-delay:120ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-pink-300 [animation-delay:240ms]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-white/10 p-4 md:p-6">
            <div className="mb-4 flex flex-wrap gap-2.5">
              {suggestedPrompts.map((prompt) => (
                <button key={prompt} onClick={() => sendMessage(prompt)} className="rounded-xl bg-white/[0.045] px-3.5 py-2.5 text-sm text-white/76 transition hover:bg-white/[0.075]">
                  {prompt}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-3">
              <Sparkles className="hidden text-pink-300 sm:block" size={20} />
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") sendMessage();
                }}
                placeholder="Type your message..."
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-white outline-none placeholder:text-white/45"
              />
              <button onClick={() => sendMessage()} className="pink-gradient grid h-12 w-12 shrink-0 place-items-center rounded-xl shadow-[0_10px_22px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5" title="Send">
                <Send size={20} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
