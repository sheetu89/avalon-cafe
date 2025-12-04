import Image from "next/image";
import Link from "next/link";
import { Coffee, MapPin, ArrowRight, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2574&auto=format&fit=crop"
          alt="Avalon Cafe Ambiance"
          fill
          className="object-cover opacity-50 animate-slow-zoom"
          priority
        />
        {/* Richer gradient for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Premium Badge */}
        <div className="animate-fade-in-up opacity-0 [animation-delay:200ms] inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-amber-200/90 text-xs md:text-sm font-medium tracking-[0.2em] uppercase shadow-2xl">
          <MapPin className="w-3 h-3" />
          <span>St. Andrews College, Gurgaon</span>
        </div>
        
        {/* Main Heading */}
        <h1 className="animate-fade-in-up opacity-0 [animation-delay:400ms] text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
          Elevate Your <br />
          <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 drop-shadow-sm">
            Coffee Ritual
          </span>
        </h1>
        
        {/* Subheading */}
        <p className="animate-fade-in-up opacity-0 [animation-delay:600ms] max-w-2xl mx-auto text-lg md:text-xl text-zinc-300/90 mb-10 leading-relaxed font-light">
          Where premium beans meet academic brilliance. <br className="hidden md:block" />
          A sanctuary for students, faculty, and connoisseurs.
        </p>
        
        {/* CTA Buttons */}
        <div className="animate-fade-in-up opacity-0 [animation-delay:800ms] flex flex-col md:flex-row items-center justify-center gap-5 w-full md:w-auto">
          <Link href="#menu" className="group relative px-8 py-4 bg-amber-600 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:bg-amber-700 hover:shadow-[0_0_20px_rgba(217,119,6,0.4)] hover:-translate-y-0.5 active:translate-y-0">
            <span className="relative z-10 flex items-center gap-2">
              View Our Menu <Coffee className="w-4 h-4" />
            </span>
          </Link>
          
          <Link href="#contact" className="group px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 hover:border-white/40 hover:-translate-y-0.5">
            <span className="flex items-center gap-2">
              Visit Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>

        {/* Operating Hours or Small Detail */}
        <div className="animate-fade-in-up opacity-0 [animation-delay:1000ms] mt-12 flex items-center gap-2 text-zinc-400 text-sm font-light tracking-wide">
          <Clock className="w-4 h-4 text-amber-500" />
          <span>Open Mon-Sat: 8:00 AM - 8:00 PM</span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in-up opacity-0 [animation-delay:1200ms]">
        <span className="text-[10px] uppercase tracking-widest text-zinc-500">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-500 to-transparent opacity-50"></div>
      </div>
    </section>
  );
}
