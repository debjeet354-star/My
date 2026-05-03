import { motion } from "motion/react";
import { MessageCircle, Send, Instagram, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:items-start">
          <div className="lg:col-span-5 flex flex-col h-full bg-white rounded-3xl p-8 border border-blue-50 shadow-sm">
             <h2 className="text-sm font-bold text-slate-900 mb-6 uppercase tracking-tighter">Start Your Journey</h2>
             <form className="space-y-4 flex-1" onSubmit={(e) => e.preventDefault()}>
               <div className="grid sm:grid-cols-2 gap-4">
                 <input 
                   type="text" 
                   placeholder="Full Name" 
                   className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                 />
                 <input 
                   type="tel" 
                   placeholder="Phone (WhatsApp)" 
                   className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                 />
               </div>
               <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs text-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all appearance-none">
                 <option>Select Health Goal</option>
                 <option>Weight Loss</option>
                 <option>PCOS Management</option>
                 <option>Thyroid Health</option>
                 <option>General Wellness</option>
               </select>
               <textarea 
                 rows={3} 
                 placeholder="Message (Optional)" 
                 className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all resize-none"
               />
               <button className="w-full bg-slate-900 text-white py-4 rounded-xl text-xs font-bold mt-2 uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                 Send Inquiry Request
               </button>
             </form>
             
             <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
               <a 
                 href="https://wa.me/919531626105" 
                 target="_blank"
                 className="flex-1 bg-[#25D366] text-white py-3 rounded-xl text-[10px] font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
               >
                 <MessageCircle size={14} /> WhatsApp Chat
               </a>
               <a 
                 href="#" 
                 className="flex-1 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white py-3 rounded-xl text-[10px] font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
               >
                 <Instagram size={14} /> Instagram DMs
               </a>
             </div>
          </div>

          <div className="lg:col-span-7 grid gap-6">
            <div className="bg-white rounded-3xl p-8 border border-blue-50 shadow-sm flex flex-col justify-center items-center text-center">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Mail size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">Prefer Email?</h3>
              <p className="text-sm text-slate-500 mb-4 italic">I typically respond within 2-4 hours during business days.</p>
              <a href="mailto:fitwithsneha0@gmail.com" className="text-blue-600 font-extrabold text-lg hover:underline decoration-2 underline-offset-4 tracking-tight">
                fitwithsneha0@gmail.com
              </a>
            </div>

            <div className="bg-emerald-600 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden">
               <div className="relative z-10">
                 <h3 className="text-xl font-bold mb-4 flex items-center gap-2 tracking-tight italic">
                   <span className="text-emerald-300">✦</span> Join the Community
                 </h3>
                 <p className="text-emerald-100 text-sm mb-6 max-w-sm italic">
                   Receive weekly wellness tips, recipes, and success stories directly in your inbox.
                 </p>
                 <div className="flex gap-2">
                   <input type="email" placeholder="Your Email" className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-xs placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30" />
                   <button className="bg-white text-emerald-600 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">Join</button>
                 </div>
               </div>
               {/* Abstract blob */}
               <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-emerald-500 rounded-full opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
