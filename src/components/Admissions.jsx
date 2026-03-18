import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Baby, Phone, MessageCircle } from 'lucide-react';

const Admissions = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    mobile: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { parentName, childName, mobile } = formData;
    const message = `Hello I Master Pre School, I am interested in admission. %0A%0A*Parent Name:* ${parentName}%0A*Child Name:* ${childName}%0A*Mobile:* ${mobile}`;
    const whatsappUrl = `https://wa.me/919449368682?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="admissions" className="py-24 px-6 bg-soft-gradient-pink bg-dot-pattern relative overflow-hidden scroll-mt-20">
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-5xl">
        <div className="bg-gradient-to-br from-[#FFF1F2] to-white rounded-[48px] p-8 lg:p-16 shadow-xl border-4 border-white flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-playful font-black text-gray-800 leading-tight">
              Ready to Join the <span className="text-brand-pink">Fun?</span>
            </h2>
            <p className="text-lg text-gray-600 font-rounded font-medium leading-relaxed">
              Admissions for the 2026-27 session are now open. Fill in the details below, 
              and we'll get back to you immediately via WhatsApp!
            </p>
            
            <div className="space-y-4">
               <div className="flex items-center gap-4 text-brand-pink font-bold">
                  <div className="w-10 h-10 rounded-xl bg-brand-pink text-white flex items-center justify-center shadow-md">
                     <MessageCircle size={20} />
                  </div>
                  <span>Instant WhatsApp Support</span>
               </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-600 ml-4">Parent Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    required
                    type="text"
                    placeholder="Enter your name"
                    className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white border-2 border-brand-pink/10 focus:border-brand-pink outline-none transition-all placeholder:text-gray-300 font-medium"
                    value={formData.parentName}
                    onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-600 ml-4">Child Name</label>
                <div className="relative">
                  <Baby className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    required
                    type="text"
                    placeholder="Enter child's name"
                    className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white border-2 border-brand-pink/10 focus:border-brand-pink outline-none transition-all placeholder:text-gray-300 font-medium"
                    value={formData.childName}
                    onChange={(e) => setFormData({...formData, childName: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-600 ml-4">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    required
                    type="tel"
                    placeholder="Enter mobile number"
                    className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white border-2 border-brand-pink/10 focus:border-brand-pink outline-none transition-all placeholder:text-gray-300 font-medium"
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  />
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-5 bg-brand-pink text-white rounded-2xl font-rounded font-black text-xl shadow-lg shadow-brand-pink/30 flex items-center justify-center gap-3 active:bg-brand-pink-dark transition-colors"
              >
                Apply Now <Send size={20} />
              </motion.button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Admissions;
