"use client";

import { useState, useEffect } from "react";
import { Menu, X, Coffee, Phone, Clock, Instagram, Facebook, Twitter } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Active section detection
      const sections = document.querySelectorAll("section");
      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 150) {
          current = section.getAttribute("id") || "";
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Top Bar - Hides on Scroll */}
      <div 
        className={`fixed top-0 left-0 right-0 z-51 bg-zinc-950 text-zinc-400 text-[10px] md:text-xs font-medium tracking-widest uppercase border-b border-white/5 transition-transform duration-500 flex justify-between items-center px-6 md:px-12 h-10 ${
          isScrolled ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-amber-500" />
            <span>Open: 8:00 AM - 8:00 PM</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5">
            <Phone className="w-3 h-3 text-amber-500" />
            <span>+91 98765 43210</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline">Follow us:</span>
          <div className="flex gap-3">
            <a href="#" className="hover:text-amber-500 transition-colors"><Instagram className="w-3 h-3" /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Facebook className="w-3 h-3" /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Twitter className="w-3 h-3" /></a>
          </div>
        </div>
      </div>

      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "top-0 py-4 bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "top-10 py-6 bg-transparent border-b border-white/5"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group relative z-50">
            <div className={`p-2 bg-amber-500 rounded-lg group-hover:bg-white transition-all duration-500 shadow-[0_0_15px_rgba(245,158,11,0.5)] ${isScrolled ? 'scale-90' : 'scale-100'}`}>
              <Coffee className="w-5 h-5 text-black group-hover:text-amber-600 transition-colors duration-300" />
            </div>
            <span className="text-2xl font-bold tracking-widest uppercase text-white group-hover:text-amber-500 transition-colors duration-300 font-serif">
              Avalon
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-medium tracking-wide transition-colors group/link py-2 ${
                    isActive ? "text-amber-500" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  <span 
                    className={`absolute bottom-0 left-0 h-0.5 bg-amber-500 transition-all duration-300 shadow-[0_0_10px_rgba(245,158,11,0.8)] ${
                      isActive ? "w-full" : "w-0 group-hover/link:w-full"
                    }`} 
                  />
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className={`px-6 py-2.5 text-sm font-semibold border rounded-full transition-all duration-300 active:scale-95 ${
              isScrolled 
                ? "bg-amber-600 border-amber-600 text-white hover:bg-amber-700 hover:shadow-[0_0_20px_rgba(217,119,6,0.4)]" 
                : "text-white border-white/20 hover:bg-white hover:text-black hover:border-white"
            }`}>
              Book a Table
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors relative z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/95 backdrop-blur-2xl z-40 md:hidden transition-all duration-500 flex flex-col ${
          isMobileMenuOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-10"
        }`}
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
        
        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-3xl font-serif transition-colors relative group ${
                activeSection === link.href.substring(1) ? "text-amber-500" : "text-zinc-300 hover:text-white"
              }`}
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {link.name}
              <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-0.5 bg-amber-500 transition-all duration-300 ${
                activeSection === link.href.substring(1) ? "w-full" : "w-0 group-hover:w-full"
              }`} />
            </Link>
          ))}
        </div>
        
        <div className="p-8 w-full space-y-6 border-t border-white/10 bg-zinc-900/50">
          <button className="w-full py-4 text-lg font-bold text-black bg-amber-500 rounded-full hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            Book a Table
          </button>
          
          <div className="flex justify-center gap-8 text-zinc-400">
            <a href="#" className="hover:text-amber-500 transition-colors"><Instagram className="w-6 h-6" /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Facebook className="w-6 h-6" /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Twitter className="w-6 h-6" /></a>
          </div>
          
          <div className="text-center text-zinc-500 text-xs tracking-widest uppercase">
            St. Andrews College, Gurgaon
          </div>
        </div>
      </div>
    </>
  );
}
