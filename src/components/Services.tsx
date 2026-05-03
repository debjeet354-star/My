import { motion } from "motion/react";
import { Weight, Apple, Heart, Activity, Stethoscope } from "lucide-react";

const services = [
  {
    title: "Weight Loss",
    description: "Sustainable fat loss without starving.",
    icon: Weight,
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    btnColor: "border-emerald-200 text-emerald-700",
  },
  {
    title: "PCOS Diet",
    description: "Hormonal balance via nutrition.",
    icon: Heart,
    color: "bg-blue-50 text-blue-600 border-blue-100",
    btnColor: "border-blue-200 text-blue-700",
  },
  {
    title: "Thyroid Health",
    description: "Metabolic health management.",
    icon: Stethoscope,
    color: "bg-indigo-50 text-indigo-600 border-indigo-100",
    btnColor: "border-indigo-200 text-indigo-700",
  },
  {
    title: "Monthly Coaching",
    description: "1-on-1 monthly mentorship.",
    icon: Activity,
    color: "bg-slate-50 text-slate-600 border-slate-100",
    btnColor: "border-slate-200 text-slate-700",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10 border-b border-slate-100 pb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-1 leading-tight">Tailored Services</h2>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Science-backed nutrition for specific goals</p>
          </div>
          <a href="#contact" className="text-emerald-600 text-sm font-bold hover:underline">View All Services →</a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`p-5 rounded-2xl border ${service.color} group hover:shadow-md transition-all duration-300`}
            >
              <div className={`w-10 h-10 bg-white rounded-xl mb-4 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                <service.icon size={20} />
              </div>
              <h3 className="font-bold text-base mb-1 text-slate-900">{service.title}</h3>
              <p className="text-[11px] text-slate-600 mb-4 leading-relaxed line-clamp-2">
                {service.description}
              </p>
              <button className={`w-full py-2 bg-white border ${service.btnColor} rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowRight({ size }: { size: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
