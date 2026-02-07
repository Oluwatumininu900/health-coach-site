import { motion } from 'framer-motion';

// 1. Receive 'setView' as a prop from App.jsx
export default function What({ setView }) {
  return (
    <section className="py-28 bg-[#F3EBF4] flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-3xl text-center"
      >
        <h2 className="text-4xl md:text-[52px] font-bold text-gray-900 mb-10 leading-tight tracking-tight">
          Improve Your Health, <br /> Improve Your Life
        </h2>

        <p className="text-lg text-gray-800 leading-relaxed mb-12 max-w-2xl mx-auto font-light">
          I’m a paragraph. Click here to add your own text and edit me. It’s easy. 
          Just click “Edit Text” or double click me to add your own content and 
          make changes to the font. I’m a great place for you to tell a story and 
          let your users know a little more about you.
        </p>

        <div className="flex justify-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            // 2. Add the onClick to switch to the Philosophy view
            onClick={() => {
              setView('philosophy');
              window.scrollTo(0, 0); // Ensures the user starts at the top of the new page
            }}
            className="bg-[#008060] text-white px-12 py-4 font-semibold text-base transition-all shadow-md active:shadow-inner"
          >
            My Story
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}