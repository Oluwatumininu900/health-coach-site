import { useState, useRef, useEffect } from 'react';
import { Send, X, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatBox({ isOpen, onClose, user }) {
  const [messages, setMessages] = useState([
    { role: 'bot', text: `Hi ${user?.name.split(' ')[0]}! I'm Heather's AI. How can I help you with your health goals today?` }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulated AI Response
    setTimeout(() => {
      let reply = "That's a great question! Heather specializes in that. Would you like to check our Services or book a session?";
      if (input.toLowerCase().includes("price") || input.toLowerCase().includes("cost")) {
        reply = "Our sessions start at $100. You can pay securely via Paystack once you log in!";
      }
      setMessages(prev => [...prev, { role: 'bot', text: reply }]);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          // RESPONSIVE LOGIC: Full screen on mobile, floating on Desktop
          className="fixed inset-0 md:inset-auto md:bottom-6 md:right-6 z-[100] md:w-[400px] md:h-[600px] bg-white shadow-2xl md:rounded-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#008060] p-5 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Bot size={24} />
              <div>
                <h3 className="font-bold leading-none">Heather AI</h3>
                <span className="text-[10px] opacity-80">Always Active</span>
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-black/10 rounded-full"><X size={24} /></button>
          </div>

          {/* Chat Messages */}
          <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-slate-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' ? 'bg-[#008060] text-white rounded-br-none' : 'bg-white text-gray-800 shadow-sm rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={scrollRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-4 bg-white border-t flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..." 
              className="flex-grow p-2 bg-slate-100 rounded-lg outline-none focus:ring-1 focus:ring-teal-600 text-sm"
            />
            <button type="submit" className="bg-[#008060] text-white p-2 rounded-lg"><Send size={18} /></button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}