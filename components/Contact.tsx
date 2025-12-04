import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      {/* Background Textures */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-amber-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info & Map */}
          <div className="space-y-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-medium tracking-wider uppercase">
                <MessageSquare className="w-3 h-3" />
                <span>Get in Touch</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Visit <span className="font-serif italic text-amber-500">Avalon</span>
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
                Whether you're looking for a quiet corner to study or a space to host your next event, we're here for you.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="group p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-amber-500/30 hover:bg-zinc-900 transition-all duration-300">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-amber-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-lg mb-2 text-zinc-200">Location</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  St. Andrews College,<br />Gurgaon, Haryana 122001
                </p>
              </div>
              
              <div className="group p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-amber-500/30 hover:bg-zinc-900 transition-all duration-300">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-amber-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-lg mb-2 text-zinc-200">Contact</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  +91 98765 43210<br />
                  hello@avaloncafe.com
                </p>
              </div>

              <div className="group p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-amber-500/30 hover:bg-zinc-900 transition-all duration-300 sm:col-span-2">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-amber-500 shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-zinc-200">Opening Hours</h4>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-zinc-400">
                      <span>Mon - Sat</span>
                      <span className="text-white">8:00 AM - 8:00 PM</span>
                      <span>Sunday</span>
                      <span className="text-white">10:00 AM - 6:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Container with Glow */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-amber-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="h-64 w-full bg-zinc-900 rounded-xl overflow-hidden relative border border-zinc-800 group-hover:border-zinc-700 transition-colors">
                 <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.160177926788!2d77.04567831508057!3d28.50482598246836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d197a7f7f7f7f%3A0x7f7f7f7f7f7f7f7f!2sSt.%20Andrews%20Institute%20of%20Technology%20and%20Management!5e0!3m2!1sen!2sin!4v1625641234567!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                  className="grayscale opacity-60 hover:opacity-100 transition-all duration-500"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-b from-amber-500/5 to-transparent rounded-3xl blur-xl" />
            <div className="relative bg-zinc-900/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
              <h4 className="text-2xl font-serif font-bold mb-2">Send us a Message</h4>
              <p className="text-zinc-400 text-sm mb-8">We usually respond within 24 hours.</p>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">First Name</label>
                    <input type="text" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-200 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all placeholder:text-zinc-700" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Last Name</label>
                    <input type="text" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-200 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all placeholder:text-zinc-700" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Email Address</label>
                  <input type="email" className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-200 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all placeholder:text-zinc-700" placeholder="john@example.com" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Message</label>
                  <textarea rows={4} className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-200 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all placeholder:text-zinc-700 resize-none" placeholder="Tell us about your event or question..."></textarea>
                </div>

                <button type="button" className="w-full group bg-linear-to-r from-amber-600 to-amber-700 text-white font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(217,119,6,0.3)] transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden relative">
                  <span className="relative z-10 flex items-center gap-2">
                    Send Message <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-amber-500 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
