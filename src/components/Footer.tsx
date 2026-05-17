import { Youtube, Disc as Discord, Instagram, Twitter, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 relative overflow-hidden bg-zinc-950">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-12">
           <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tighter text-white uppercase">
              SHOTS FROM <span className="text-grove">SAN ANDREAS</span>
            </span>
            <span className="text-[10px] tracking-[0.3em] font-black text-zinc-600 uppercase mt-1 italic">
              @sfsastudios entertainment studio
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
            <a href="#" className="hover:text-grove transition-colors">Machinimas</a>
            <a href="#" className="hover:text-grove transition-colors">DYOM Missions</a>
            <a href="#" className="hover:text-grove transition-colors">Custom Mods</a>
            <a href="#" className="hover:text-grove transition-colors">Tutorials</a>
          </div>

          <div className="flex gap-4">
            {[Youtube, Discord, Instagram, Twitter].map((Icon, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-zinc-600 hover:text-white hover:border-white/20 transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest italic">"Ah shit, here we go again."</span>
            <span className="text-[10px] font-black text-grove/40 uppercase tracking-[0.2em]">&copy; {currentYear} SFSAS STUDIOS</span>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-zinc-600">
               <a href="#" className="hover:text-zinc-400 transition-soft">Terms</a>
               <a href="#" className="hover:text-zinc-400 transition-soft">Privacy</a>
            </div>
            <div className="h-4 w-[1px] bg-white/5 hidden md:block"></div>
            <span className="text-[10px] font-black text-zinc-700 uppercase tracking-widest hidden md:block">San Fierro / Los Santos / Las Venturas</span>
          </div>
        </div>
      </div>
      
      {/* Decorative Text background */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 font-display text-[25vw] leading-none text-white/[0.01] select-none pointer-events-none uppercase whitespace-nowrap">
        SAN ANDREAS
      </div>
    </footer>
  );
}
