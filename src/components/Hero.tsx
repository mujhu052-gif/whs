import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-gold-600/20 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full mb-6">
              <span className="flex h-2 w-2 rounded-full bg-gold-500 animate-pulse" />
              <span className="text-sm font-medium text-zinc-400">Dubai's #1 Social Media Agency</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              Grow Your <span className="text-gold-500">Social Media.</span> <br />
              Earn More. <span className="text-zinc-500 italic">Work Smarter.</span>
            </h1>
            
            <p className="text-xl text-zinc-400 mb-8 max-w-xl leading-relaxed">
              WHS helps creators and businesses unlock monetization on TikTok, YouTube, and Facebook. 
              We combine deep platform expertise with cutting-edge AI tools to give you a true competitive edge.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#services"
                className="inline-flex items-center justify-center bg-gold-600 hover:bg-gold-500 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-gold-900/20"
              >
                Get Started Today <ArrowRight className="ml-2" size={20} />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all"
              >
                See What We Do
              </a>
            </div>
            
            <div className="flex flex-wrap gap-6 text-zinc-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-gold-500" />
                <span>Dubai-Based</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-gold-500" />
                <span>500+ Happy Clients</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-gold-500" />
                <span>Monetization Experts</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="space-y-1">
                  <div className="h-2 w-24 bg-zinc-800 rounded" />
                  <div className="h-2 w-16 bg-zinc-800 rounded" />
                </div>
                <div className="h-10 w-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                  <span className="text-gold-500 font-bold">$</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center">
                     <span className="text-2xl font-bold">🎬</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">TikTok Content</p>
                    <p className="text-xs text-zinc-500">+12% Growth</p>
                  </div>
                </div>
                <div className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center">
                     <span className="text-2xl font-bold">📈</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Revenue Stream</p>
                    <p className="text-xs text-zinc-500">Live & Stable</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-zinc-800">
                <div className="flex items-end justify-between">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${Math.random() * 60 + 20}px` }}
                      transition={{ delay: 0.5 + i * 0.05, duration: 1 }}
                      className="w-2 bg-gradient-to-t from-gold-600 to-gold-400 rounded-t-sm"
                    />
                  ))}
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 h-20 w-20 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center shadow-xl z-20"
            >
              <span className="text-3xl">🔥</span>
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 h-24 w-24 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center shadow-xl z-20"
            >
              <span className="text-4xl">🚀</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2">
        <span className="text-xs text-zinc-500 uppercase tracking-widest font-medium">Scroll to explore</span>
        <ChevronDown size={20} className="text-zinc-600" />
      </div>
    </section>
  );
}
