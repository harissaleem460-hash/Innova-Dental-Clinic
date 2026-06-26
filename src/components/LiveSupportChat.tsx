import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquare, 
  X, 
  Send, 
  ShieldCheck, 
  PhoneCall, 
  Calendar,
  Clock,
  Sparkles,
  User,
  Check
} from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}

export default function LiveSupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested quick replies
  const quickReplies = [
    { text: "📅 Book Appointment", value: "book" },
    { text: "🚨 Emergency Slot", value: "emergency" },
    { text: "🕒 Opening Hours", value: "hours" },
    { text: "📍 Clinic Location", value: "location" }
  ];

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Welcome message triggers when chat opens for the first time
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        setMessages([
          {
            id: "welcome-1",
            sender: "bot",
            text: "Hello! Welcome to Innova Dental Clinic. 👋 I am the clinical assistant for Dr. Khazina, Dr. Zoya, and Dr. Yumna.",
            timestamp: new Date()
          }
        ]);
        
        // Follow-up message with actual assistance question
        const followUpTimer = setTimeout(() => {
          setMessages(prev => [
            ...prev,
            {
              id: "welcome-2",
              sender: "bot",
              text: "How may we help you restore your smile today? You can select a quick query below or type your message.",
              timestamp: new Date()
            }
          ]);
          setIsTyping(false);
        }, 1000);

        return () => clearTimeout(followUpTimer);
      }, 1200);

      setHasUnread(false);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasUnread(false);
    }
  };

  const simulateBotResponse = (userText: string) => {
    setIsTyping(true);
    
    // Simple intelligence matching engine
    const text = userText.toLowerCase();
    let botReply = "";

    if (text.includes("book") || text.includes("appointment") || text.includes("slot") || text.includes("schedule")) {
      botReply = "I can certainly assist with booking! 📅 You can easily request a slot using our booking form on this page. Alternatively, call or WhatsApp our priority booking team directly at +92 330 0620201 for instant verification.";
    } else if (text.includes("emergency") || text.includes("pain") || text.includes("trauma") || text.includes("broken") || text.includes("toothache")) {
      botReply = "🚨 EMERGENCY NOTICE: If you are experiencing severe dental pain, swelling, or trauma, please contact our on-call dentist immediately at +92 330 0620201. We prioritize pain relief and have emergency slots reserved daily.";
    } else if (text.includes("hour") || text.includes("time") || text.includes("open") || text.includes("timing") || text.includes("sunday")) {
      botReply = "🕒 Innova Dental Clinic is open daily from 11:00 AM to 9:00 PM. Weekend and evening emergency slots are available. Feel free to call us to lock in a premium slot.";
    } else if (text.includes("location") || text.includes("where") || text.includes("address") || text.includes("map") || text.includes("karachi")) {
      botReply = "📍 We are located at Shop #7, M.L Apartment, 3 Jamshed Road, Jamshed Quarters Fatima Jinnah Colony, Karachi. If you need navigation help, you can click 'Get Directions' in our Location map section on this page!";
    } else if (text.includes("price") || text.includes("cost") || text.includes("fee") || text.includes("charge") || text.includes("payment")) {
      botReply = "We strive to offer premium yet accessible dental care. Routine diagnostic checkups are very cost-effective. For specialized cosmetic smile design, dental implants, or laser whitening, we accept credit cards, easy bank transfers, and offer customized zero-interest monthly installments. Would you like us to schedule a diagnostics session?";
    } else if (text.includes("implant") || text.includes("root canal") || text.includes("whitening") || text.includes("veneer") || text.includes("scaling")) {
      botReply = "✨ Excellent treatment choice! We specialize in premium implants, painless single-visit root canals, cold-laser whitening, and handmade porcelain veneers. All treatments are performed by Dr. Khazina, Dr. Zoya, and Dr. Yumna using state-of-the-art facilities.";
    } else {
      botReply = "Thank you for reaching out! 😊 Our digital receptionist is saving your query. For a direct, customized consultation right now, please dial our priority coordinator line at +92 330 0620201 or submit your info via our booking form.";
    }

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: botReply,
          timestamp: new Date()
        }
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    simulateBotResponse(textToSend);
  };

  const handleQuickReplyClick = (replyVal: string, label: string) => {
    const cleanLabel = label.replace(/[^\w\s]/g, "").trim(); // strip emojis for user message
    const userMsg: Message = {
      id: `user-quick-${Date.now()}`,
      sender: "user",
      text: label,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    let replyText = "";
    if (replyVal === "book") {
      replyText = "📅 Excellent choice! To book an appointment, please scroll to the 'Secure Your Slot' section on this page to pick your date, or dial +92 330 0620201 to speak directly with our clinical manager.";
    } else if (replyVal === "emergency") {
      replyText = "🚨 Urgent dental pain or trauma? Please dial our clinical on-call line immediately at +92 330 0620201. We provide instant slot clearance for emergency extractions and root canal relief.";
    } else if (replyVal === "hours") {
      replyText = "🕒 Innova Dental is open daily from 11:00 AM to 9:00 PM. We also accommodate off-hour trauma emergencies upon coordinator verification.";
    } else if (replyVal === "location") {
      replyText = "📍 Find us at: Shop #7, M.L Apartment, 3 Jamshed Road, Jamshed Quarters Fatima Jinnah Colony, Karachi, Pakistan. Centrally located for easy access!";
    }

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: `bot-reply-${Date.now()}`,
          sender: "bot",
          text: replyText,
          timestamp: new Date()
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleScrollToBooking = () => {
    setIsOpen(false);
    const element = document.getElementById("booking");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleOpenToggle}
          className={`relative p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center border border-white/10 ${
            isOpen 
              ? "bg-slate-900 text-white" 
              : "bg-gradient-to-tr from-brand-primary to-brand-secondary text-white ring-4 ring-sky-500/10"
          }`}
          aria-label="Toggle Live Support Chat"
        >
          {isOpen ? (
            <X className="w-6 h-6 stroke-[2.5]" />
          ) : (
            <div className="relative">
              <MessageSquare className="w-6 h-6 stroke-[2.5]" />
              {hasUnread && (
                <span className="absolute -top-3.5 -right-3.5 bg-rose-500 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full animate-pulse border border-white">
                  1
                </span>
              )}
            </div>
          )}
        </button>
      </div>

      {/* Floating Chat Container Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[380px] h-[520px] bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-slate-150 overflow-hidden flex flex-col z-50"
          >
            {/* Chat Widget Header */}
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3">
                {/* Avatar status bubble */}
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center text-white font-bold font-display shadow-md">
                    ID
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-900 rounded-full animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display font-bold text-sm tracking-tight">Clinical Assistant</h3>
                    <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-400 font-extrabold uppercase font-mono tracking-wider">
                      <Check className="w-2.5 h-2.5" /> Live
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400">Innova Care Desk</p>
                </div>
              </div>

              {/* Top shortcut to Call */}
              <a
                href="tel:+923300620201"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors"
                title="Call Coordinator"
              >
                <PhoneCall className="w-4.5 h-4.5" />
              </a>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              
              {/* Trust banner */}
              <div className="flex items-center gap-2 justify-center py-2 px-3 rounded-xl bg-sky-50 border border-sky-100/50 text-[10px] text-brand-primary font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-primary" />
                Innova Medical HIPAA-compliant Private Channel
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm shadow-sm ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium rounded-tr-none"
                      : "bg-white text-slate-800 border border-slate-150/60 rounded-tl-none leading-relaxed"
                  }`}>
                    {msg.text}
                    <div className={`text-[9px] mt-1 text-right ${
                      msg.sender === "user" ? "text-white/60" : "text-slate-400"
                    }`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}

              {/* Simulated typing bubble */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-150/60 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick replies chips */}
            {messages.length > 0 && (
              <div className="px-4 py-2 bg-slate-50/50 border-t border-slate-100 flex flex-wrap gap-1.5 shrink-0">
                {quickReplies.map((reply) => (
                  <button
                    key={reply.value}
                    onClick={() => handleQuickReplyClick(reply.value, reply.text)}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-[10px] sm:text-xs font-bold text-slate-600 hover:border-brand-primary hover:text-brand-primary transition-colors cursor-pointer"
                  >
                    {reply.text}
                  </button>
                ))}
              </div>
            )}

            {/* Form input bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 bg-white border-t border-slate-150 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask our clinical care desk..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm outline-none focus:border-brand-primary focus:bg-white transition-all font-sans"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-brand-primary hover:bg-brand-secondary text-white shadow-md shadow-sky-500/10 cursor-pointer transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Direct Booking Link Footer */}
            <div className="bg-slate-50 p-2.5 border-t border-slate-100 text-center flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-medium font-sans">
              <span>Prefer immediate slot selection?</span>
              <button 
                onClick={handleScrollToBooking}
                className="text-brand-primary font-bold hover:underline cursor-pointer"
              >
                Book Instantly Online
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
