import Image from "next/image";
import { CheckCircle2, Award, Users, Coffee, Star, Leaf } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-zinc-900/50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Image Composition */}
          <div className="relative">
            <div className="absolute -inset-4 bg-amber-500/20 rounded-full blur-2xl opacity-40" />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-12">
                <div className="relative h-64 rounded-2xl overflow-hidden shadow-2xl group">
                  <Image
                    src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2671&auto=format&fit=crop"
                    alt="Artisan Coffee Brewing"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <div className="relative h-48 rounded-2xl overflow-hidden shadow-2xl group">
                  <Image
                    src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2574&auto=format&fit=crop"
                    alt="Latte Art Masterpiece"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="relative h-48 rounded-2xl overflow-hidden shadow-2xl group">
                  <Image
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2694&auto=format&fit=crop"
                    alt="Modern Cafe Interior"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <div className="relative h-64 rounded-2xl overflow-hidden shadow-2xl group">
                  <Image
                    src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2661&auto=format&fit=crop"
                    alt="Premium Coffee Beans"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </div>
            </div>
            
            {/* Floating Badge - Redesigned */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-900/95 backdrop-blur-xl border border-amber-500/30 p-6 rounded-full shadow-2xl text-center w-32 h-32 flex flex-col items-center justify-center z-20 group hover:scale-105 transition-transform duration-300">
              <div className="text-xs text-zinc-400 uppercase tracking-widest mb-1">Est.</div>
              <div className="text-3xl font-serif font-bold text-amber-500">2023</div>
              <div className="w-8 h-px bg-amber-500/50 my-2"></div>
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-medium tracking-wider uppercase">
                <Award className="w-3 h-3" />
                <span>Our Story</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Crafting Moments, <br />
                <span className="font-serif italic text-amber-500">One Cup at a Time</span>
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Nestled within the vibrant campus of St. Andrews College, Avalon Cafe is more than just a coffee shop—it's a sanctuary for creativity and connection. We believe that the perfect cup of coffee has the power to inspire great ideas and foster meaningful conversations.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-zinc-800/50">
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">5k+</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider">Happy Students</div>
              </div>
              <div className="text-center border-l border-zinc-800/50">
                <div className="text-2xl font-bold text-white mb-1">100%</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider">Ethical Sourcing</div>
              </div>
              <div className="text-center border-l border-zinc-800/50">
                <div className="text-2xl font-bold text-white mb-1">15+</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wider">Varieties</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Coffee, title: "Premium Beans", desc: "Ethically sourced, 100% Arabica" },
                { icon: Users, title: "Community Hub", desc: "A space for students & faculty" },
                { icon: Award, title: "Expert Baristas", desc: "Masters of the craft" },
                { icon: Leaf, title: "Sustainable", desc: "Eco-friendly practices" }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-amber-500/30 hover:bg-zinc-800/50 transition-all duration-300 group cursor-default">
                  <div className="p-2 rounded-lg bg-zinc-800 text-amber-500 group-hover:bg-amber-500 group-hover:text-zinc-900 transition-colors duration-300">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-200 mb-1 group-hover:text-white transition-colors">{item.title}</h4>
                    <p className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <p className="text-zinc-400 italic border-l-2 border-amber-500 pl-4">
                "Avalon isn't just a place to get coffee; it's where the campus comes alive."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
