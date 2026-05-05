import React, { useState, ReactNode } from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Clock, Menu, X, Instagram, Facebook } from 'lucide-react';

// --- Shared Components ---

const Button = ({ children, variant = 'primary', className = '' }: { children: ReactNode, variant?: 'primary' | 'outline', className?: string }) => {
  const baseStyles = "px-8 py-2 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 transform hover:scale-105 active:scale-95";
  const variants = {
    primary: "bg-brand-forest text-white hover:bg-brand-olive shadow-lg hover:shadow-brand-forest/20",
    outline: "border border-brand-forest text-brand-forest hover:bg-brand-forest hover:text-white"
  };
  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

// --- Navbar ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-warm-bg/80 backdrop-blur-md border-b border-brand-forest/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-forest rounded-full flex items-center justify-center text-white font-serif italic text-xl">H</div>
            <span className="font-serif text-xl font-bold tracking-tight uppercase text-brand-forest">
              HAMZA HALAL
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-brand-earth transition-colors border-b border-transparent hover:border-brand-earth">About Us</a>
            <a href="#categories" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-brand-earth transition-colors border-b border-transparent hover:border-brand-earth">Products</a>
            <a href="#location" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-brand-earth transition-colors border-b border-transparent hover:border-brand-earth">Location</a>
            <a href="tel:6312085315" className="flex items-center space-x-2 bg-brand-forest/5 px-4 py-2 rounded-full text-brand-forest hover:bg-brand-forest/10 transition-colors">
              <Phone size={14} />
              <span className="text-[10px] font-bold uppercase tracking-[0.1em]">(631) 208-5315</span>
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-forest">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-warm-bg border-b border-gray-100"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#about" className="block px-3 py-2 text-base font-medium text-gray-700">About Us</a>
            <a href="#categories" className="block px-3 py-2 text-base font-medium text-gray-700">Products</a>
            <a href="#location" className="block px-3 py-2 text-base font-medium text-gray-700">Location</a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

// --- Hero ---

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1607067384584-2fe67d82674e?auto=format&fit=crop&q=80&w=2000" 
          alt="Premium Halal Meat"
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-[#FDFBF7]/40 mix-blend-overlay"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block px-4 py-2 mb-8 text-[12px] font-bold uppercase tracking-[0.5em] text-brand-tan bg-brand-forest text-white rounded-full shadow-lg border border-white/20 animate-pulse">
            Grand Opening • May 7th, 2026
          </span>
          <div className="mb-6">
            <span className="text-xl md:text-2xl font-serif text-brand-earth tracking-[0.3em] block mb-2">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</span>
            <div className="w-12 h-px bg-brand-earth/30 mx-auto"></div>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif mb-6 leading-[1.05] italic text-brand-forest">
            Ethically Sourced.<br />
            <span className="not-italic font-bold">Purely Halal.</span>
          </h1>
          <p className="text-xl text-brand-forest/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Premium hand-slaughtered Al-Zabiha meat. Experience the finest selection of grass-fed cuts coming to Commack this Spring.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
            <a href="tel:6312085315">
              <Button>Call for Inquiries</Button>
            </a>
            <a href="#location">
              <Button variant="outline">View Map Location</Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// --- Categories ---

const categories = [
  { name: 'Baby Goat Leg', image: 'https://images.unsplash.com/photo-1628268671891-9e289873f76b?w=800&auto=format&fit=crop', description: 'Al-Zabiha Halal Premium' },
  { name: 'Lamb Leg', image: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?w=800&auto=format&fit=crop', description: 'Fresh Local Al-Zabiha' },
  { name: 'Boneless Beef', image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=800&auto=format&fit=crop', description: 'Premium Cut Certified' },
  { name: 'Quarter Leg', image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=800&auto=format&fit=crop', description: 'Organic Fresh Chicken' }
];

const Categories = () => {
  return (
    <section id="categories" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-tan mb-4 block">Al-Zabiha Halal Selection</span>
          <h2 className="text-4xl md:text-5xl font-serif italic text-brand-forest mb-4">Our Featured Cuts</h2>
          <div className="w-12 h-px bg-brand-forest/20 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-[40px] shadow-sm hover:shadow-2xl transition-all duration-500 border border-brand-forest/5"
            >
              <div className="aspect-[3/4] relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/90 via-brand-forest/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <p className="text-[10px] uppercase tracking-widest opacity-70 mb-1">{item.description}</p>
                  <h3 className="text-2xl font-serif italic">{item.name}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Our Promise ---

const PromiseItem = ({ icon, title, desc }: { icon: ReactNode, title: string, desc: string }) => (
  <div className="flex flex-col items-center text-center p-8 bg-warm-highlight/30 rounded-[40px] border border-brand-forest/5 hover:bg-warm-highlight/50 transition-colors duration-500">
    <div className="w-16 h-16 bg-brand-forest text-white rounded-full flex items-center justify-center mb-8 italic font-serif text-2xl shadow-xl shadow-brand-forest/10">
      {title.charAt(0)}
    </div>
    <h3 className="text-2xl font-serif italic mb-4 text-brand-forest">{title}</h3>
    <p className="text-brand-forest/70 leading-relaxed text-sm">{desc}</p>
  </div>
);

const OurPromise = () => {
  return (
    <section className="py-24 bg-warm-alt border-y border-brand-forest/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <PromiseItem 
            icon={<Clock size={32} />}
            title="Always Fresh"
            desc="Daily arrivals from trusted local farms ensure the highest quality and freshness for every cut."
          />
          <PromiseItem 
            icon={<MapPin size={32} />}
            title="100% Halal"
            desc="We adhere to strict Zabiha protocols, ensuring spiritual integrity and ethical slaughter practices."
          />
          <PromiseItem 
            icon={<Instagram size={32} />}
            title="Master Butchery"
            desc="Our expert butchers have decades of experience in traditional hand-cutting techniques."
          />
        </div>
      </div>
    </section>
  );
};

// --- Featured Products / About ---

const AboutSection = () => {
  return (
    <section id="about" className="py-32 overflow-hidden bg-warm-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 relative">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <div className="rounded-[80px] overflow-hidden border-8 border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1551028150-64b9f398f678?auto=format&fit=crop&q=80&w=1000" 
                  alt="Butcher at Work" 
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-brand-tan text-white p-10 rounded-[40px] shadow-2xl border-4 border-white">
                <span className="text-5xl font-serif italic font-bold block mb-1 underline decoration-white/30 underline-offset-8">20+</span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-90">Years Experience</span>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2">
            <span className="text-brand-earth font-bold text-[10px] uppercase tracking-[0.4em] mb-6 block">Our Origin Story</span>
            <h2 className="text-5xl md:text-7xl font-serif italic text-brand-forest mb-8 leading-[1.1]">
              A Legacy Crafted <br /> 
              With <span className="not-italic font-bold">Pure Intent.</span>
            </h2>
            <div className="space-y-8 text-brand-forest/70 text-lg leading-relaxed">
              <p>
                Founded on the principles of integrity and excellence, Hamza Halal Meat Shop has been the cornerstone of the community for over two decades. 
              </p>
              <p className="italic font-serif text-2xl text-brand-forest/90">
                "We believe that good food starts with respect for the animal and the tradition."
              </p>
              <p>
                That's why we personally select our livestock and maintain strict Zabiha Halal standards using only the most ethical methods.
              </p>
            </div>
            <div className="mt-12">
              <Button variant="outline">Read Our Full Story</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Location & Hours ---

const LocationHours = () => {
  return (
    <section id="location" className="py-24 bg-brand-forest text-warm-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-brand-tan font-bold text-[10px] uppercase tracking-[0.4em] mb-6 block">Direct From Source</span>
            <h2 className="text-5xl md:text-6xl font-serif italic mb-12">Find Our Store</h2>
            
            <div className="space-y-12">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin size={20} className="text-brand-tan" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-tan mb-2">Location</h4>
                  <p className="text-lg opacity-80">2160 Jerico Turnpike<br />Commack, NY 11725</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10">
                  <Clock size={20} className="text-brand-tan" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-tan mb-4">Opening Hours</h4>
                  <div className="grid grid-cols-1 gap-y-3 text-lg opacity-80">
                    <div className="flex justify-between border-b border-white/5 pb-2"><span>Mon - Sat</span> <span>8:00 AM - 8:00 PM</span></div>
                    <div className="flex justify-between border-b border-white/5 pb-2"><span>Sunday</span> <span>10:00 AM - 6:00 PM</span></div>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10">
                  <Phone size={20} className="text-brand-tan" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-tan mb-2">Contact Us</h4>
                  <p className="text-lg opacity-80">(631) 208-5315</p>
                  <p className="text-brand-tan mt-2">Hamzameatmarket@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[600px] bg-warm-alt rounded-[60px] overflow-hidden relative border-8 border-white/10 group shadow-2xl">
            <div className="absolute inset-0 bg-brand-forest/20 group-hover:bg-brand-forest/10 transition-colors duration-700 z-10"></div>
            <img 
               src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
               alt="Map Background" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
               <div className="bg-white p-4 rounded-2xl shadow-2xl mb-4 border border-brand-forest/5 flex items-center space-x-3 whitespace-nowrap">
                 <div className="w-8 h-8 bg-brand-forest text-white rounded-full flex items-center justify-center font-serif">H</div>
                 <div className="text-left">
                   <p className="text-xs font-bold text-brand-forest uppercase tracking-widest">Hamza Halal Meat</p>
                   <p className="text-[10px] text-brand-forest/60">2160 Jerico Turnpike, Commack NY</p>
                 </div>
               </div>
               <div className="w-12 h-12 bg-brand-earth text-white rounded-full flex items-center justify-center animate-bounce shadow-2xl border-4 border-white">
                 <MapPin size={24} />
               </div>
               <div className="w-4 h-4 bg-brand-forest/20 rounded-full blur-sm -mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Footer ---

const Footer = () => {
  return (
    <footer className="bg-warm-alt py-20 border-t border-brand-forest/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center pb-12 border-b border-brand-forest/10 mb-12 gap-8">
          <div className="text-center md:text-left">
            <span className="font-serif text-3xl font-bold tracking-tight text-brand-forest italic">
              HAMZA <span className="not-italic">HALAL</span>
            </span>
            <p className="mt-4 text-brand-forest/60 max-w-xs text-sm uppercase tracking-widest font-bold">Serving the community with premium quality meats since 2004.</p>
          </div>
          
          <div className="flex space-x-4">
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-brand-forest hover:text-white transition-all shadow-sm border border-brand-forest/5">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-brand-forest hover:text-white transition-all shadow-sm border border-brand-forest/5">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold text-brand-forest/40 gap-4">
          <p>© 2026 Hamza Halal Meat Shop. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-brand-earth">Privacy Policy</a>
            <a href="#" className="hover:text-brand-earth">Terms of Service</a>
          </div>
        </div>
        <div className="mt-12 flex justify-center items-center gap-3">
          <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(22,163,74,0.5)]"></div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-brand-forest">Taking Delivery Orders Now</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App Component ---

export default function HamzaHalalMeatShop() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <OurPromise />
        <Categories />
        <AboutSection />
        <LocationHours />
      </main>
      <Footer />
    </div>
  );
}
