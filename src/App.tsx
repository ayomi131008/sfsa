import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import ContentHub from "./components/ContentHub";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen selection:bg-grove/30 selection:text-grove">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-grove z-[60] origin-left"
        style={{ scaleX }}
      />
      
      <Navigation />
      
      <main>
        <Hero />
        
        {/* Decorative Divider */}
        <div className="max-w-7xl mx-auto px-6">
           <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        
        <ContentHub />
        
        <Newsletter />
      </main>

      <Footer />
      
      {/* Background Radial Overlays */}
      <div className="fixed inset-0 pointer-events-none -z-50 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-grove/5 rounded-full blur-[160px]" />
        <div className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] bg-sunset/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-[20%] w-[40%] h-[40%] bg-grove/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}

