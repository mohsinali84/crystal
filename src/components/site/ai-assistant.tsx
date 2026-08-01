"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

type Message = {
  role: "user" | "bot";
  text: string;
};

// Pre-trained knowledge base about Crystal Farm
const KNOWLEDGE: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["rate", "price", "cost", "charges", "fee", "how much", "booking rate"],
    answer:
      "Our rates:\n\n📋 10 Hour Slot (Check-in: 8 AM / 6 PM · Check-out: 8 PM / 6 AM)\n• Weekday Morning: Rs. 40,000\n• Weekday Night: Rs. 50,000\n• Weekend Morning: Rs. 55,000\n• Weekend Night: Rs. 65,000\n\n📋 22 Hour Slot (Full day & night)\n• Weekday: Rs. 100,000\n• Weekend: Rs. 120,000\n\nSame rates apply for Public Holidays. Tap 'Book via WhatsApp' to reserve!",
  },
  {
    keywords: ["location", "where", "address", "map", "directions", "how to reach"],
    answer:
      "📍 Crystal Farm is located at:\nSafari Block, Dua Greens Society, Gadap, Pakistan\n\nJust 10 minutes drive from Gulshan-e-Maymar, Karachi. You can view the exact location on Google Maps in our Contact section!",
  },
  {
    keywords: ["facility", "facilities", "amenities", "features", "what do you have", "pool", "bbq", "games"],
    answer:
      "🏊 Facilities you'll love:\n• Designer Big Pool + separate Kids pool with rain shower\n• 3 washrooms + changing rooms + shower area\n• BBQ Area\n• Big Lush Green Lawn\n• Indoor Games: Dabbo, Patti\n• 2 Bedrooms with attached baths + Balcony with sunset view\n• Furnished Kitchen\n• Generator backup\n• Indoor dining + Sitting area + Swings & Sea-saw\n• Safe, secure & family-friendly environment\n\nAnd endless fun all day long! 🤩",
  },
  {
    keywords: ["pool", "swimming", "swim"],
    answer:
      "🏊 We have a Designer Big Pool + a separate Kids pool with rain shower! Plus 3 washrooms, changing rooms, and a shower area. The pool is lit for night swims too!",
  },
  {
    keywords: ["bedroom", "room", "stay", "sleep", "accommodation", "ac"],
    answer:
      "🛏️ We have 2 Bedrooms with attached baths and a Balcony with sunset view. All rooms are air-conditioned for your comfort.",
  },
  {
    keywords: ["check in", "check-in", "checkin", "check out", "checkout", "timing", "time", "hours"],
    answer:
      "⏰ Check-in / Check-out timings:\n\n10 Hour Slot:\n• Check-in: 8 AM or 6 PM\n• Check-out: 8 PM or 6 AM\n\n22 Hour Slot:\n• Full day & night experience\n\nSame rates apply for Public Holidays.",
  },
  {
    keywords: ["book", "booking", "reserve", "availability", "slot", "date"],
    answer:
      "📅 To book your slot, tap the green 'Book via WhatsApp' button on any rate card, or call/WhatsApp us at 0336 1111669. Limited dates available — lock your slot now!",
  },
  {
    keywords: ["whatsapp", "contact", "phone", "call", "number", "email"],
    answer:
      "📞 Contact us:\n• Call / WhatsApp: 0336 1111669\n• Email: ctclfarm@gmail.com\n• Facebook: facebook.com/crystalfarmpk\n• TikTok: @crystalfarmpk\n\nTap 'Book via WhatsApp' to chat with us directly!",
  },
  {
    keywords: ["event", "party", "birthday", "celebration", "gathering", "wedding", "function"],
    answer:
      "🎉 Crystal Farm is perfect for family gatherings, birthdays, staycations, and special events! We have a big lush green lawn, indoor games, BBQ area, and a safe family-friendly environment. Contact us to discuss your event!",
  },
  {
    keywords: ["kids", "children", "family", "child"],
    answer:
      "👨‍👩‍👧‍👦 We're very family-friendly! We have a separate Kids pool, Swings & Sea-saw, indoor games, and a safe secure environment. Perfect for family getaways!",
  },
  {
    keywords: ["food", "kitchen", "cook", "meal", "dining", "eat"],
    answer:
      "🍳 We have a Furnished Kitchen where you can cook your own meals, plus an Open BBQ Area for grilling! There's also an indoor dining and sitting area.",
  },
  {
    keywords: ["video", "tour", "see", "gallery", "photo", "picture"],
    answer:
      "🎥 Check out our Video section for a virtual tour of Crystal Farm! You can also browse our Gallery for photos of the pool, bedrooms, lawn, and more. Tap play on the video to watch!",
  },
  {
    keywords: ["hi", "hello", "hey", "salam", "assalam", "aoa"],
    answer:
      "Hello! 👋 Welcome to Crystal Farm! How can I help you today? You can ask me about rates, facilities, location, booking, or anything else about our farmhouse.",
  },
];

