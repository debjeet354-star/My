export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12 border-b border-white/5 pb-12">
          <div className="col-span-2">
            <span className="text-2xl font-bold tracking-tight text-white italic block mb-4">
              Fitwith<span className="text-emerald-500 font-extrabold">SNEHA</span>
            </span>
            <p className="text-slate-400 text-xs max-w-sm mb-6 leading-relaxed italic">
              Certified clinical dietitian with 5+ years of experience. Science-driven nutrition for sustainable life changes.
            </p>
            <div className="flex gap-4">
              {['Instagram', 'WhatsApp', 'LinkedIn', 'YouTube'].map(social => (
                <a key={social} href="#" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-emerald-500 hover:border-emerald-500 transition-all text-[10px] font-bold">
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] mb-6 text-slate-300">Resources</h4>
            <ul className="space-y-3 text-xs text-slate-500 font-medium italic">
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Diet Plans</a></li>
              <li><a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors font-bold text-slate-400">Join Community</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] mb-6 text-slate-300">About</h4>
            <ul className="space-y-3 text-xs text-slate-500 font-medium italic">
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">My Story</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Legal</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          <div>© {new Date().getFullYear()} FitwithSNEHA — Health Redefined.</div>
          <div className="flex gap-6 italic">
            <span className="text-emerald-600">Built with Science</span>
            <span>Real Results</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
