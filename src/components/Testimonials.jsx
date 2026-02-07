import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const reviews = [
    { text: "I'm a testimonial. Click to edit me and add text that says something nice about you and your services. Let your customers review you.", author: "Alexa, 31" },
    { text: "Heather helped me change my relationship with food. I feel more energetic and happy every single day!", author: "James, 28" },
    { text: "The online sessions are so convenient. Professional advice from the comfort of my home.", author: "Sarah, 45" }
  ];

  const nextSlide = () => setIndex((prev) => (prev + 1) % reviews.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-20 bg-white px-6">
      {/* The Green Box */}
      <div className="max-w-5xl mx-auto bg-[#008060] text-white py-20 px-10 relative overflow-hidden rounded-sm">
        
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Testimonials</h2>

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-full transition-colors z-10"
        >
          <ChevronLeft size={40} strokeWidth={1} />
        </button>

        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-full transition-colors z-10"
        >
          <ChevronRight size={40} strokeWidth={1} />
        </button>

        {/* Animated Content */}
        <div className="max-w-2xl mx-auto text-center h-48 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-lg md:text-xl leading-relaxed mb-6 italic">
                “{reviews[index].text}”
              </p>
              <span className="text-sm font-medium tracking-widest uppercase">
                {reviews[index].author}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* The Three Dots (Indicating progress) */}
        <div className="flex justify-center gap-3 mt-12">
          {reviews.map((_, i) => (
            <div 
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${i === index ? 'bg-white' : 'bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}