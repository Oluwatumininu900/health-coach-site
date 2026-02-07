import { motion } from 'framer-motion';

export default function Philosophy({ setView }) {
  return (
    <div className="bg-white font-sans text-slate-900">
      {/* HEADER SECTION */}
      <section className="pt-40 pb-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-4">
              Philosophy
            </h1>
            <div className="w-20 h-1.5 bg-[#008060] mx-auto rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* MY STORY SECTION */}
      <section className="py-24 bg-[#F3EBF4]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000" 
                alt="Heather Pearson Portrait" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-bold text-gray-900">My Story</h2>
            <div className="space-y-6 text-lg text-gray-700 font-light leading-relaxed">
              <p>
                I’m a paragraph. This is where people can read more to learn about a subject written in this article. 
                This is a great place to get readers hooked with an attention-grabbing intro.
              </p>
              <p>
                Whether it’s about your background, your clinical experience, or your personal approach to nutrition, 
                this section builds trust and connection with your potential clients.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* THE PROCESS SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1 space-y-8"
          >
            <h2 className="text-4xl font-bold text-gray-900">The Process</h2>
            <div className="space-y-6 text-lg text-gray-700 font-light leading-relaxed">
              <p>
                I’m a paragraph. This is where people can read more to learn about a subject written in this article. 
                This is a great place to establish your main point.
              </p>
              <p>
                I’m a perfect spot to go into detail and give more explanation about what’s being covered in the article. 
                Here, there’ll be descriptions of the setting of an article to help people visualize the story.
              </p>
            </div>
            <button 
              onClick={() => setView('home')}
              className="mt-8 border-2 border-[#008060] text-[#008060] px-10 py-3 font-bold hover:bg-[#008060] hover:text-white transition-all uppercase tracking-widest text-sm"
            >
              Back to Home
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <div className="aspect-square overflow-hidden rounded-full shadow-2xl border-8 border-[#F3EBF4]">
              <img 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000" 
                alt="Process and Nutrition" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}