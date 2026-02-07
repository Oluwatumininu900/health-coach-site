import React, { useState, useEffect } from 'react';
import { ArrowLeft, Send, Mic } from 'lucide-react';

export default function Intuitive({ setView }) { 
  const [comment, setComment] = useState("");
  const [commentsList, setCommentsList] = useState(() => {
    const saved = localStorage.getItem("intuitive-comments");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("intuitive-comments", JSON.stringify(commentsList));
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
      <div className="max-w-4xl mx-auto pt-32 px-6">
        <button 
          onClick={() => setView('blog')} 
          className="flex items-center gap-2 text-gray-400 hover:text-[#008060] transition-colors mb-8 font-bold uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> Back to Blog
        </button>

        <article>
          <div className="text-[12px] text-gray-500 mb-4 flex items-center gap-1">
            <span>Mar 22, 2023</span>
            <span>•</span>
            <span>1 min read</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-black">
            The 3 Best Podcasts for Intuitive Eating
          </h1>

          <p className="text-xl text-gray-700 leading-relaxed mb-10 font-light italic">
            "Your journey to food freedom starts with what you listen to."
          </p>

          <div className="w-full mb-12">
            <img 
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=500&q=80" 
              alt="Podcast setup"
              className="w-full h-auto"
            />
          </div>

          <div className="space-y-8 text-[17px] leading-[1.8] text-gray-800">
            <p>
              In a world obsessed with diet culture, finding voices that promote body positivity and intuitive eating is essential. Here are three podcasts that changed my perspective.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-[#008060] p-2 rounded-full text-white"><Mic size={20}/></div>
                <div>
                  <h4 className="font-bold text-lg">1. Food Psych with Christy Harrison</h4>
                  <p className="text-gray-600">A deep dive into the harms of diet culture and how to make peace with food.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-[#008060] p-2 rounded-full text-white"><Mic size={20}/></div>
                <div>
                  <h4 className="font-bold text-lg">2. The Intuitive Eating Podcast</h4>
                  <p className="text-gray-600">Practical tips for listening to your hunger cues and honoring your health.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-[#008060] p-2 rounded-full text-white"><Mic size={20}/></div>
                <div>
                  <h4 className="font-bold text-lg">3. Maintenance Phase</h4>
                  <p className="text-gray-600">Debunking the junk science behind health fads and weight loss trends.</p>
                </div>
              </div>
            </div>

            <p className="pt-6">
              Listening to these while on your morning walk or commute can help rewire your brain to focus on nourishment over restriction.
            </p>
          </div>
        </article>

        {/* Comment Section */}
        <div className="mt-20 pt-10 border-t border-gray-100 pb-24">
          <p className="text-sm font-bold mb-6 text-black uppercase tracking-widest">Comments ({commentsList.length})</p>
          
          <div className="border border-gray-200 rounded-md p-4 mb-8 focus-within:border-[#008060] transition-colors">
            <textarea 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Which podcast is your favorite?"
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
    </div>
  );
}