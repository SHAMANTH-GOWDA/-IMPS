import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Send, User } from 'lucide-react';

const Testimonials = () => {
  const [reviews, setReviews] = useState([
    { name: "Deepa R.", text: "Excellent preschool in Kunigal. The infrastructure is modern and child-friendly." },
    { name: "Rajesh Kumar", text: "Very satisfied with the friendly staff and creative curriculum. My child loves going to school everyday!" },
    { name: "Sowmya M.", text: "A safe and nurturing environment for my child. The hands-on learning approach is truly unique." }
  ]);

  const [newName, setNewName] = useState('');
  const [newText, setNewText] = useState('');

  const handleAddReview = (e) => {
    e.preventDefault();
    if (newName && newText) {
      setReviews([{ name: newName, text: newText }, ...reviews]);
      setNewName('');
      setNewText('');
    }
  };

  return (
    <section id="testimonials" className="py-24 px-6 bg-soft-gradient-blue overflow-hidden scroll-mt-20">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-playful font-black text-gray-800 mb-4">
            What <span className="text-brand-orange">Parents</span> Say
          </h2>
          <p className="text-gray-500 font-rounded font-bold uppercase tracking-widest text-xs">
            Heartfelt reviews from our school community
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Reviews List */}
          <div className="flex-1 space-y-6">
            <AnimatePresence initial={false}>
              {reviews.map((rev, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-[32px] shadow-sm border-2 border-transparent hover:border-brand-orange/20 transition-all flex gap-6"
                >
                  <div className="text-brand-orange shrink-0">
                    <Quote size={40} className="opacity-20" />
                  </div>
                  <div>
                    <p className="text-lg text-gray-600 font-rounded font-bold italic mb-4">
                      "{rev.text}"
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                        <User size={16} />
                      </div>
                      <span className="font-rounded font-black text-gray-800 text-sm">
                        {rev.name}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* New Review Form */}
          <div className="w-full lg:w-96 bg-white p-8 rounded-[40px] shadow-xl border-4 border-brand-orange/5">
             <h3 className="text-2xl font-playful font-black text-gray-800 mb-6">Write a Review</h3>
             <form onSubmit={handleAddReview} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Your Name"
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-brand-orange outline-none transition-all font-medium"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
                <textarea 
                   rows="4"
                   placeholder="Your experience..."
                   className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-brand-orange outline-none transition-all font-medium resize-none"
                   value={newText}
                   onChange={(e) => setNewText(e.target.value)}
                   required
                />
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full py-4 bg-brand-orange text-white rounded-2xl font-rounded font-black text-lg shadow-lg shadow-brand-orange/20 flex items-center justify-center gap-2"
                >
                  Submit Review <Send size={18} />
                </motion.button>
             </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
