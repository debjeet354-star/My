import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between border border-blue-50 shadow-sm overflow-hidden relative">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-3/5 z-10"
          >
            <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
              Certified Nutritionist & Expert
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 mb-6">
              Transform Your Health with <span className="text-blue-600">Expert Guidance</span>
            </h1>
            <p className="text-slate-600 text-base md:text-lg mb-8 max-w-lg italic">
              Personalized diet plans for weight loss, PCOS, thyroid, and overall wellness based on 5+ years of clinical experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-blue py-4 px-8 text-base">
                Get Your Diet Plan
              </a>
              <a href="#about" className="btn-outline py-4 px-8 text-base">
                Learn More
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 20}`}
                    alt="Happy Client"
                    className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider italic">Trust by 500+ success stories</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="lg:w-2/5 mt-12 lg:mt-0 relative aspect-[4/5] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-l from-emerald-50 to-transparent rounded-full opacity-50 blur-3xl" />
            <div className="relative z-10 w-full max-w-sm overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800"
                alt="Dietitian Sneha"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
