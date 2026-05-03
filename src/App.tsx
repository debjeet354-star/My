/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "Will I have to eat boring food or stop eating out?",
      answer: "Not at all! My philosophy is based on inclusion, not exclusion. I customize plans to include your favorite home-cooked meals and even provide a 'Dining Out' guide so you can enjoy your social life while meeting your goals."
    },
    {
      question: "How soon can I see results?",
      answer: "While every body is different, most clients report improved energy levels and better digestion within the first 10 days. Sustainable weight loss or hormonal balancing typically shows visible progress within 4-6 weeks."
    },
    {
      question: "Is this a one-time diet chart?",
      answer: "I offer both one-time plans and ongoing coaching. However, for conditions like PCOS or Thyroid, I highly recommend my Monthly Coaching for continuous management and sustainable lifestyle shifts."
    },
    {
      question: "Do you provide supplements?",
      answer: "I focus on 'Food First.' If clinical blood reports suggest a deficiency, I will recommend high-quality, safe supplements that you can purchase from any reputable pharmacy."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2 leading-tight tracking-tight">Common <span className="text-emerald-600 italic">Questions</span></h2>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Everything you need to know about starting</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-blue-50 rounded-2xl overflow-hidden bg-slate-50/30">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 text-left flex justify-between items-center bg-white hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-900 text-sm italic">{faq.question}</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  {openIndex === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>
              {openIndex === i && (
                <motion.div 
                   initial={{ height: 0, opacity: 0 }}
                   animate={{ height: "auto", opacity: 1 }}
                   className="px-6 pb-5 text-slate-600 text-[13px] leading-relaxed italic"
                >
                  {faq.answer}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg selection:bg-emerald-100 selection:text-emerald-700">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

