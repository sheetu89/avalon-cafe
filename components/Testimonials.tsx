import { Star, Quote, BadgeCheck, User } from "lucide-react";

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Student, Class of '24",
    content: "The best place to study on campus. The ambiance is unmatched, and the cold brew literally keeps me alive during exam week. It's my second home.",
    rating: 5,
    initials: "AS",
    color: "bg-blue-500"
  },
  {
    name: "Priya Patel",
    role: "Faculty, Arts Dept",
    content: "Avalon Cafe offers a serene environment that is hard to find elsewhere. The attention to detail in their brewing process is remarkable. A true gem.",
    rating: 5,
    initials: "PP",
    color: "bg-emerald-500"
  },
  {
    name: "Rohan Gupta",
    role: "Alumni",
    content: "I miss the hazelnut latte the most. Whenever I'm back in Gurgaon, this is my first stop. The quality hasn't dropped a bit since I graduated.",
    rating: 5,
    initials: "RG",
    color: "bg-purple-500"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      {/* Background Textures */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-amber-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-medium tracking-wider uppercase">
            <Quote className="w-3 h-3" />
            <span>Community Love</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Words from the <span className="font-serif italic text-amber-500">Family</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Don't just take our word for it. Here's what our community has to say about their Avalon experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div key={idx} className="group relative">
              {/* Hover Glow Effect */}
              <div className="absolute -inset-0.5 bg-linear-to-br from-amber-500/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
              
              <div className="relative h-full bg-zinc-900/80 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-amber-500/20 transition-all duration-300 flex flex-col">
                {/* Large Quote Icon */}
                <Quote className="absolute top-6 right-8 w-12 h-12 text-amber-500/10 group-hover:text-amber-500/20 transition-colors duration-300" />
                
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < item.rating ? "text-amber-500 fill-amber-500" : "text-zinc-700"}`} 
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-zinc-300 mb-8 leading-relaxed italic relative z-10 grow">
                  "{item.content}"
                </p>

                {/* User Profile */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <div className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-white flex items-center gap-2">
                      {item.name}
                      <BadgeCheck className="w-4 h-4 text-blue-400" />
                    </h4>
                    <span className="text-zinc-500 text-xs uppercase tracking-wider font-medium">{item.role}</span>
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
