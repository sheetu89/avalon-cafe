import Image from "next/image";
import { Instagram, ArrowUpRight, Camera } from "lucide-react";

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2670&auto=format&fit=crop",
    category: "Ambiance",
    title: "Morning Light",
    className: "md:col-span-2 md:row-span-2 h-[400px] md:h-[600px]"
  },
  {
    src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2574&auto=format&fit=crop",
    category: "Craft",
    title: "Latte Artistry",
    className: "md:col-span-1 md:row-span-1 h-[300px]"
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2694&auto=format&fit=crop",
    category: "Interior",
    title: "Cozy Corners",
    className: "md:col-span-1 md:row-span-1 h-[300px]"
  },
  {
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2670&auto=format&fit=crop",
    category: "Details",
    title: "Fresh Brew",
    className: "md:col-span-1 md:row-span-1 h-[300px]"
  },
  {
    src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2671&auto=format&fit=crop",
    category: "Process",
    title: "The Pour",
    className: "md:col-span-2 md:row-span-1 h-[300px]"
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      {/* Background Textures */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-900/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-medium tracking-wider uppercase">
              <Camera className="w-3 h-3" />
              <span>Visual Diary</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              Captured <span className="font-serif italic text-amber-500">Moments</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              A glimpse into the daily life at Avalon. From the first pour to the last sip.
            </p>
          </div>
          
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-full hover:border-amber-500/50 hover:bg-zinc-800 transition-all duration-300"
          >
            <Instagram className="w-5 h-5 text-amber-500" />
            <span className="font-medium text-zinc-300 group-hover:text-white">Follow on Instagram</span>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {galleryItems.map((item, idx) => (
            <div 
              key={idx} 
              className={`group relative overflow-hidden rounded-2xl bg-zinc-900 ${item.className}`}
            >
              {/* Image */}
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-2 block">
                    {item.category}
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-serif font-bold text-white">
                      {item.title}
                    </h3>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-amber-500 group-hover:border-amber-500 transition-colors duration-300">
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
