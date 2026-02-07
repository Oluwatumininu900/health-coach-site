import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

export default function Blog({ setView }) {
  const posts = [
    {
      title: "How to Change Your Eating Habits",
      image: "https://images.unsplash.com/photo-1511690656052-7a170f741676?auto=format&fit=crop&w=500&q=80",
      comments: 0
    },
    {
      title: "Don't Be Afraid of the Scale!",
      image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=500&q=80",
      comments: 0
    },
    {
      title: "The 3 Best Podcasts for Intuitive Eating",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=500&q=80",
      comments: 0
    }
  ];

  return (
    <section className="py-20 bg-[#FDF2F8]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Nourish Your Body & Soul
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {posts.map((post, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              onClick={() => setView('blog-detail')} // This switches the view in App.jsx
              className="relative aspect-square overflow-hidden cursor-pointer group"
            >
              <img 
                src={post.image} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="text-2xl font-bold mb-4 leading-tight">{post.title}</h3>
                <div className="w-full h-[1px] bg-white/50 mb-4" />
                <div className="flex items-center gap-2 text-sm opacity-80">
                  <MessageSquare size={16} />
                  <span>{post.comments}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button 
            onClick={() => setView('blog-detail')}
            className="bg-[#008060] text-white px-10 py-3 text-lg font-medium hover:bg-teal-800 transition-colors"
          >
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}