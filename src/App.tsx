/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Phone, 
  MessageCircle, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Filter, 
  X, 
  Heart, 
  Share2, 
  Info, 
  ArrowRight,
  Menu,
  MapPin,
  Calendar,
  Gauge,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SAMPLE_CARS, TESTIMONIALS, CAR_BRANDS, CONDITIONS, TRANSMISSIONS, Car } from './constants';

// --- Components ---

const Navbar = ({ onOpenContact }: { onOpenContact: () => void }) => (
  <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">N</div>
      <span className="font-bold text-xl tracking-tight">NaijaDrive</span>
    </div>
    <div className="flex items-center gap-4">
      <button 
        onClick={onOpenContact}
        className="hidden md:block text-sm font-medium hover:text-primary transition-colors"
      >
        Contact Us
      </button>
      <button className="p-2 hover:bg-slate-100 rounded-full md:hidden">
        <Menu size={20} />
      </button>
      <button 
        onClick={onOpenContact}
        className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary-dark transition-all shadow-sm"
      >
        Get a Quote
      </button>
    </div>
  </nav>
);

const Hero = ({ onBrowse }: { onBrowse: () => void }) => (
  <section className="relative bg-slate-900 text-white py-16 px-6 overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-20">
      <img 
        src="https://picsum.photos/seed/hero-car/1200/800" 
        alt="Hero Background" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="relative z-10 max-w-4xl mx-auto text-center">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight"
      >
        Find Affordable Cars in <span className="text-primary">Nigeria</span> Today
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto"
      >
        Verified cars. Best prices. Easy process. Your dream car is just a click away.
      </motion.p>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <button 
          onClick={onBrowse}
          className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
        >
          Browse Cars <ChevronRight size={20} />
        </button>
        <a 
          href="https://wa.me/2348000000000" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all flex items-center justify-center gap-2"
        >
          <MessageCircle size={20} /> Chat on WhatsApp
        </a>
      </motion.div>
    </div>
  </section>
);

const TrustSection = () => (
  <section className="py-12 bg-slate-50 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-3 bg-blue-50 text-primary rounded-xl">
          <CheckCircle2 size={24} />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-1">Verified Dealers</h3>
          <p className="text-slate-500 text-sm">Every car is inspected and verified for quality.</p>
        </div>
      </div>
      <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-3 bg-orange-50 text-accent rounded-xl">
          <Zap size={24} />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-1">Affordable Prices</h3>
          <p className="text-slate-500 text-sm">We offer the most competitive prices in the market.</p>
        </div>
      </div>
      <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-3 bg-green-50 text-green-600 rounded-xl">
          <MapPin size={24} />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-1">Nationwide Delivery</h3>
          <p className="text-slate-500 text-sm">Get your car delivered anywhere in Nigeria.</p>
        </div>
      </div>
    </div>
  </section>
);

const CarCard = ({ car, onClick }: { car: Car, onClick: () => void }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -5 }}
    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 group cursor-pointer"
    onClick={onClick}
  >
    <div className="relative aspect-[4/3] overflow-hidden">
      <img 
        src={car.images[0]} 
        alt={`${car.brand} ${car.model}`} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-700">
        {car.condition}
      </div>
      <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-slate-400 hover:text-red-500 transition-colors">
        <Heart size={16} />
      </button>
    </div>
    <div className="p-4">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg leading-tight">{car.brand} {car.model} {car.year}</h3>
        <span className="font-black text-primary text-lg">₦{car.price.toLocaleString()}</span>
      </div>
      <div className="flex flex-wrap gap-3 text-slate-500 text-xs mb-4">
        <div className="flex items-center gap-1">
          <Gauge size={14} /> {car.mileage.toLocaleString()} km
        </div>
        <div className="flex items-center gap-1">
          <Zap size={14} /> {car.transmission}
        </div>
        <div className="flex items-center gap-1">
          <MapPin size={14} /> {car.location.split(',')[0]}
        </div>
      </div>
      <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all">
        View Details
      </button>
    </div>
  </motion.div>
);

