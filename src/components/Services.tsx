import { motion } from 'motion/react';
import { MessageCircle, Music, Youtube, Facebook, BarChart3, Settings, Bot } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "TikTok Monetization",
      description: "We get your account fully approved for the Creator Fund, LIVE gifts, and Creativity Program.",
      icon: <Music className="text-pink-500" />,
      color: "from-pink-500/20 to-zinc-950",
      whatsapp: "https://wa.me/971501234567?text=I'm interested in TikTok Monetization"
    },
    {
      title: "YouTube Growth",
      description: "Fast-track your path to the YouTube Partner Program and start earning ad revenue from your videos.",
      icon: <Youtube className="text-red-500" />,
      color: "from-red-500/20 to-zinc-950",
      whatsapp: "https://wa.me/971501234567?text=I'm interested in YouTube Monetization"
    },
    {
      title: "Facebook In-Stream",
      description: "Unlock multiple income streams on your Facebook Page through stars, ads, and fan subscriptions.",
      icon: <Facebook className="text-blue-500" />,
      color: "from-blue-500/20 to-zinc-950",
      whatsapp: "https://wa.me/971501234567?text=I'm interested in Facebook Monetization"
    },
    {
      title: "Social Media Ads",
      description: "Run high-converting TikTok and Meta ad campaigns that bring real customers and sales growth.",
      icon: <BarChart3 className="text-green-500" />,
      color: "from-green-500/20 to-zinc-950",
      whatsapp: "https://wa.me/971501234567?text=I'm interested in Social Media Ads"
    },
    {
      title: "Account Management",
      description: "We handle your content planning, pinning, and engagement daily so you can focus on creativity.",
      icon: <Settings className="text-yellow-500" />,
      color: "from-yellow-500/20 to-zinc-950",
      whatsapp: "https://wa.me/971501234567?text=I'm interested in Account Management"
    },
    {
      title: "AI Tools Integration",
      description: "Access powerful AI tools for viral captions, thumbnails, and script generation in seconds.",
      icon: <Bot className="text-indigo-500" />,
      color: "from-indigo-500/20 to-zinc-950",
      whatsapp: "https://wa.me/971501234567?text=I'm interested in AI Tools"
    },
  ];

  return (
    <section id="services" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Our Core <span className="text-gold-500">Expertise</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto"
          >
            Everything you need to turn your social media presence into a professional income-generating machine.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`group bg-gradient-to-br ${service.color} p-8 rounded-3xl border border-zinc-800 hover:border-gold-500/50 transition-all shadow-xl flex flex-col h-full`}
            >
              <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-zinc-800">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 font-display text-white group-hover:text-gold-500 transition-colors">
                {service.title}
              </h3>
              <p className="text-zinc-400 mb-8 leading-relaxed flex-grow">
                {service.description}
              </p>
              
              <a
                href={service.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-all scale-100 hover:scale-105 active:scale-95"
              >
                <MessageCircle size={20} />
                Message on WhatsApp
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
