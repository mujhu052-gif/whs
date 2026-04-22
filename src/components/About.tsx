import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-900 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8">
         <span className="text-zinc-800 text-9xl font-black select-none">WHS</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Born in Dubai. <br />
                <span className="text-gold-500">Built for the Digital World.</span>
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                WHS Social Media Management and Software was founded with one clear goal: to make digital success accessible to everyone. 
                What started as a small team of passionate social media experts in Dubai has grown into a global agency helping creators worldwide.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                <h4 className="text-gold-500 font-bold text-xl mb-2">Our Mission</h4>
                <p className="text-sm text-zinc-500">To empower creators worldwide by giving them the tools and expert support they need to turn social media into a career.</p>
              </div>
              <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
                <h4 className="text-gold-500 font-bold text-xl mb-2">Our Vision</h4>
                <p className="text-sm text-zinc-500">To become the most trusted digital services agency in the world, known for delivering real and measurable results.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold-600/10 rounded-full flex items-center justify-center text-gold-500 font-bold">01</div>
                <p className="text-zinc-300 font-medium">Dubai-based agency with a global reach.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold-600/10 rounded-full flex items-center justify-center text-gold-500 font-bold">02</div>
                <p className="text-zinc-300 font-medium">Expertise in complex monetization policies.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold-600/10 rounded-full flex items-center justify-center text-gold-500 font-bold">03</div>
                <p className="text-zinc-300 font-medium">Real human support combined with advanced AI tools.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 pt-8">
              <div className="h-64 bg-zinc-800 rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                 <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" alt="Office" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="h-48 bg-gold-600 rounded-3xl flex items-center justify-center p-6 text-center">
                 <p className="text-2xl font-display font-bold text-white">500+ <br/> <span className="text-sm font-sans font-normal opacity-80 decoration-none">Satisfied Clients</span></p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-48 bg-zinc-800 rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                 <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" alt="Meeting" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="h-64 bg-zinc-950 border border-zinc-800 rounded-3xl flex flex-col items-center justify-center p-6 text-center shadow-2xl">
                 <span className="text-5xl mb-4">🏆</span>
                 <p className="font-display font-bold text-white">Market Leader in Dubai</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
