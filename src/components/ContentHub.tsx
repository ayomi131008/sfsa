import { useState } from "react";
import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Download, Star, Clock, Eye, CheckCircle2 } from "lucide-react";
import { MACHINIMAS, MISSIONS, TUTORIALS, FUNNY_MOMENTS } from "../constants";
import { TabType } from "../types";

const tabs: { id: TabType; label: string }[] = [
  { id: "machinima", label: "Machinimas" },
  { id: "missions", label: "DYOM Missions" },
  { id: "tutorials", label: "Tutorials" },
  { id: "funny", label: "Funny Moments" },
];

export default function ContentHub() {
  const [activeTab, setActiveTab] = useState<TabType>("machinima");

  return (
    <section id="machinimas" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col gap-8 mb-12">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-4 text-sm font-black uppercase tracking-widest transition-soft whitespace-nowrap ${
                  activeTab === tab.id ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-grove"
                  />
                )}
              </button>
            ))}
          </div>
          <div className="hidden md:block text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">
            Showing {activeTab === "machinima" ? MACHINIMAS.length : activeTab === "missions" ? MISSIONS.length : activeTab === "tutorials" ? TUTORIALS.length : FUNNY_MOMENTS.length} Recent Assets
          </div>
        </div>
      </div>

      {/* Grid Display */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {activeTab === "machinima" && MACHINIMAS.map((v) => <VideoCard key={v.id} video={v} />)}
            {activeTab === "missions" && MISSIONS.map((m) => <MissionCard key={m.id} mission={m} />)}
            {activeTab === "tutorials" && TUTORIALS.map((t) => <VideoCard key={t.id} video={t} />)}
            {activeTab === "funny" && FUNNY_MOMENTS.map((f) => <VideoCard key={f.id} video={f} />)}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function VideoCard({ video }: { video: any, key?: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5, borderColor: "rgba(16, 185, 129, 0.3)" }}
      className="group bg-zinc-900/40 border border-white/5 rounded-2xl p-4 flex flex-col gap-4 transition-all"
    >
      <div className="aspect-video bg-zinc-800 rounded-xl overflow-hidden relative">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter shadow-lg">
          {video.duration}
        </div>
        <div className="absolute top-2 left-2 bg-sunset text-zinc-950 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter flex items-center gap-1 shadow-lg">
           <Star size={10} fill="currentColor" /> {video.rating}
        </div>
      </div>

      <div className="flex flex-col gap-1 flex-1">
        <span className="text-[10px] font-black uppercase text-grove tracking-widest italic opacity-80">{video.category} release</span>
        <h3 className="font-black leading-tight uppercase text-lg group-hover:text-grove transition-soft">
          {video.title}
        </h3>
        <p className="text-[10px] text-zinc-500 line-clamp-2 mt-1 uppercase font-bold tracking-wider">
           {video.views} Views • Published into Shot Hub
        </p>
      </div>
      
      <button className="w-full py-3 rounded-lg bg-zinc-950 hover:bg-grove hover:text-zinc-950 text-xs font-black uppercase tracking-widest transition-all border border-white/5">
         Watch Film
      </button>
    </motion.div>
  );
}

function MissionCard({ mission }: { mission: any, key?: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5, borderColor: "rgba(245, 158, 11, 0.3)" }}
      className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6 flex flex-col gap-4 transition-all"
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-black uppercase text-sunset tracking-widest italic opacity-80">DYOM Mission • {mission.version}</span>
          <h3 className="font-black text-xl uppercase tracking-tight">{mission.title}</h3>
        </div>
        <div className="bg-zinc-950 px-2 py-1 border border-white/5 rounded text-[10px] font-black text-zinc-500">
           {mission.size}
        </div>
      </div>

      <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3 italic opacity-70">
        {mission.description}
      </p>

      <div className="grid grid-cols-2 gap-2 my-2">
        {mission.features.map((feature: string) => (
          <div key={feature} className="flex items-center gap-2 text-[10px] text-zinc-300 font-black uppercase tracking-wider">
            <CheckCircle2 size={12} className="text-grove" />
            {feature}
          </div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-auto py-3 rounded-lg bg-white text-zinc-950 text-xs font-black uppercase tracking-widest transition-all shadow-[0_4px_15px_rgba(255,255,255,0.1)]"
      >
        Unlock Assets
      </motion.button>
    </motion.div>
  );
}
