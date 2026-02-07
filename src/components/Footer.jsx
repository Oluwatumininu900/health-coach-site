import React, { useState } from 'react';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Footer({ setView }) {
  const [contactData, setContactData] = useState({ name: "", email: "", message: "" });
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const [subEmail, setSubEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Handle Contact Message with EmailJS using .env variables
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Pulling IDs from your .env file
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_ID; // Matches your .env name

    const templateParams = {
      from_name: contactData.name,
      reply_to: contactData.email,
      message: contactData.message,
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setIsSent(true);
        setContactData({ name: "", email: "", message: "" });
        setTimeout(() => setIsSent(false), 5000);
      })
      .catch((err) => {
        console.error('FAILED...', err);
        alert("Failed to send message. Make sure to restart your terminal after changing .env!");
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!subEmail) return;
    setIsSubscribed(true);
    setSubEmail("");
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  return (
    <footer className="bg-[#008060] text-white pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        
        {/* LEFT SIDE: CONTACT FORM */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Contact Me</h2>
          
          {isSent ? (
            <div className="bg-white/20 p-6 rounded-lg border border-white/30 flex items-center gap-4 animate-fade-in">
              <CheckCircle className="text-white" size={32} />
              <p className="font-bold text-lg">Thank you! I've received your message.</p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  required
                  value={contactData.name}
                  onChange={(e) => setContactData({...contactData, name: e.target.value})}
                  className="bg-transparent border-b border-white/50 py-2 outline-none focus:border-white transition-colors placeholder:text-white/60"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  required
                  value={contactData.email}
                  onChange={(e) => setContactData({...contactData, email: e.target.value})}
                  className="bg-transparent border-b border-white/50 py-2 outline-none focus:border-white transition-colors placeholder:text-white/60"
                />
              </div>
              <textarea 
                placeholder="Your Message..." 
                rows="3"
                required
                value={contactData.message}
                onChange={(e) => setContactData({...contactData, message: e.target.value})}
                className="w-full bg-transparent border-b border-white/50 py-2 outline-none focus:border-white transition-colors placeholder:text-white/60 resize-none"
              ></textarea>
              <button 
                type="submit" 
                disabled={isSending}
                className="flex items-center gap-2 bg-white text-[#008060] px-8 py-3 rounded font-bold uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all group disabled:opacity-50"
              >
                {isSending ? (
                  <>Sending <Loader2 size={14} className="animate-spin" /></>
                ) : (
                  <>Send Message <Send size={14} className="group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </form>
          )}
        </div>

        {/* RIGHT SIDE: NEWSLETTER & LINKS */}
        <div className="flex flex-col justify-between">
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Newsletter</h3>
              <p className="text-sm opacity-80 mb-6 italic">Join the community for weekly health insights.</p>
              
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter email..." 
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  className="bg-white/10 border border-white/20 rounded px-4 py-2 flex-grow outline-none focus:bg-white/20 transition-all text-white"
                />
                <button 
                  onClick={handleSubscribe}
                  className="bg-black text-white px-6 py-2 rounded text-xs font-bold uppercase hover:bg-white hover:text-black transition-all"
                >
                  Subscribe
                </button>
              </div>
              {isSubscribed && (
                <p className="text-xs mt-3 text-white font-bold animate-pulse">✨ Awesome! You're on the list.</p>
              )}
            </div>

            <nav className="flex gap-6 text-xs font-bold uppercase tracking-[0.2em]">
              <button onClick={() => setView('home')} className="hover:opacity-60">Home</button>
              <button onClick={() => setView('philosophy')} className="hover:opacity-60">Philosophy</button>
              <button onClick={() => setView('blog')} className="hover:opacity-60">Blog</button>
            </nav>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 text-[10px] opacity-60 tracking-widest flex justify-between">
            <span>© 2026 BY HEATHER PEARSON</span>
            <span>SECURED BY PAYSTACK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}