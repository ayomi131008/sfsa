import { motion } from "motion/react";
import { Youtube, Disc as Discord, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center glass px-8">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-8"
        >
          <div className="flex flex-col leading-none cursor-pointer">
            <span className="text-xl font-black tracking-tighter text-white uppercase">
              SHOTS FROM <span className="text-grove">SAN ANDREAS</span>
            </span>
            <span className="text-[10px] tracking-[0.3em] font-medium text-zinc-500 uppercase mt-0.5">
              @sfsastudios entertainment
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-zinc-400">
            {["Machinimas", "DYOM Missions", "Mods", "Tutorials"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="hover:text-white transition-soft"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Action Button */}
        <div className="flex items-center gap-6">
          <motion.a
            href="https://youtube.com/@sfsastudios"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-grove text-zinc-950 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest glow-green transition-soft flex items-center gap-2"
          >
            <Youtube size={14} strokeWidth={3} />
            <span className="hidden sm:inline">SUBSCRIBE NOW</span>
          </motion.a>
          
          <button 
            className="md:hidden text-zinc-100 p-1"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden mt-4 pb-4 border-t border-white/10 flex flex-col gap-4 text-center py-6"
        >
          {["Machinimas", "DYOM Missions", "Mods", "Tutorials"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-lg font-display uppercase hover:text-grove transition-soft"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="flex justify-center gap-6 mt-4">
            <Discord className="text-zinc-400 hover:text-white transition-soft cursor-pointer" />
            <Youtube className="text-zinc-400 hover:text-white transition-soft cursor-pointer" />
          </div>
        </motion.div>
      )}
    </nav>
  );
}