const CarDetailsModal = ({ car, onClose }: { car: Car, onClose: () => void }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [downPayment, setDownPayment] = useState(car.price * 0.3);
  const [months, setMonths] = useState(12);

  const monthlyPayment = useMemo(() => {
    const principal = car.price - downPayment;
    const interestRate = 0.15; // 15% annual interest
    const totalWithInterest = principal * (1 + interestRate);
    return totalWithInterest / months;
  }, [car.price, downPayment, months]);

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        className="bg-white w-full max-w-4xl max-h-[95vh] rounded-t-3xl sm:rounded-3xl overflow-y-auto no-scrollbar relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-all"
        >
          <X size={24} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Gallery */}
          <div className="p-4 md:p-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-100">
              <img 
                src={car.images[activeImage]} 
                alt={car.brand} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {car.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary' : 'border-transparent opacity-60'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 bg-slate-50/50">
            <div className="mb-6">
              <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest mb-2">
                <CheckCircle2 size={16} /> Verified Listing
              </div>
              <h2 className="text-3xl font-black mb-2">{car.brand} {car.model} {car.year}</h2>
              <div className="text-3xl font-black text-primary mb-4">₦{car.price.toLocaleString()}</div>
              <p className="text-slate-600 leading-relaxed">{car.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white p-3 rounded-xl border border-slate-100">
                <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Condition</div>
                <div className="font-bold text-sm">{car.condition}</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-100">
                <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Transmission</div>
                <div className="font-bold text-sm">{car.transmission}</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-100">
                <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Fuel Type</div>
                <div className="font-bold text-sm">{car.fuelType}</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-100">
                <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Mileage</div>
                <div className="font-bold text-sm">{car.mileage.toLocaleString()} km</div>
              </div>
            </div>

            {/* Financing Section */}
            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 mb-8">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Zap size={20} className="text-primary" /> Pay Small Small (Financing)
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Down Payment (₦)</label>
                  <input 
                    type="range" 
                    min={car.price * 0.2} 
                    max={car.price * 0.8} 
                    step={100000}
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between mt-1 text-sm font-bold">
                    <span>₦{(car.price * 0.2).toLocaleString()}</span>
                    <span className="text-primary">₦{downPayment.toLocaleString()}</span>
                    <span>₦{(car.price * 0.8).toLocaleString()}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Duration (Months)</label>
                  <div className="flex gap-2">
                    {[6, 12, 18, 24].map(m => (
                      <button 
                        key={m}
                        onClick={() => setMonths(m)}
                        className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${months === m ? 'bg-primary text-white' : 'bg-white text-slate-600 border border-slate-200'}`}
                      >
                        {m}m
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-primary/10 flex justify-between items-center">
                  <div className="text-slate-600 text-sm font-medium">Estimated Monthly:</div>
                  <div className="text-xl font-black text-primary">₦{Math.round(monthlyPayment).toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a 
                href={`tel:+2348000000000`}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-center hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} /> Call Dealer
              </a>
              <a 
                href={`https://wa.me/2348000000000?text=Hi, I am interested in the ${car.brand} ${car.model} ${car.year} listed for ₦${car.price.toLocaleString()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-green-600 text-white rounded-xl font-bold text-center hover:bg-green-700 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} /> Chat on WhatsApp
              </a>
              <button 
                onClick={() => alert('Inspection booking feature coming soon!')}
                className="w-full py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all"
              >
                Book Inspection
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const FilterBar = ({ 
  onSearch, 
  onFilterChange,
  filters 
}: { 
  onSearch: (val: string) => void, 
  onFilterChange: (key: string, val: string) => void,
  filters: any
}) => (
  <div className="bg-white border-b border-slate-100 sticky top-[65px] z-40 px-4 py-4 overflow-x-auto no-scrollbar shadow-sm">
    <div className="max-w-6xl mx-auto flex items-center gap-3">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search brand or model..." 
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
      </div>
      
      <select 
        value={filters.brand}
        onChange={(e) => onFilterChange('brand', e.target.value)}
        className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none"
      >
        <option value="">All Brands</option>
        {CAR_BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
      </select>

      <select 
        value={filters.condition}
        onChange={(e) => onFilterChange('condition', e.target.value)}
        className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none"
      >
        <option value="">All Conditions</option>
        {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
      </select>

      <select 
        value={filters.priceRange}
        onChange={(e) => onFilterChange('priceRange', e.target.value)}
        className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none"
      >
        <option value="">Any Price</option>
        <option value="0-5000000">Under ₦5M</option>
        <option value="5000000-10000000">₦5M - ₦10M</option>
        <option value="10000000-20000000">₦10M - ₦20M</option>
        <option value="20000000+">Above ₦20M</option>
      </select>
    </div>
  </div>
);

const Testimonials = () => (
  <section className="py-20 px-6 bg-white overflow-hidden">
    <div className="max-w-4xl mx-auto text-center mb-12">
      <h2 className="text-3xl font-black mb-4">What Our Customers Say</h2>
      <p className="text-slate-500">Real reviews from satisfied car owners across Nigeria.</p>
    </div>
    <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 px-4">
      {TESTIMONIALS.map((t) => (
        <div key={t.id} className="flex-shrink-0 w-[300px] bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <div className="flex gap-1 text-orange-400 mb-4">
            {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
          </div>
          <p className="text-slate-700 italic mb-6">"{t.comment}"</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
              {t.name[0]}
            </div>
            <div>
              <div className="font-bold text-sm">{t.name}</div>
              <div className="text-slate-400 text-xs">{t.location}, Nigeria</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const ContactModal = ({ onClose }: { onClose: () => void }) => (
  <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white w-full max-w-md rounded-3xl p-8 relative"
    >
      <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full">
        <X size={24} />
      </button>
      <h2 className="text-2xl font-black mb-2">Get in Touch</h2>
      <p className="text-slate-500 mb-6">Fill the form below and our agent will call you within 30 minutes.</p>
      
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Form submitted! We will contact you soon.'); onClose(); }}>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Full Name</label>
          <input type="text" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Phone Number</label>
          <input type="tel" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Interested In</label>
          <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>Buying a Car</option>
            <option>Car Financing</option>
            <option>Selling my Car</option>
            <option>Other Enquiry</option>
          </select>
        </div>
        <button className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
          Submit Request
        </button>
      </form>

      <div className="mt-8 pt-8 border-t border-slate-100 flex justify-center gap-6">
        <a href="tel:+2348000000000" className="flex flex-col items-center gap-2 group">
          <div className="p-3 bg-slate-100 rounded-full group-hover:bg-primary group-hover:text-white transition-all">
            <Phone size={20} />
          </div>
          <span className="text-xs font-bold">Call Us</span>
        </a>
        <a href="https://wa.me/2348000000000" className="flex flex-col items-center gap-2 group">
          <div className="p-3 bg-slate-100 rounded-full group-hover:bg-green-600 group-hover:text-white transition-all">
            <MessageCircle size={20} />
          </div>
          <span className="text-xs font-bold">WhatsApp</span>
        </a>
      </div>
    </motion.div>
  </div>
);

const StickyActions = () => (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 md:hidden">
    <a 
      href="tel:+2348000000000" 
      className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
    >
      <Phone size={24} />
    </a>
    <a 
      href="https://wa.me/2348000000000" 
      className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
    >
      <MessageCircle size={24} />
    </a>
  </div>
);

// --- Main App ---

export default function App() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('naijadrive_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [filters, setFilters] = useState({
    brand: '',
    condition: '',
    priceRange: ''
  });

  useEffect(() => {
    localStorage.setItem('naijadrive_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const filteredCars = useMemo(() => {
    return SAMPLE_CARS.filter(car => {
      const matchesSearch = (car.brand + ' ' + car.model).toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBrand = !filters.brand || car.brand === filters.brand;
      const matchesCondition = !filters.condition || car.condition === filters.condition;
      
      let matchesPrice = true;
      if (filters.priceRange) {
        const [min, max] = filters.priceRange.split('-').map(Number);
        if (filters.priceRange.includes('+')) {
          matchesPrice = car.price >= 20000000;
        } else {
          matchesPrice = car.price >= min && car.price <= max;
        }
      }

      return matchesSearch && matchesBrand && matchesCondition && matchesPrice;
    });
  }, [searchQuery, filters]);

  const scrollToCars = () => {
    const el = document.getElementById('car-listings');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />
      
      <main className="flex-grow">
        <Hero onBrowse={scrollToCars} />
        <TrustSection />
        
        <div id="car-listings" className="scroll-mt-32">
          <FilterBar 
            onSearch={setSearchQuery}
            onFilterChange={(k, v) => setFilters(prev => ({ ...prev, [k]: v }))}
            filters={filters}
          />

          <section className="py-12 px-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-black">Available Cars</h2>
                <p className="text-slate-500 text-sm">Showing {filteredCars.length} results</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                <Info size={14} /> Limited Stock
              </div>
            </div>

            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map(car => (
                  <CarCard 
                    key={car.id} 
                    car={car} 
                    onClick={() => setSelectedCar(car)} 
                    isFavorite={favorites.includes(car.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <Search size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">No cars found</h3>
                <p className="text-slate-500">Try adjusting your filters or search query.</p>
                <button 
                  onClick={() => setFilters({ brand: '', condition: '', priceRange: '' })}
                  className="mt-6 text-primary font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </section>
        </div>

        <Testimonials />

        {/* Urgency Banner */}
        <section className="bg-primary py-12 px-6 text-center text-white">
          <h2 className="text-3xl font-black mb-4">Don't Miss Out!</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">Our cars sell fast. Book an inspection today to secure your dream car before someone else does.</p>
          <button 
            onClick={() => setIsContactOpen(true)}
            className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all shadow-xl"
          >
            Book Inspection Now
          </button>
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">N</div>
              <span className="font-bold text-2xl tracking-tight">NaijaDrive</span>
            </div>
            <p className="text-slate-400 mb-8 max-w-sm">
              Nigeria's most trusted online car dealership. We provide high-quality, verified cars at the best prices with flexible payment options.
            </p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
                <Share2 size={18} />
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-widest text-slate-500 text-xs">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><button onClick={scrollToCars} className="hover:text-white transition-colors">Browse Cars</button></li>
              <li><button onClick={() => setIsContactOpen(true)} className="hover:text-white transition-colors">Car Financing</button></li>
              <li><button onClick={() => setIsContactOpen(true)} className="hover:text-white transition-colors">Sell Your Car</button></li>
              <li><button onClick={() => setIsContactOpen(true)} className="hover:text-white transition-colors">Contact Us</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-widest text-slate-500 text-xs">Contact</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li className="flex items-center gap-3"><Phone size={18} className="text-primary" /> +234 800 000 0000</li>
              <li className="flex items-center gap-3"><MessageCircle size={18} className="text-primary" /> WhatsApp Support</li>
              <li className="flex items-center gap-3"><MapPin size={18} className="text-primary" /> Victoria Island, Lagos</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} NaijaDrive. All rights reserved. Built for Nigeria.
        </div>
      </footer>

      <StickyActions />

      <AnimatePresence>
        {selectedCar && (
          <CarDetailsModal 
            car={selectedCar} 
            onClose={() => setSelectedCar(null)} 
            isFavorite={favorites.includes(selectedCar.id)}
            onToggleFavorite={toggleFavorite}
          />
        )}
        {isContactOpen && (
          <ContactModal onClose={() => setIsContactOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
