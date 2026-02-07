import { motion } from 'framer-motion';

export default function Gallery() {
  const imageVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.8 }
    })
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F3EBF4] from-50% to-white to-50% py-10 md:py-20">
      {/* On Mobile: h-auto and relative flow. 
         On PC: h-[800px] and absolute positioning. 
      */}
      <div className="max-w-7xl mx-auto px-6 relative flex flex-col md:block h-auto md:h-[800px] gap-8 md:gap-0">
        
        {/* Left Image */}
        <motion.div 
          custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageVariants}
          className="relative md:absolute md:left-0 md:top-[10%] w-full md:w-[45%] z-20"
        >
          <img 
            src="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1000" 
            className="w-full h-auto object-cover border-[10px] border-white shadow-lg"
          />
        </motion.div>

        {/* Right Top Image */}
        <motion.div 
          custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageVariants}
          className="relative md:absolute md:right-0 md:top-0 w-[80%] self-end md:w-[40%] z-10"
        >
          <img 
            src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000" 
            className="w-full h-auto object-cover border-[10px] border-white shadow-lg"
          />
        </motion.div>

        {/* Bottom Center Image */}
        <motion.div 
          custom={2} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageVariants}
          className="relative md:absolute md:left-[25%] md:bottom-[5%] w-full md:w-[42%] z-30"
        >
          <img 
            src="https://media.istockphoto.com/id/1387721011/photo/close-up-of-woman-eating-omega-3-rich-salad.webp?a=1&b=1&s=612x612&w=0&k=20&c=EERbgixjI-mdol_VFpJ0w6qAD32jCV3pHMkcKMHJhQs=" 
            className="w-full h-auto object-cover border-[10px] border-white shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}