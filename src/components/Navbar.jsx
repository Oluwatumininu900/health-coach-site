import { useState, useEffect } from 'react'
import { User, Menu, X, Leaf, ChevronRight } from 'lucide-react'

export default function Navbar({ onLoginClick, user, setView, currentView }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Safely get first name
  const firstName = user?.name ? user.name.split(' ')[0] : "";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (view) => {
    setView(view);
    setIsOpen(false);
    window.scrollTo(0, 0); // Ensures page starts at top when clicking nav
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 ${
      isScrolled 
        ? 'bg-white/70 backdrop-blur-md py-3 shadow-sm border-b border-gray-100' 
        : 'bg-transparent py-6 border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo Section */}
        <div 
          onClick={() => handleNav('home')} 
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="bg-teal-600 p-1.5 rounded-lg text-white transition-transform group-hover:rotate-12">
            <Leaf size={20} fill="currentColor" />
          </div>
          <span className={`text-xl font-bold tracking-tight transition-colors ${
            isScrolled ? 'text-teal-900' : 'text-teal-800'
          }`}>
            Heather Pearson
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <button 
            onClick={() => handleNav('philosophy')} 
            className={`hover:text-teal-600 transition-colors cursor-pointer ${currentView === 'philosophy' ? 'text-teal-600 font-bold underline underline-offset-8' : ''}`}
          >
            Philosophy
          </button>
          
          <button 
            onClick={() => handleNav('pricing')} 
            className={`hover:text-teal-600 transition-colors cursor-pointer ${currentView === 'pricing' ? 'text-teal-600 font-bold underline underline-offset-8' : ''}`}
          >
            Pricing & Plans
          </button>

          <button 
            onClick={() => handleNav('blog')} 
            className={`hover:text-teal-600 transition-colors cursor-pointer ${currentView === 'blog' || currentView === 'blog-detail' || currentView === 'scale-detail' || currentView === 'intuitive-detail' ? 'text-teal-600 font-bold underline underline-offset-8' : ''}`}
          >
            Blog
          </button>
          
          {/* User Section */}
          <div 
            onClick={user ? null : onLoginClick} 
            className="flex items-center gap-3 pl-6 border-l border-gray-200 cursor-pointer group"
          >
             <div className="w-9 h-9 bg-gray-900 rounded-full flex items-center justify-center text-white group-hover:bg-teal-600 transition-colors font-bold overflow-hidden">
               {user ? firstName[0].toUpperCase() : <User size={18} />}
             </div>
             <span className="text-gray-900 font-bold group-hover:text-teal-600 transition-colors text-sm uppercase tracking-wider">
               {user ? `Hi, ${firstName}` : "Log In"}
             </span>
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="md:hidden p-2 text-gray-900 bg-white/50 rounded-lg backdrop-blur-sm"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu (Dropdown) */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-5 shadow-2xl animate-in slide-in-from-top duration-300">
          <button onClick={() => handleNav('home')} className="flex justify-between items-center text-lg text-gray-700 font-medium text-left">
            Home <ChevronRight size={16} />
          </button>
          <button onClick={() => handleNav('philosophy')} className="flex justify-between items-center text-lg text-gray-700 font-medium text-left">
            Philosophy <ChevronRight size={16} />
          </button>
          <button onClick={() => handleNav('pricing')} className="flex justify-between items-center text-lg text-gray-700 font-medium text-left">
            Pricing & Plans <ChevronRight size={16} />
          </button>
          <button onClick={() => handleNav('blog')} className="flex justify-between items-center text-lg text-gray-700 font-medium text-left">
            Blog <ChevronRight size={16} />
          </button>
          
          <div 
            onClick={() => { if(!user) onLoginClick(); setIsOpen(false); }} 
            className="pt-4 border-t flex items-center gap-3"
          >
             <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold">
               {user ? firstName[0].toUpperCase() : <User size={20} />}
             </div>
             <span className="font-bold text-gray-900">
                {user ? `Welcome, ${firstName}` : "Log In to Account"}
             </span>
          </div>
        </div>
      )}
    </nav>
  )
}