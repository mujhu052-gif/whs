import { Instagram, Youtube, Facebook, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 pt-20 pb-10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <span className="text-2xl font-display font-bold tracking-tighter text-gold-500">
              WHS<span className="text-white">SOCIAL</span>
            </span>
            <p className="text-zinc-500 text-sm leading-relaxed pr-4">
              Premium social media management and monetization agency based in Dubai. We help you turn your passion into a professional business.
            </p>
            <div className="flex gap-4">
              {[Instagram, Youtube, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 hover:text-gold-500 hover:border-gold-500 transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#home" className="hover:text-gold-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Our Services</a></li>
              <li><a href="#contact" className="hover:text-gold-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Monetization</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#services" className="hover:text-gold-500 transition-colors">TikTok Creator Fund</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">YouTube Partner Program</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Facebook In-Stream Ads</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Account Management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-zinc-600 text-xs">
            © 2026 WHS Social Media Management & Software. All rights reserved. Based in Dubai, UAE.
          </p>
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-zinc-500 hover:text-white transition-colors"
          >
            <span className="text-xs uppercase tracking-widest font-bold">Back to top</span>
            <div className="h-8 w-8 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center group-hover:border-gold-500 group-hover:text-gold-500 transition-all">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
