import { motion } from "motion/react";
import { Star, CheckCircle } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "₹499",
      period: "/Consultation",
      features: ["Discovery Call", "Basic Assessment"],
      popular: false,
    },
    {
      name: "Standard",
      price: "₹999",
      period: "/Plan",
      features: ["Personalized Chart", "Recipe Guide"],
      popular: true,
    },
    {
      name: "Monthly Coaching",
      price: "₹1,999",
      period: "/Month",
      features: ["Weekly Check-ins", "WhatsApp Support"],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-[3rem] p-10 md:p-16 shadow-2xl overflow-hidden relative">
          <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 flex items-center gap-2 leading-tight">
                <span className="text-emerald-400">✦</span> Flexible <br />Pricing Plans
              </h2>
              <p className="text-slate-400 text-lg mb-8 italic">
                Choose a plan that fits your current health goals. No hidden charges.
              </p>
              <div className="inline-block px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-widest">
                Trusted by 500+ Clients
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-4">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col sm:flex-row justify-between items-center p-6 rounded-2xl border transition-all duration-300 ${
                    plan.popular 
                      ? "bg-emerald-500/20 border-emerald-500/30 scale-105 shadow-lg shadow-emerald-500/10" 
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div>
                    <p className={`text-[10px] font-extrabold uppercase tracking-widest mb-1 ${
                      plan.popular ? "text-emerald-300" : "text-slate-400"
                    }`}>
                      {plan.name} {plan.popular && "— Best Value"}
                    </p>
                    <div className="flex items-baseline gap-2">
                       <span className="text-3xl font-bold">{plan.price}</span>
                       <span className="text-xs text-slate-500">{plan.period}</span>
                    </div>
                  </div>
                  
                  <div className="hidden md:flex gap-3 text-[10px] font-medium text-slate-400 italic">
                    {plan.features.map((f, i) => (
                      <span key={i} className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-emerald-500 rounded-full" /> {f}
                      </span>
                    ))}
                  </div>

                  <button className={`mt-4 sm:mt-0 px-6 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all ${
                    plan.popular ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" : "bg-slate-700 text-white hover:bg-slate-600"
                  }`}>
                    Select Plan
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Abstract elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>
      </div>
    </section>
  );
}
