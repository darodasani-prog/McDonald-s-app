/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, MapPin, Search, Facebook, Twitter, Instagram, ArrowRight, Star, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface MenuItemType {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

// --- Constants ---
const MENU_ITEMS: MenuItemType[] = [
  {
    id: 1,
    name: "Big Mac®",
    category: "Burgers",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    description: "Two 100% beef patties, special sauce, lettuce, cheese, pickles, onions on a sesame seed bun."
  },
  {
    id: 2,
    name: "Quarter Pounder® with Cheese",
    category: "Burgers",
    price: 6.49,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800",
    description: "A quarter pound of 100% fresh beef that's cooked when you order."
  },
  {
    id: 3,
    name: "World Famous Fries®",
    category: "Fries",
    price: 2.99,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800",
    description: "Our World Famous Fries are made with premium potatoes and are fried to perfection."
  },
  {
    id: 4,
    name: "McNuggets® (10 pc)",
    category: "Chicken",
    price: 5.49,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800",
    description: "Tender, juicy Chicken McNuggets made with 100% white meat chicken."
  },
  {
    id: 5,
    name: "McFlurry® with OREO®",
    category: "Desserts",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800",
    description: "Creamy vanilla soft serve swirled with OREO® cookie pieces."
  },
  {
    id: 6,
    name: "McCafé® Iced Coffee",
    category: "Beverages",
    price: 2.49,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800",
    description: "Refreshing iced coffee made with 100% Arabica beans."
  }
];

// --- Components ---

const Navbar = ({ cartCount }: { cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 bg-mcd-yellow rounded-lg flex items-center justify-center font-black text-2xl text-mcd-red shadow-sm">M</div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">Golden Arches</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
            <a href="#" className="hover:text-mcd-red transition-colors">Menu</a>
            <a href="#" className="hover:text-mcd-red transition-colors">Deals</a>
            <a href="#" className="hover:text-mcd-red transition-colors">Locations</a>
            <a href="#" className="hover:text-mcd-red transition-colors">About</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <Search size={20} />
          </button>
          <button className="p-2 hover:bg-stone-100 rounded-full transition-colors relative">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-mcd-red text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
          <button className="btn-primary py-2 px-6 text-sm hidden sm:block">
            Order Now
          </button>
          <button className="md:hidden p-2 hover:bg-stone-100 rounded-full">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <span className="inline-block bg-mcd-yellow/20 text-mcd-red font-bold px-4 py-1 rounded-full text-sm mb-6">
            New Seasonal Special
          </span>
          <h1 className="text-6xl md:text-8xl font-black leading-tight mb-6">
            Your Favorites, <br />
            <span className="text-mcd-red">Delivered.</span>
          </h1>
          <p className="text-lg text-stone-600 mb-8 max-w-md">
            Craving the classics? Get your Big Mac, World Famous Fries, and more delivered straight to your door.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-secondary flex items-center gap-2">
              Order Now <ArrowRight size={18} />
            </button>
            <button className="btn-primary">
              View Menu
            </button>
          </div>
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                  alt="User" 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center text-mcd-yellow">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="text-xs text-stone-500 font-medium">Over 1M+ happy customers</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-mcd-yellow rounded-full blur-3xl opacity-20 -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1200" 
            alt="Delicious Burger" 
            className="w-full h-auto drop-shadow-2xl rounded-3xl transform hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">Fast Delivery</p>
                <p className="font-bold">Under 20 Mins</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const MenuSection = ({ onAddToCart }: { onAddToCart: () => void }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Burgers", "Fries", "Chicken", "Desserts", "Beverages"];

  const filteredItems = activeCategory === "All" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section className="py-24 bg-white" id="menu">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-black mb-4">Explore Our Menu</h2>
            <p className="text-stone-500 max-w-md">From our world-famous fries to our iconic burgers, there's something for everyone.</p>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-mcd-red text-white shadow-lg shadow-mcd-red/20' 
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={item.id}
                className="group bg-stone-50 rounded-3xl overflow-hidden border border-stone-100 hover:border-mcd-yellow/50 transition-all hover:shadow-2xl hover:shadow-mcd-yellow/10"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-mcd-red">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold group-hover:text-mcd-red transition-colors">{item.name}</h3>
                    <span className="text-lg font-black text-mcd-red">${item.price}</span>
                  </div>
                  <p className="text-sm text-stone-500 mb-6 line-clamp-2">{item.description}</p>
                  <button 
                    onClick={onAddToCart}
                    className="w-full py-3 rounded-2xl bg-white border-2 border-stone-200 font-bold flex items-center justify-center gap-2 hover:bg-mcd-yellow hover:border-mcd-yellow transition-all"
                  >
                    Add to Cart <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-mcd-yellow rounded-lg flex items-center justify-center font-black text-2xl text-mcd-red">M</div>
              <span className="font-bold text-xl tracking-tight">Golden Arches</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Bringing the joy of delicious fast food to your doorstep since 1955. Quality you can taste, service you can trust.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-mcd-red transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-mcd-red transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-mcd-red transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li><a href="#" className="hover:text-mcd-yellow transition-colors">Menu</a></li>
              <li><a href="#" className="hover:text-mcd-yellow transition-colors">Deals & Offers</a></li>
              <li><a href="#" className="hover:text-mcd-yellow transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-mcd-yellow transition-colors">Gift Cards</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li><a href="#" className="hover:text-mcd-yellow transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-mcd-yellow transition-colors">Order Status</a></li>
              <li><a href="#" className="hover:text-mcd-yellow transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-mcd-yellow transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-stone-400 text-sm mb-4">Get the latest deals and menu updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-stone-800 border-none rounded-xl px-4 py-2 text-sm w-full focus:ring-2 focus:ring-mcd-yellow outline-none"
              />
              <button className="bg-mcd-yellow text-stone-900 p-2 rounded-xl hover:bg-mcd-yellow/80 transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-500 text-xs">
          <p>© 2026 Golden Arches Corporation. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen selection:bg-mcd-yellow selection:text-stone-900">
      <Navbar cartCount={cartCount} />
      
      <main>
        <Hero />
        
        {/* Promotional Banner */}
        <section className="bg-mcd-red py-12 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="flex items-center gap-8 mx-8">
                <span className="text-white text-3xl font-black uppercase tracking-tighter">Free Delivery on orders over $20</span>
                <div className="w-3 h-3 bg-mcd-yellow rounded-full"></div>
                <span className="text-white text-3xl font-black uppercase tracking-tighter">New Spicy McChicken®</span>
                <div className="w-3 h-3 bg-mcd-yellow rounded-full"></div>
              </div>
            ))}
          </div>
        </section>

        <MenuSection onAddToCart={handleAddToCart} />

        {/* App Download Section */}
        <section className="py-24 bg-stone-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-mcd-yellow rounded-[3rem] p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              
              <div className="md:w-1/2 z-10">
                <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">Download our app & get a free Big Mac®</h2>
                <p className="text-stone-800 font-medium mb-10 text-lg">
                  Join MyMcDonald's Rewards and start earning points on every order. Plus, get exclusive deals and faster checkout.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-stone-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-stone-800 transition-all">
                    <div className="text-left">
                      <p className="text-[10px] uppercase font-bold opacity-60 leading-none">Download on the</p>
                      <p className="text-lg leading-none">App Store</p>
                    </div>
                  </button>
                  <button className="bg-stone-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-stone-800 transition-all">
                    <div className="text-left">
                      <p className="text-[10px] uppercase font-bold opacity-60 leading-none">Get it on</p>
                      <p className="text-lg leading-none">Google Play</p>
                    </div>
                  </button>
                </div>
              </div>
              
              <div className="md:w-1/2 relative">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&q=80&w=800" 
                    alt="App Preview" 
                    className="w-full max-w-sm mx-auto rounded-[2rem] shadow-2xl border-8 border-stone-900"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-mcd-red rounded-full blur-2xl opacity-30"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Custom Styles for Marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
