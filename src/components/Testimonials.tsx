import { motion } from "motion/react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "PCOS Recovery",
    content: "Didi's PCOS plan was a game-changer. My cycles are regular for the first time in years, and I've lost 8kg without feeling restricted.",
    image: "https://i.pravatar.cc/150?u=sarah",
    stats: "Lost 8kg in 3 months",
  },
  {
    name: "Rajesh K.",
    role: "Weight Transformation",
    content: "From 95kg to 78kg. The best part was that the diet included my favorite home-cooked foods. Highly recommended!",
    image: "https://i.pravatar.cc/150?u=rajesh",
    stats: "Lost 17kg",
  },
  {
    name: "Ananya S.",
    role: "Thyroid & Fatigue",
    content: "I used to feel exhausted all day. Through clinical diet interventions, my energy levels have soared. I feel like a new person.",
    image: "https://i.pravatar.cc/150?u=ananya",
    stats: "Energy Levels: 10/10",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-blue-50/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12 border-b border-blue-100 pb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-1 leading-tight tracking-tight">Success Stories</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Real transformations, science-backed results</p>
          </div>
          <p className="text-blue-600 text-[10px] font-extrabold uppercase tracking-widest hidden md:block italic">Joined by 500+ happy clients</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl border border-blue-50 shadow-sm hover:shadow-lg transition-all duration-500 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-10 h-10 rounded-full object-cover shadow-sm group-hover:scale-110 transition-transform" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                  <div className="text-[9px] font-extrabold text-emerald-600 uppercase tracking-widest leading-none">{t.role}</div>
                </div>
              </div>
              <p className="text-slate-600 text-xs italic mb-4 leading-relaxed">
                "{t.content}"
              </p>
              <div className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[9px] font-extrabold rounded-lg uppercase tracking-wider inline-block">
                {t.stats}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 md:p-12 bg-emerald-600 rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block px-3 py-1 bg-white/20 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-full mb-4 backdrop-blur-md">
                Free Lead Magnet
              </div>
              <h3 className="text-3xl font-display font-extrabold text-white mb-4 leading-tight italic">Start Your Story Today</h3>
              <p className="text-emerald-100 text-sm mb-0 italic max-w-sm">
                Download my free <span className="underline decoration-emerald-300 font-bold">"7-Day Detox & Energy Guide"</span> to jumpstart your metabolism and feel lighter.
              </p>
            </div>
            <div className="flex md:justify-end">
              <button className="px-8 py-4 bg-white text-emerald-600 font-extrabold rounded-xl shadow-xl hover:bg-emerald-50 transition-all scale-105 uppercase tracking-widest text-xs">
                Download Free PDF Guide
              </button>
            </div>
          </div>
          {/* Abstract blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-700/50 rounded-full blur-2xl translate-y-1/2 -track-x-1/2" />
        </div>
      </div>
    </section>
  );
}
