import { motion } from "motion/react";
import { Award, Users, BookOpen, Heart } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Experience", value: "5+ Yrs", icon: Award },
    { label: "Happy Clients", value: "500+", icon: Users },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute inset-0 bg-emerald-50 rounded-[3rem] -rotate-3" />
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800"
              alt="Dietitian working"
              className="relative z-10 w-full rounded-[3rem] shadow-xl aspect-square object-cover border-4 border-white"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="lg:col-span-7">
            <span className="text-emerald-600 font-extrabold text-[10px] uppercase tracking-[0.2em] mb-4 block">About Your Coach</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Science-Driven <span className="text-emerald-600 italic font-black">Nutrition</span> for Real Life
            </h2>
            <p className="text-slate-600 text-base md:text-lg mb-6 leading-relaxed italic">
              Hi, I'm Sneha. I believe that health isn't about restriction; it's about empowerment. With over 5 years of clinical experience, I've helped hundreds of individuals transform their biology through evidence-based dietary shifts.
            </p>
            <p className="text-slate-500 text-sm mb-10 leading-relaxed">
              My approach integrates clinical dietary protocols with the reality of modern life. We focus on inflammation reduction, hormonal balance, and gut health to create results that last a lifetime.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:border-emerald-200">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                    <stat.icon size={20} />
                  </div>
                  <div>
                    <div className="text-xl font-black text-slate-900 leading-none">{stat.value}</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {["PCOS & Hormone Health", "Clinical Weight Loss", "Thyroid Management"].map(tag => (
                <span key={tag} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-lg border border-blue-100 uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
