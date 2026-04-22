import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, MessageCircle } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you! Your message has been sent.');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Let's <span className="text-gold-500">Connect</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto font-medium"
          >
            Ready to grow? Reach out through any of these channels and our team will get back to you within 24 hours.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-gold-600/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Mail className="text-gold-500" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Email Support</h4>
                  <p className="text-zinc-500 mb-2">Detailed queries and proposals</p>
                  <a href="mailto:support@whsdigital.com" className="text-gold-500 font-bold text-lg hover:underline transition-all">
                    support@whsdigital.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-gold-600/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-gold-500" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Phone / WhatsApp</h4>
                  <p className="text-zinc-500 mb-2 font-normal">Quick questions and fast answers</p>
                  <div className="space-y-3">
                    <a href="tel:+923403516101" className="block text-gold-500 font-bold text-lg hover:underline transition-all">
                      +92 340 3516101
                    </a>
                    <a 
                      href="https://wa.me/923403516101" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-green-600/10 hover:bg-green-600/20 text-green-500 px-4 py-2 rounded-lg border border-green-600/30 font-bold text-sm transition-all"
                    >
                      <MessageCircle size={16} />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-gold-600/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-gold-500" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Our Location</h4>
                  <p className="text-zinc-500 mb-2 font-normal">Headquartered in</p>
                  <p className="text-white font-bold text-lg">
                    Business Bay, Dubai, UAE
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
               <MessageSquare className="text-zinc-500" size={24} />
               <p className="text-zinc-400 text-sm">We serve clients globally. No matter where you are, we are ready to help.</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400 ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="Your Name"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 transition-all text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400 ml-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    placeholder="you@example.com"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 transition-all text-white"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400 ml-1">Your Message</label>
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="How can we help you today?"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 transition-all text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold-600 hover:bg-gold-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group"
              >
                Send My Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <p className="text-center text-xs text-zinc-500">
                We will reply within 24 hours. Your information is kept private and secure.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
