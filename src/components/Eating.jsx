import React, { useState, useEffect } from 'react';
import { Instagram, Facebook, Twitter, ArrowLeft, Send } from 'lucide-react';

export default function Eating({ setView }) { 
  const [comment, setComment] = useState("");
  const [commentsList, setCommentsList] = useState(() => {
    const saved = localStorage.getItem("eating-comments");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("eating-comments", JSON.stringify(commentsList));
  }, [commentsList]);

  const handlePostComment = () => {
    if (!comment.trim()) return; 

    const newCommentObj = {
      id: Date.now(),
      text: comment,
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setCommentsList([newCommentObj, ...commentsList]);
    setComment(""); 
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      
      {/* Back Button */}
      <div className="max-w-4xl mx-auto pt-32 px-6">
        <button 
          onClick={() => setView('blog')} 
          className="flex items-center gap-2 text-gray-400 hover:text-[#008060] transition-colors mb-8 font-bold uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> Back to Blog
        </button>

        {/* Article Content */}
        <article>
          <div className="text-[12px] text-gray-500 mb-4 flex items-center gap-1">
            <span>Mar 22, 2023</span>
            <span>•</span>
            <span>1 min read</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-black">
            How to Change Your Eating Habits
          </h1>

          <p className="text-xl text-gray-700 leading-relaxed mb-10 font-light">
            Create a blog post subtitle that summarizes your post in a few short, punchy sentences and entices your audience to continue reading.
          </p>

          <div className="w-full mb-12">
            <img 
              src="https://images.unsplash.com/photo-1511690656052-7a170f741676?auto=format&fit=crop&q=80&w=1200" 
              alt="Healthy breakfast"
              className="w-full h-auto"
            />
          </div>

          <div className="space-y-8 text-[17px] leading-[1.8] text-gray-800">
            <p>
              Welcome to your blog post. Use this space to connect with your readers and potential customers in a way that's current and interesting. Think of it as an ongoing conversation where you can share updates about business, trends, news, and more.
            </p>

            <div className="border-l-[6px] border-[#008060] pl-10 py-4 my-12">
              <blockquote className="text-2xl md:text-3xl font-bold italic text-gray-900 leading-tight">
                "Do you have a design in mind for your blog? Whether you prefer a trendy postcard look or you're going for a more editorial style blog - there's a stunning layout for everyone."
              </blockquote>
            </div>

            <p>
              You'll be posting loads of engaging content, so be sure to keep your blog organized with Categories that also allow visitors to explore more of what interests them.
            </p>

            <h3 className="text-2xl font-bold pt-4 text-black">Create Relevant Content</h3>
            <p>
              Writing a blog is a great way to position yourself as an authority in your field and captivate your readers' attention. Do you want to improve your site's SEO ranking? Consider topics that focus on relevant keywords and relate back to your website or business.
            </p>
          </div>
        </article>

        {/* Recent Posts Section - WIRED UP TO WORK */}
        <div className="mt-24 border-t border-gray-100 pt-12">
           <h3 className="text-xl font-bold text-black mb-10">Recent Posts</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {/* Link to Scale */}
             <div className="cursor-pointer group" onClick={() => setView('scale-detail')}>
               <img src="https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=500" className="aspect-[4/3] object-cover mb-4 w-full" alt="scale" />
               <h4 className="font-bold text-lg leading-tight group-hover:text-[#008060]">Don't Be Afraid of the Scale!</h4>
             </div>
             
             {/* Link to Podcasts */}
             <div className="cursor-pointer group" onClick={() => setView('intuitive-detail')}>
               <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=500" className="aspect-[4/3] object-cover mb-4 w-full" alt="podcast" />
               <h4 className="font-bold text-lg leading-tight group-hover:text-[#008060]">The 3 Best Podcasts for Intuitive Eating</h4>
             </div>

             {/* Link back to top of this page or a different one */}
             <div className="cursor-pointer group" onClick={() => window.scrollTo(0,0)}>
               <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500" className="aspect-[4/3] object-cover mb-4 w-full" alt="diet" />
               <h4 className="font-bold text-lg leading-tight group-hover:text-[#008060]">How Your Healthy Diet Will Change Everything</h4>
             </div>
           </div>
        </div>

        {/* --- WORKING COMMENT SECTION --- */}
        <div className="mt-20 pt-10 border-t border-gray-100 pb-24">
          <p className="text-sm font-bold mb-6 text-black uppercase tracking-widest">Comments ({commentsList.length})</p>
          
          <div className="border border-gray-200 rounded-md p-4 mb-8 focus-within:border-[#008060] transition-colors">
            <textarea 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              className="w-full bg-transparent outline-none text-gray-700 text-sm min-h-[60px] resize-none"
            />
            <div className="flex justify-end mt-2">
              <button 
                onClick={handlePostComment}
                className="bg-[#008060] text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-[#00664d] transition-colors flex items-center gap-2"
              >
                Post <Send size={14} />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {commentsList.map((item) => (
              <div key={item.id} className="border-b border-gray-50 pb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-black uppercase tracking-tighter">Guest Reader</span>
                  <span className="text-[10px] text-gray-400">{item.date}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#008060] text-white pt-24 pb-12 px-10">
        <div className="max-w-7xl mx-auto text-center">
           <p>© 2026 BY HEATHER PEARSON. SECURED BY PAYSTACK</p>
        </div>
      </footer>
    </div>
  );
}