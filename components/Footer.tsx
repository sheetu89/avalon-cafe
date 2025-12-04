import { Facebook, Instagram, Twitter, Linkedin, ArrowRight, Heart, Coffee, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Background Textures */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-amber-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-amber-500 rounded-lg group-hover:bg-white transition-colors duration-300">
                <Coffee className="w-5 h-5 text-black group-hover:text-amber-600 transition-colors duration-300" />
              </div>
              <span className="text-2xl font-bold tracking-widest uppercase text-white group-hover:text-amber-500 transition-colors duration-300 font-serif">
                Avalon
              </span>
            </Link>
            <p className="text-zinc-400 leading-relaxed">
              Crafting exceptional coffee experiences in the heart of Gurgaon. Where passion meets perfection in every cup.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Our Menu', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`#${item.toLowerCase().replace(' ', '-')}`} 
                    className="text-zinc-400 hover:text-amber-500 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50 group-hover:bg-amber-500 transition-colors" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Visit Us</h4>
            <ul className="space-y-4 text-zinc-400">
              <li className="leading-relaxed">
                <strong className="text-white block mb-1">St. Andrews College</strong>
                Gurgaon, Haryana 122001
              </li>
              <li>
                <strong className="text-white block mb-1">Opening Hours</strong>
                Mon - Sat: 8am - 8pm<br />
                Sun: 10am - 6pm
              </li>
              <li>
                <a href="mailto:hello@avaloncafe.com" className="hover:text-amber-500 transition-colors">
                  hello@avaloncafe.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Newsletter</h4>
            <p className="text-zinc-400 mb-6">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-zinc-600"
                />
              </div>
              <button className="w-full bg-amber-600 text-white font-bold py-3 rounded-xl hover:bg-amber-700 transition-colors flex items-center justify-center gap-2 group">
                Subscribe
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Avalon Cafe. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span>for coffee lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
