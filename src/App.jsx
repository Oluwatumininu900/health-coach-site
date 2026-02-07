import { useState } from 'react' 
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Philosophy from './components/Philosophy'
import PricingPage from './components/PricingPage'
import What from './components/What'
import Gallery from './components/Gallery'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Auth from './components/Auth' 
import ChatBox from './components/ChatBox' 
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react' 
import BlogPage from './components/BlogPage' 
import Eating from './components/Eating' 
import Scale from './components/Scale'
import Intuitive from './components/Intuitive' 
import Footer from './components/Footer'

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false); 
  const [user, setUser] = useState(null); 
  const [currentView, setCurrentView] = useState('home');

  const openAuth = () => setIsAuthOpen(true);
  const closeAuth = () => setIsAuthOpen(false);

  const handleAuthSuccess = (userData) => {
    setUser(userData); 
    closeAuth();
  };

  const handleLogout = () => {
    setUser(null);
    setIsChatOpen(false); // Close chat on logout
  };

  const navigateTo = (viewName) => {
    setCurrentView(viewName);
    window.scrollTo(0, 0);
  };

  return (
    <div className="relative font-sans text-slate-900 overflow-x-hidden">
      {/* 1. NAVIGATION & AUTH */}
      <Navbar 
        onLoginClick={openAuth} 
        user={user} 
        onLogout={handleLogout} 
        setView={navigateTo} 
        currentView={currentView}
      />

      <Auth 
        isOpen={isAuthOpen} 
        onClose={closeAuth} 
        onSuccess={handleAuthSuccess} 
      />

      {/* 2. CHATBOX OVERLAY */}
      <ChatBox 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        user={user} 
      />

      {/* BUG FIX: I have removed the fixed Social Bar from here 
          because it is already inside Hero.jsx. 
          This prevents the "overlapping/ghosting" icon bug.
      */}

      {/* 3. FLOATING CHAT TRIGGER */}
      <motion.div 
        initial={{ scale: 0 }} 
        animate={{ scale: 1 }} 
        transition={{ delay: 1.5 }}
        className="fixed bottom-6 right-6 z-[60]"
      >
        <button 
          onClick={() => user ? setIsChatOpen(true) : openAuth()} 
          className="bg-black text-white px-6 py-4 rounded-full flex items-center gap-2 shadow-2xl hover:scale-105 active:scale-95 transition-all font-bold"
        >
          <MessageCircle size={24} fill="white" />
          <span className="hidden md:inline">
            {user ? `Chat with AI, ${user.name.split(' ')[0]}!` : "Login to Chat"}
          </span>
        </button>
      </motion.div>

      {/* 4. MAIN CONTENT ROUTING */}
      <main className={currentView !== 'home' ? "pt-24" : ""}>
        {currentView === 'home' && (
          <>
            <Hero />
            <What setView={navigateTo} />
            <Gallery />
            <Services onBookClick={openAuth} user={user} />
            <Testimonials />
            <BlogPage setView={navigateTo} /> 
            <Footer setView={navigateTo} />
          </>
        )}

        {currentView === 'philosophy' && (
          <>
            <Philosophy setView={navigateTo} />
            <Footer setView={navigateTo} />
          </>
        )}

        {currentView === 'pricing' && (
          <>
            <PricingPage setView={navigateTo} />
            <Footer setView={navigateTo} />
          </>
        )}

        {currentView === 'blog' && (
          <>
            <BlogPage setView={navigateTo} /> 
            <Footer setView={navigateTo} />
          </>
        )}

        {/* SUB-PAGES */}
        {currentView === 'blog-detail' && <Eating setView={navigateTo} />}
        {currentView === 'scale-detail' && <Scale setView={navigateTo} />}
        {currentView === 'intuitive-detail' && <Intuitive setView={navigateTo} />}
      </main>
    </div>
  )
}

export default App