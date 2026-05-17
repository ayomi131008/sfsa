import { motion } from "motion/react";
import { Play, TrendingUp, Users, Download } from "lucide-react";
import { CHANNEL_STATS } from "../constants";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140%] h-[100%] overflow-hidden pointer-events-none -z-10">
         <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-grove/10 rounded-full blur-[120px]" />
         <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-sunset/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 bg-sunset/10 border border-sunset/20 px-3 py-1 rounded-full w-fit">
            <div className="w-2 h-2 rounded-full bg-sunset animate-pulse" />
            <span className="text-[10px] font-black text-sunset uppercase tracking-[0.2em]">Latest Release: Grove Street Redemption</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter uppercase">
            CINEMATIC <br />
            <span className="text-grove">MACHINIMA</span> <br />
            EXCELLENCE
          </h1>
          
          <p className="text-zinc-400 text-sm md:text-base max-w-sm font-medium leading-relaxed italic border-l-2 border-grove/50 pl-4">
            Advanced storytelling meets the streets of San Andreas. Custom DYOM missions, high-end modding, and elite cinematic direction.
          </p>

          <div className="flex flex-wrap gap-6 mt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-grove hover:bg-grove/90 text-zinc-950 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest glow-green transition-all"
            >
              Watch Latest Film
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest border border-white/10 hover:bg-white/5 transition-all"
            >
              Get Mission Assets
            </motion.button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-10 mt-4 border-t border-white/5">
            {CHANNEL_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-3xl font-black text-white leading-none">{stat.value}</span>
                <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mt-2">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column - Video Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-6 relative h-full group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-transparent to-grove/10 blur-2xl" />
          
          <div className="relative aspect-video rounded-3xl overflow-hidden glass p-1 border-white/5 shadow-2xl">
            <div className="w-full h-full rounded-2xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1605898835373-52ca1692236a?auto=format&fit=crop&q=80&w=1200" 
                alt="Latest Machinima"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white text-zinc-950 rounded-full flex items-center justify-center cursor-pointer shadow-lg transform transition-transform group-hover:scale-110">
                  <Play fill="currentColor" size={24} className="ml-1" />
                </div>
              </div>
              
              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                <div className="flex flex-col">
                  <span className="text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-1 italic">Featured Machinima</span>
                  <span className="text-2xl font-black uppercase tracking-tight text-white">The Last Ride of Grove Street</span>
                </div>
                <div className="px-3 py-1 bg-zinc-950/80 backdrop-blur-md rounded text-[10px] font-black uppercase">
                  14:22
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
