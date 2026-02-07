import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative min-h-screen pt-20 overflow-x-hidden">
      
      {/* 1. FIXED SOCIALS - Fully Functional & Restored */}
      <motion.div 
        initial={{ x: 100 }}
        animate={{ x: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-5"
      >
        <a 
          href="https://www.instagram.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="p-2 bg-white rounded-full shadow-md hover:text-[#008060] hover:scale-110 transition-all border border-gray-100"
        >
          <Instagram size={20} />
        </a>

        <a 
          href="https://www.facebook.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="p-2 bg-white rounded-full shadow-md hover:text-[#008060] hover:scale-110 transition-all border border-gray-100"
        >
          <Facebook size={20} />
        </a>

        <a 
          href="https://www.twitter.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="p-2 bg-white rounded-full shadow-md hover:text-[#008060] hover:scale-110 transition-all border border-gray-100"
        >
          <Twitter size={20} />
        </a>
      </motion.div>

      {/* 2. HERO CONTENT - All images and layout logic restored */}
      <div className="flex flex-col md:flex-row min-h-[90vh]">
        
        {/* Left Section: Food Image + Floating Card */}
        <div className="relative w-full md:w-1/2 flex items-center justify-center p-4">
          <div className="w-full h-[600px] bg-gray-100 rounded-r-[100px] overflow-hidden shadow-xl">
             <img 
               src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000" 
               alt="Healthy Meal" 
               className="w-full h-full object-cover"
             />
          </div>

          {/* Floating Text Card */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            viewport={{ once: true }}
            className="absolute right-0 md:-right-20 bg-white p-10 md:p-16 shadow-2xl max-w-md border-t-4 border-[#008060] z-10"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Be Healthy, <br /> Be Happy
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              I'm Heather, a registered dietitian and certified health coach.
            </p>

            <motion.a 
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#008060] text-white px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm inline-block text-center cursor-pointer"
            >
              Book a Session
            </motion.a>
          </motion.div>
        </div>

        {/* Right Section: Main Profile Image */}
        <div className="w-full md:w-1/2">
           <img 
             src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000" 
             alt="Heather Pearson" 
             className="w-full h-full object-cover"
           />
        </div>
      </div>
    </div>
  );
}