import { useState } from 'react';
import { Heart, MessageCircle } from 'lucide-react';

const initialPosts = [
  {
    id: 1,
    title: "How to Change Your Eating Habits",
    date: "Mar 22, 2023",
    readTime: "1 min read",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=500",
    excerpt: "Create a blog post subtitle that summarizes your post in a few short, punchy sentences...",
    likes: 0,
    liked: false,
    view: 'blog-detail' 
  },
  {
    id: 2,
    title: "Don't Be Afraid of the Scale!",
    date: "Mar 22, 2023",
    readTime: "2 min read",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500",
    excerpt: "Create a blog post subtitle that summarizes your post in a few short, punchy sentences...",
    likes: 5,
    liked: false,
    view: 'scale-detail' 
  },
  {
    id: 3,
    title: "The 3 Best Podcasts for Intuitive Eating",
    date: "Mar 22, 2023",
    readTime: "1 min read",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=500",
    excerpt: "Create a blog post subtitle that summarizes your post in a few short, punchy sentences...",
    likes: 12,
    liked: false,
    view: 'intuitive-detail' // FIXED: Now points to your new component
  }
];

export default function BlogPage({ setView }) {
  const [posts, setPosts] = useState(initialPosts);

  const toggleLike = (id) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 } : post
    ));
  };

  const handleNavigation = (postView) => {
    setView(postView);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* HEADER */}
      <section className="pt-32 pb-16 text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-6 tracking-tight">Blog</h1>
        <div className="w-16 h-1 bg-teal-600 mx-auto mb-6"></div>
        <p className="text-xl text-gray-600 max-w-xl mx-auto leading-relaxed px-4 font-light italic">
          Dive deep into my thoughts about eating well and living well.
        </p>
      </section>

      {/* BLOG GRID */}
      <section className="pb-24 px-6 bg-[#F8F4F9]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 pt-16">
          {posts.map((post) => (
            <div 
              key={post.id} 
              className="bg-white group cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col border border-gray-100 overflow-hidden"
              onClick={() => handleNavigation(post.view)}
            >
              
              {/* Image */}
              <div className="h-72 overflow-hidden">
                <img 
                  src={post.image} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  alt={post.title} 
                />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="text-[10px] text-gray-400 mb-3 flex items-center gap-1 uppercase tracking-[0.2em]">
                  <span className="text-gray-900 font-bold">Admin</span>
                  <span>•</span>
                  <span>{post.date}</span>
                  <span>•</span>
                  <span className="text-teal-600 font-bold">{post.readTime}</span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 leading-tight transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                  {post.excerpt}
                </p>

                <div className="pt-5 border-t border-gray-50 flex justify-between items-center text-[12px] text-gray-400">
                  <span className="flex items-center gap-1 italic"><MessageCircle size={14} /> 0 comments</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation(); 
                      toggleLike(post.id);
                    }} 
                    className="flex items-center gap-2 group/like cursor-pointer"
                  >
                    <span className="text-gray-600 font-medium">{post.likes}</span>
                    <Heart size={18} className={post.liked ? "fill-red-500 text-red-500" : "text-gray-300 group-hover/like:text-red-400 transition-colors"} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}