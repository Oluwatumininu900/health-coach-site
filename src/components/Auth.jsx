import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Auth({ isOpen, onClose, onSuccess }) {
  const [mode, setMode] = useState('signup'); 
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState(''); // Added Email State

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // We now send both name AND email to App.jsx
    const userData = {
      name: mode === 'signup' ? nameInput : 'Returning User',
      email: emailInput
    };

    onSuccess(userData);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-md"
      />

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative bg-white w-full max-w-md p-10 rounded-2xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold mb-2">
          {mode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-gray-500 mb-8">
          {mode === 'login' ? 'Log in to book your session.' : 'Join Health-Com to start your journey.'}
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          
          <AnimatePresence mode="wait">
            {mode === 'signup' && (
              <motion.div
                key="name-field"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)} 
                  className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-teal-600" 
                  placeholder="e.g. Ada James" 
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input 
              required 
              type="email" 
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)} // Capturing Email
              className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-teal-600" 
              placeholder="you@example.com" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input required type="password" className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-teal-600" placeholder="••••••••" />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#008060] text-white py-4 rounded-lg font-bold text-lg mt-4 hover:bg-teal-800 transition-all shadow-lg"
          >
            {mode === 'login' ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            {mode === 'login' ? "Don't have an account?" : "Already a member?"}
            <button 
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="ml-2 text-teal-600 font-bold hover:underline"
            >
              {mode === 'login' ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}