const QUICK_QUESTIONS = [
  "What are your rates?",
  "Where are you located?",
  "What facilities do you have?",
  "How to book?",
  "Check-in timings?",
];

function findAnswer(question: string): string {
  const q = question.toLowerCase();
  for (const item of KNOWLEDGE) {
    if (item.keywords.some((kw) => q.includes(kw))) {
      return item.answer;
    }
  }
  return "I'm sorry, I don't have information about that yet. 🤔\n\nFor specific questions, please contact us on WhatsApp at 0336 1111669 or email ctclfarm@gmail.com. You can also check our Packages and Contact sections for more details!";
}

const INITIAL_MESSAGE: Message = {
  role: "bot",
  text: "Hi! I'm Crystal Farm's AI Assistant 🤖✨\n\nAsk me anything about our farmhouse — rates, facilities, location, booking, and more!\n\nHow can I help you today?",
};

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", text };
    const botMsg: Message = { role: "bot", text: findAnswer(text) };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    // Simulate thinking delay
    setTimeout(() => {
      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  };

  return (
    <>
      {/* Floating button — bottom LEFT (separate from WhatsApp on bottom RIGHT) */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="AI Assistant"
        className="blink-pulse fixed left-4 sm:left-6 bottom-6 z-50 inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#2c5f2d] text-[#f5b800] shadow-2xl ring-2 ring-[#f5b800] transition-transform duration-300 hover:scale-110"
      >
        {open ? <X className="h-6 w-6" /> : <Sparkles className="h-7 w-7" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed left-4 sm:left-6 bottom-24 z-50 flex h-[460px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border-2 border-[#f5b800] bg-[#faf6ec] shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 bg-[#1a3d1a] px-4 py-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f5b800] text-[#1a3d1a]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="font-serif text-sm font-bold text-[#faf6ec]">Crystal Farm AI</p>
              <p className="text-[10px] text-[#cfe2a3]">Ask me anything ✨</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full text-[#cfe2a3] hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={msg.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <div
                  className={
                    msg.role === "user"
                      ? "max-w-[80%] rounded-2xl rounded-tr-none bg-[#2c5f2d] px-3 py-2 text-xs text-[#faf6ec] whitespace-pre-line"
                      : "max-w-[85%] rounded-2xl rounded-tl-none border border-[#e0d6bc] bg-[#fdfaf2] px-3 py-2 text-xs text-[#3a4226] whitespace-pre-line"
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick questions */}
          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 px-3 pb-2">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="rounded-full border border-[#e0d6bc] bg-[#fdfaf2] px-2.5 py-1 text-[10px] font-medium text-[#2c5f2d] transition-colors hover:bg-[#f5b800] hover:text-[#1a3d1a] hover:border-[#f5b800]"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-[#e0d6bc] bg-[#fdfaf2] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 rounded-full border border-[#e0d6bc] bg-white px-3 py-2 text-xs text-[#2a331f] placeholder:text-[#a89e80] focus:outline-none focus:ring-2 focus:ring-[#f5b800]"
            />
            <button
              type="submit"
              aria-label="Send"
              className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#2c5f2d] text-[#faf6ec] transition-colors hover:bg-[#1a3d1a]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
