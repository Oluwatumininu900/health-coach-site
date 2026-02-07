import React, { useState, useEffect } from 'react';
import { ArrowLeft, Send } from 'lucide-react';

export default function Scale({ setView }) { 
  const [comment, setComment] = useState("");
  const [commentsList, setCommentsList] = useState(() => {
    const saved = localStorage.getItem("scale-comments");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("scale-comments", JSON.stringify(commentsList));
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
            <span>2 min read</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-black">
            Don't Be Afraid of the Scale!
          </h1>

          <p className="text-xl text-gray-700 leading-relaxed mb-10 font-light">
            Numbers are just data, not your worth. Let's talk about why the scale doesn't tell the whole story of your health journey.
          </p>

          <div className="w-full mb-12">
            <img 
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1200" 
              alt="Healthy lifestyle"
              className="w-full h-auto"
            />
          </div>

          <div className="space-y-8 text-[17px] leading-[1.8] text-gray-800">
            <p>
              Many people treat the scale like a judge and jury. If the number goes down, it's a "good" day. If it goes up, it's a "bad" day. But your body is a complex system of water, muscle, bone, and organs. 
            </p>

            <div className="border-l-[6px] border-[#008060] pl-10 py-4 my-12">
              <blockquote className="text-2xl md:text-3xl font-bold italic text-gray-900 leading-tight">
                "Weight fluctuation is normal. Your progress is measured by how you feel, your energy levels, and your relationship with food—not just a gravity measurement."
              </blockquote>
            </div>

            <p>
              Daily fluctuations can be caused by anything from sodium intake to muscle repair. Focus on the non-scale victories: Are your clothes fitting better? Do you have more stamina? Are you sleeping through the night?
            </p>

            <h3 className="text-2xl font-bold pt-4 text-black">Redefining Progress</h3>
            <p>
              When we stop fearing the scale, we take away its power to ruin our mood. Use the scale as a tool if you must, but never let it be the boss of your happiness.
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
              placeholder="Share your thoughts on this..."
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