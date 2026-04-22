import { motion } from 'motion/react';
import { MessageCircle, Music, Youtube, Facebook, BarChart3, Settings, Bot, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const whatsappNumber = "923403516101";
  
  const services = [
    {
      title: "TikTok Monetization",
      price: "$299",
      description: "Get approved for the TikTok Creativity Program and LIVE gifts. We set up your region correctly so you can start earning immediately.",
      features: ["Region Switch (USA/UK)", "Policy Audit", "Tax Info Setup", "10k Growth Strategy"],
      icon: <Music className="text-pink-500" />,
      color: "from-pink-500/20 to-zinc-950",
    },
    {
      title: "YouTube Growth",
      price: "$450",
      description: "Fast-track to the YouTube Partner Program. 4,000 watch hours and 1,000 subscribers safely completed to unlock ad revenue.",
      features: ["SEO Optimization", "Watch Time Boost", "Niche Research", "Safety Guarantee"],
      icon: <Youtube className="text-red-500" />,
      color: "from-red-500/20 to-zinc-950",
    },
    {
      title: "Facebook In-Stream",
      price: "$350",
      description: "Activate In-Stream Ads and Stars on your Page. We manage page health and cross-platform monetization policies.",
      features: ["Page Audit", "In-Stream Setup", "Stars Activation", "60k Minutes Goal"],
      icon: <Facebook className="text-blue-500" />,
      color: "from-blue-500/20 to-zinc-950",
    },
    {
      title: "Meta Ads Branding",
      price: "$199/m",
      description: "Scale your business with high-ROI Meta and TikTok ad campaigns targeting your ideal paying audience.",
      features: ["Ad Creative Design", "Targeting Setup", "Pixel Tracking", "Weekly Reports"],
      icon: <BarChart3 className="text-green-500" />,
      color: "from-green-500/20 to-zinc-950",
    },
    {
      title: "Full Management",
      price: "$599/m",
      description: "Total account management including daily updates, content planning, and audience engagement.",
      features: ["Daily Content", "Engagement Plan", "Community Reply", "Monthly Growth"],
      icon: <Settings className="text-yellow-500" />,
      color: "from-yellow-500/20 to-zinc-950",
    },
    {
      title: "AI Business Suite",
      price: "$150",
      description: "Access our exclusive AI tools for viral scripts, thumbnails, and automated video workflows.",
      features: ["Script Generator", "Thumbnail Maker", "Voiceover AI", "Lifetime Access"],
      icon: <Bot className="text-indigo-500" />,
      color: "from-indigo-500/20 to-zinc-950",
    },
  ];

  return (
    <section id="services" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 mb-4 rounded-full bg-gold-600/10 border border-gold-600/30 text-gold-500 text-xs font-bold uppercase tracking-widest"
          >
            Premium Solutions
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight text-white"
          >
            Detailed <span className="text-gold-500">Service</span> Plans
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Professional monetization and growth strategies tailored for modern creators. 
            Choose a plan to see detailed features and start earning.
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
              className={`group flex flex-col bg-gradient-to-br ${service.color} p-[1px] rounded-3xl border border-zinc-800 transition-all hover:border-gold-500/40 shadow-2xl relative overflow-hidden`}
            >
              <div className="bg-zinc-950 rounded-[23px] p-8 h-full flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800 text-gold-500">
                    {service.icon}
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Starting from</p>
                    <p className="text-2xl font-display font-bold text-gold-500">{service.price}</p>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4 font-display text-white group-hover:text-gold-500 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-3 mb-8 flex-grow">
                  {service.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-3 text-sm text-zinc-300">
                      <CheckCircle2 size={16} className="text-gold-500 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
                
                <a
                  href={`https://wa.me/${whatsappNumber}?text=Hi WHS! I want to book the ${service.title} plan (${service.price}). Please send more details.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-green-500/20 active:scale-[0.98]"
                >
                  <MessageCircle size={20} />
                  Book via WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 p-10 bg-zinc-900/50 border border-zinc-800 rounded-3xl text-center backdrop-blur-sm"
        >
          <h3 className="text-2xl font-display font-bold mb-4 text-white">Need a Custom Bundle?</h3>
          <p className="text-zinc-400 mb-8 max-w-xl mx-auto text-sm">Contact us if you need multiple services. We offer special discounts for businesses and larger creators.</p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=Hi! I am looking for a custom social media package. Let's discuss pricing.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-zinc-100 hover:bg-white text-zinc-950 font-bold px-10 py-4 rounded-full transition-all group shadow-xl"
          >
            Contact for Custom Pricing
            <div className="h-2 w-2 rounded-full bg-green-500 group-hover:animate-ping" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
