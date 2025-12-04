import { Coffee, Flame, Croissant, Star, Sparkles } from "lucide-react";

const menuItems = [
  {
    category: "Espresso Bar",
    icon: Coffee,
    description: "The heart of our coffee program",
    items: [
      { name: "Classic Espresso", price: "₹120", description: "Rich and intense single shot", bestseller: false },
      { name: "Cappuccino", price: "₹180", description: "Espresso with steamed milk and foam", bestseller: true },
      { name: "Hazelnut Latte", price: "₹220", description: "Espresso, steamed milk, hazelnut syrup", bestseller: false },
      { name: "Mocha", price: "₹200", description: "Espresso, chocolate, steamed milk", bestseller: false },
    ]
  },
  {
    category: "Brew Bar",
    icon: Flame,
    description: "Slow-brewed perfection",
    items: [
      { name: "Pour Over", price: "₹250", description: "Hand-poured filter coffee", bestseller: false },
      { name: "Cold Brew", price: "₹220", description: "Steeped for 18 hours", bestseller: true },
      { name: "French Press", price: "₹200", description: "Full-bodied and robust", bestseller: false },
      { name: "Aeropress", price: "₹240", description: "Clean and flavorful", bestseller: false },
    ]
  },
  {
    category: "Pastries & Snacks",
    icon: Croissant,
    description: "Freshly baked daily",
    items: [
      { name: "Butter Croissant", price: "₹150", description: "Flaky and buttery", bestseller: true },
      { name: "Almond Muffin", price: "₹120", description: "Freshly baked daily", bestseller: false },
      { name: "Avocado Toast", price: "₹280", description: "Sourdough, smashed avocado, chili flakes", bestseller: false },
      { name: "Chicken Quiche", price: "₹250", description: "Savory tart with chicken and cheese", bestseller: false },
    ]
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      {/* Background Textures */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-medium tracking-wider uppercase">
            <Coffee className="w-3 h-3" />
            <span>Curated Selection</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="font-serif italic text-amber-500">Signature</span> Menu
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Discover our carefully crafted selection of beverages and bites, designed to elevate your daily ritual.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuItems.map((section, idx) => (
            <div key={idx} className="group relative">
              {/* Card Background with Gradient Border Effect */}
              <div className="absolute -inset-0.5 bg-linear-to-b from-amber-500/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
              
              <div className="relative h-full bg-zinc-900/80 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-amber-500/20 transition-all duration-300 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <h4 className="text-2xl font-serif font-bold text-white mb-2">{section.category}</h4>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">{section.description}</p>
                  </div>
                  <div className="p-3 bg-zinc-800 rounded-xl text-amber-500 group-hover:bg-amber-500 group-hover:text-zinc-900 transition-colors duration-300">
                    <section.icon className="w-6 h-6" />
                  </div>
                </div>
                
                {/* Items */}
                <div className="space-y-6 grow">
                  {section.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="group/item">
                      <div className="flex justify-between items-baseline mb-1 relative">
                        <h5 className="text-lg font-medium text-zinc-200 group-hover/item:text-amber-500 transition-colors pr-2 bg-zinc-900/80 z-10 relative">
                          {item.name}
                          {item.bestseller && (
                            <span className="ml-2 inline-flex items-center text-[10px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 align-middle transform -translate-y-0.5">
                              <Sparkles className="w-2 h-2 mr-1" /> Popular
                            </span>
                          )}
                        </h5>
                        {/* Dotted Line */}
                        <div className="absolute bottom-1.5 left-0 w-full border-b border-dotted border-zinc-700/50 z-0"></div>
                        
                        <span className="text-amber-500 font-serif font-bold text-lg pl-2 bg-zinc-900/80 z-10 relative">{item.price}</span>
                      </div>
                      <p className="text-zinc-500 text-sm leading-relaxed group-hover/item:text-zinc-400 transition-colors">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Bottom Decoration */}
                <div className="mt-8 pt-6 border-t border-white/5 flex justify-center">
                  <div className="w-12 h-1 rounded-full bg-zinc-800 group-hover:bg-amber-500/30 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="px-8 py-3 rounded-full border border-zinc-700 text-zinc-300 hover:text-white hover:border-amber-500 hover:bg-amber-500/10 transition-all duration-300 text-sm tracking-wider uppercase">
            View Full Menu PDF
          </button>
        </div>
      </div>
    </section>
  );
}
