import { motion } from "motion/react";
import { Send, Bell, Shield } from "lucide-react";
import { useState, FormEvent } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
      setEmail("");
    }
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grove/5 blur-[120px] -z-10 rounded-full" />
      
      <div className="max-w-5xl mx-auto glass rounded-[40px] overflow-hidden border-white/5 relative bg-zinc-950/40">
        <div className="grid lg:grid-cols-5 items-center">
          {/* Left Side - Image/Visual */}
          <div className="hidden lg:block lg:col-span-2 h-full bg-zinc-900 border-r border-white/5 relative overflow-hidden">
             <img 
               src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800"
               alt="Mod preview"
               className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-transparent to-zinc-950/90" />
             <div className="absolute inset-0 flex flex-col justify-center p-12">
                <Bell size={40} className="text-grove mb-6" />
                <h4 className="font-display text-4xl leading-tight uppercase mb-4">Never Miss A <br /><span className="text-grove">Drop</span></h4>
                <p className="text-zinc-500 text-sm font-medium leading-relaxed">
                  Join 15,000+ creators receiving early access to custom mission scripts and storytelling assets.
                </p>
             </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:col-span-3 p-12 md:p-20">
             <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">
                EARLY ACCESS <br /><span className="text-grove font-medium italic text-3xl">MOD-DROP ALERTS</span>
             </h2>
             <p className="text-zinc-400 mb-10 max-w-md text-sm font-medium leading-relaxed">
                Join 12,000+ members receiving early mission assets and private mod scripts before they hit the channel. No spam. Just straight fire content.
             </p>

             {isSubmitted ? (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="p-6 bg-grove/10 border border-grove/20 rounded-2xl text-grove flex items-center gap-4"
               >
                 <div className="w-10 h-10 bg-grove rounded-full flex items-center justify-center text-zinc-950">
                    <Send size={18} />
                 </div>
                 <div>
                   <p className="font-black uppercase text-xs tracking-widest">ACCESS GRANTED!</p>
                   <p className="text-[10px] text-grove/80 mt-0.5 uppercase font-bold tracking-wider">Check your email for the welcome bundle.</p>
                 </div>
               </motion.div>
             ) : (
               <form onSubmit={handleSubmit} className="relative group">
                 <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                       <input 
                         type="email" 
                         required
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                         placeholder="carl_johnson@ganton.com"
                         className="w-full bg-zinc-950 border border-white/10 rounded-xl px-6 py-4 text-xs font-medium focus:outline-none focus:border-grove transition-all peer placeholder:text-zinc-700"
                       />
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-grove text-zinc-950 px-10 py-4 rounded-xl font-black uppercase text-xs tracking-[0.2em] shadow-[0_4px_15px_rgba(16,185,129,0.4)] transition-all hover:bg-grove/90"
                    >
                       Unlock Now
                    </motion.button>
                 </div>
                 <div className="mt-8 flex items-center justify-center gap-2 text-zinc-600">
                    <Shield size={14} />
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-grove/40">Secure & Encrypted • Los Santos Certified</span>
                 </div>
               </form>
             )}
          </div>
        </div>
      </div>
    </section>
  );
}
