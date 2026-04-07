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
  Zap,
  Play,
  Plus,
  Trash2,
  Edit3,
  LogIn,
  LogOut,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SAMPLE_CARS, TESTIMONIALS, CAR_BRANDS, CONDITIONS, TRANSMISSIONS, Car } from './constants';
import { db, auth } from './firebase';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged,
  signOut,
  User
} from 'firebase/auth';

// --- Error Handling ---

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// --- Components ---

const Navbar = ({ onOpenContact, user, onLogin, onLogout, onOpenAdmin }: { 
  onOpenContact: () => void, 
  user: User | null, 
  onLogin: () => void, 
  onLogout: () => void,
  onOpenAdmin: () => void
}) => (
  <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota.svg/1200px-Toyota.svg.png" 
        alt="Toyota" 
        className="h-6 w-auto object-contain"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="flex items-center gap-4">
      <button 
        onClick={onOpenContact}
        className="hidden md:block text-sm font-medium hover:text-red-600 transition-colors"
      >
        Contact Us
      </button>
      {user ? (
        <div className="flex items-center gap-2">
          <button 
            onClick={onOpenAdmin}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-600"
            title="Admin Dashboard"
          >
            <Settings size={20} />
          </button>
          <button 
            onClick={onLogout}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-600"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
          <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-slate-200" />
        </div>
      ) : (
        <button 
          onClick={onLogin}
          className="p-2 hover:bg-slate-100 rounded-full text-slate-600"
          title="Admin Login"
        >
          <LogIn size={20} />
        </button>
      )}
      <button className="p-2 hover:bg-slate-100 rounded-full md:hidden">
        <Menu size={20} />
      </button>
      <button 
        onClick={onOpenContact}
        className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-700 transition-all shadow-sm"
      >
        Get a Quote
      </button>
    </div>
  </nav>
);

const Hero = ({ onBrowse }: { onBrowse: () => void }) => (
  <section className="relative h-[90vh] flex items-center overflow-hidden bg-slate-900">
    <motion.div 
      initial={{ scale: 1.2, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.6 }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0"
    >
      <img 
        src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1920&auto=format&fit=crop" 
        alt="Toyota Background" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent" />
    </motion.div>

    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota.svg/1200px-Toyota.svg.png" 
              alt="Toyota" 
              className="h-5 w-auto object-contain brightness-0 invert opacity-70"
              referrerPolicy="no-referrer"
            />
            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase font-display shadow-lg">
              Nigeria's #1 Toyota Dealer
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black text-white mb-12 leading-[0.9] tracking-tighter drop-shadow-2xl">
            Find Your <span className="text-red-600 italic">Perfect</span> <br /> Toyota Today
          </h1>
          <p className="text-base md:text-lg text-slate-300 mb-16 leading-relaxed max-w-lg font-medium drop-shadow-lg">
            Verified cars. Best prices in Nigeria. Easy financing options. Join over 5,000 happy Toyota owners.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <button 
              onClick={onBrowse}
              className="bg-red-600 text-white px-8 py-4 rounded-xl font-black text-sm hover:bg-red-700 transition-all hover:scale-105 shadow-xl shadow-red-600/20 flex items-center justify-center gap-2"
            >
              Browse 50+ Cars <ArrowRight size={18} />
            </button>
            <a 
              href="https://wa.me/2348000000000"
              className="bg-white text-slate-900 px-8 py-4 rounded-xl font-black text-sm hover:bg-slate-100 transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} className="text-green-600" /> Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </div>
    
    {/* Floating Stats */}
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="absolute bottom-8 left-6 right-6 hidden md:block"
    >
      <div className="container mx-auto">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 grid grid-cols-4 gap-4">
          {[
            { label: 'Cars Available', value: '50+' },
            { label: 'Happy Clients', value: '5k+' },
            { label: 'Years Experience', value: '15+' },
            { label: 'Verified Sellers', value: '100%' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center border-r border-white/10 last:border-0">
              <p className="text-2xl font-black text-white mb-0.5">{stat.value}</p>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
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

const CarCard: React.FC<{ 
  car: Car, 
  onClick: () => void, 
  isFavorite: boolean, 
  onToggleFavorite: (id: string) => void 
}> = ({ 
  car, 
  onClick, 
  isFavorite, 
  onToggleFavorite 
}) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -10 }}
    transition={{ duration: 0.4 }}
    className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100 group cursor-pointer"
    onClick={onClick}
  >
    <div className="relative aspect-[4/3] overflow-hidden">
      <img 
        src={car.images[0]} 
        alt={`${car.brand} ${car.model}`} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        <span className="bg-white/90 backdrop-blur-md text-slate-900 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
          {car.condition}
        </span>
        {car.featured && (
          <motion.span 
            initial={{ scale: 0.8 }}
            animate={{ scale: [0.8, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1"
          >
            <Star size={12} fill="currentColor" /> Featured
          </motion.span>
        )}
      </div>
      <button 
        onClick={(e) => { e.stopPropagation(); onToggleFavorite(car.id); }}
        className={`absolute top-4 right-4 p-2.5 backdrop-blur-md rounded-full transition-all ${isFavorite ? 'bg-red-600 text-white scale-110' : 'bg-white/90 text-slate-400 hover:text-red-600 hover:scale-110'}`}
      >
        <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
      {car.videoUrl && (
        <div className="absolute bottom-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-xl text-white group-hover:bg-red-600 transition-colors">
          <Play size={16} fill="currentColor" />
        </div>
      )}
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota.svg/1200px-Toyota.svg.png" 
              alt="Toyota" 
              className="h-3 w-auto object-contain opacity-60"
              referrerPolicy="no-referrer"
            />
            <h3 className="font-bold text-xl leading-tight group-hover:text-red-600 transition-colors">{car.brand} {car.model}</h3>
          </div>
          <p className="text-slate-500 text-sm">{car.year}</p>
        </div>
        <span className="font-black text-slate-900 text-xl">₦{car.price.toLocaleString()}</span>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="flex items-center gap-2 text-slate-500 text-xs bg-slate-50 p-2 rounded-xl">
          <Gauge size={14} className="text-red-600" /> {car.mileage.toLocaleString()} km
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-xs bg-slate-50 p-2 rounded-xl">
          <Zap size={14} className="text-red-600" /> {car.transmission}
        </div>
      </div>
      <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-red-600 transition-all flex items-center justify-center gap-2 group/btn">
        View Details <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  </motion.div>
);

const CarDetailsModal = ({ 
  car, 
  onClose, 
  isFavorite, 
  onToggleFavorite 
}: { 
  car: Car, 
  onClose: () => void, 
  isFavorite: boolean, 
  onToggleFavorite: (id: string) => void 
}) => {
  const [activeImage, setActiveImage] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [downPayment, setDownPayment] = useState(car.price * 0.3);
  const [months, setMonths] = useState(12);

  const monthlyPayment = useMemo(() => {
    const principal = car.price - downPayment;
    const interestRate = 0.15; // 15% annual interest
    const totalWithInterest = principal * (1 + interestRate);
    return totalWithInterest / months;
  }, [car.price, downPayment, months]);

  const handleShare = () => {
    const text = `Check out this ${car.brand} ${car.model} ${car.year} on Toyota Nigeria for ₦${car.price.toLocaleString()}!`;
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: 'Toyota Nigeria', text, url });
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`);
    }
  };

  const handlePayment = () => {
    alert('Redirecting to secure checkout for deposit of ₦50,000...');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        className="bg-white w-full max-w-4xl max-h-[95vh] rounded-t-3xl sm:rounded-3xl overflow-y-auto no-scrollbar relative"
      >
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <button 
            onClick={() => onToggleFavorite(car.id)}
            className={`p-2 backdrop-blur-md rounded-full shadow-lg transition-all ${isFavorite ? 'bg-red-600 text-white' : 'bg-white/80 hover:bg-white text-slate-400'}`}
          >
            <Heart size={24} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
          <button 
            onClick={handleShare}
            className="p-2 bg-white/80 backdrop-blur-md rounded-full shadow-lg hover:bg-white text-slate-600 transition-all"
          >
            <Share2 size={24} />
          </button>
          <button 
            onClick={onClose}
            className="p-2 bg-white/80 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-all"
          >
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image/Video Gallery */}
          <div className="p-4 md:p-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-100 relative group">
              {showVideo && car.videoUrl ? (
                <video 
                  src={car.videoUrl} 
                  controls 
                  autoPlay 
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <img 
                    src={car.images[activeImage]} 
                    alt={car.brand} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {car.videoUrl && (
                    <button 
                      onClick={() => setShowVideo(true)}
                      className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all"
                    >
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center text-red-600 shadow-xl">
                        <Play size={32} fill="currentColor" />
                      </div>
                    </button>
                  )}
                </>
              )}
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {car.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => { setActiveImage(idx); setShowVideo(false); }}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx && !showVideo ? 'border-red-600' : 'border-transparent opacity-60'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
              {car.videoUrl && (
                <button 
                  onClick={() => setShowVideo(true)}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all relative ${showVideo ? 'border-red-600' : 'border-transparent opacity-60'}`}
                >
                  <img src={car.images[0]} alt="" className="w-full h-full object-cover blur-[1px]" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <Play size={20} fill="white" className="text-white" />
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 bg-slate-50/50">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota.svg/1200px-Toyota.svg.png" 
                  alt="Toyota" 
                  className="h-6 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
                <div className="flex items-center gap-2 text-red-600 font-bold text-sm uppercase tracking-widest font-display">
                  <CheckCircle2 size={16} /> Certified Toyota
                </div>
              </div>
              <h2 className="text-4xl font-display font-black mb-2 leading-tight">{car.brand} {car.model} {car.year}</h2>
              <div className="text-4xl font-display font-black text-red-600 mb-4 tracking-tighter">₦{car.price.toLocaleString()}</div>
              <p className="text-slate-600 leading-relaxed text-lg">{car.description}</p>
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
            <div className="bg-red-600/5 p-6 rounded-2xl border border-red-600/10 mb-8">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Zap size={20} className="text-red-600" /> Pay Small Small (Financing)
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
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                  />
                  <div className="flex justify-between mt-1 text-sm font-bold">
                    <span>₦{(car.price * 0.2).toLocaleString()}</span>
                    <span className="text-red-600">₦{downPayment.toLocaleString()}</span>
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
                        className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${months === m ? 'bg-red-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}
                      >
                        {m}m
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-red-600/10 flex justify-between items-center">
                  <div className="text-slate-600 text-sm font-medium">Estimated Monthly:</div>
                  <div className="text-xl font-black text-red-600">₦{Math.round(monthlyPayment).toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handlePayment}
                className="w-full py-4 bg-red-600 text-white rounded-xl font-bold text-center hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-600/20"
              >
                <ArrowRight size={20} /> Pay Deposit (₦50,000)
              </button>
              <div className="grid grid-cols-2 gap-3">
                <a 
                  href={`tel:+2348000000000`}
                  className="py-4 bg-slate-900 text-white rounded-xl font-bold text-center hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                >
                  <Phone size={20} /> Call
                </a>
                <a 
                  href={`https://wa.me/2348000000000?text=Hi, I am interested in the ${car.brand} ${car.model} ${car.year} listed for ₦${car.price.toLocaleString()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 bg-green-600 text-white rounded-xl font-bold text-center hover:bg-green-700 transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} /> WhatsApp
                </a>
              </div>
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
  <div className="bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-[65px] z-40 px-4 py-3 shadow-sm">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by model (e.g. Camry, Hilux)..." 
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all font-medium"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto no-scrollbar pb-2 md:pb-0">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2">
            <Filter size={16} className="text-slate-400" />
            <select 
              value={filters.brand}
              onChange={(e) => onFilterChange('brand', e.target.value)}
              className="bg-transparent text-sm font-bold focus:outline-none min-w-[100px]"
            >
              <option value="">All Brands</option>
              {CAR_BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <select 
            value={filters.condition}
            onChange={(e) => onFilterChange('condition', e.target.value)}
            className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:outline-none min-w-[140px]"
          >
            <option value="">Condition</option>
            {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <select 
            value={filters.priceRange}
            onChange={(e) => onFilterChange('priceRange', e.target.value)}
            className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:outline-none min-w-[140px]"
          >
            <option value="">Price Range</option>
            <option value="0-5000000">Under ₦5M</option>
            <option value="5000000-10000000">₦5M - ₦10M</option>
            <option value="10000000-20000000">₦10M - ₦20M</option>
            <option value="20000000+">Above ₦20M</option>
          </select>
        </div>
      </div>
    </div>
  </div>
);

const Testimonials = () => (
  <section className="py-24 px-6 bg-slate-50 overflow-hidden">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-red-600 font-black uppercase tracking-widest text-sm font-display">Testimonials</span>
        <h2 className="text-5xl font-display font-black mt-4 mb-6">What Our <span className="text-red-600">Clients</span> Say</h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">Real reviews from satisfied car owners across Nigeria who found their dream Toyota with us.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t, idx) => (
          <motion.div 
            key={t.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative group hover:shadow-xl transition-all"
          >
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Star size={24} fill="currentColor" />
            </div>
            <div className="flex gap-1 text-orange-400 mb-6 mt-4">
              {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
            <p className="text-slate-700 text-lg italic mb-8 leading-relaxed">"{t.comment}"</p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:bg-red-600 transition-colors">
                {t.name[0]}
              </div>
              <div>
                <div className="font-black text-slate-900">{t.name}</div>
                <div className="text-slate-400 text-sm font-bold uppercase tracking-widest">{t.location}, Nigeria</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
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
      <div className="flex items-center gap-3 mb-4">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota.svg/1200px-Toyota.svg.png" 
          alt="Toyota" 
          className="h-6 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
        <h2 className="text-2xl font-display font-black">Get in Touch</h2>
      </div>
      <p className="text-slate-500 mb-6 font-medium">Fill the form below and our agent will call you within 30 minutes.</p>
      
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
        <button className="w-full py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20">
          Submit Request
        </button>
      </form>

      <div className="mt-8 pt-8 border-t border-slate-100 flex justify-center gap-6">
        <a href="tel:+2348000000000" className="flex flex-col items-center gap-2 group">
          <div className="p-3 bg-slate-100 rounded-full group-hover:bg-red-600 group-hover:text-white transition-all">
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
  <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
    <motion.a 
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{ 
        boxShadow: ["0px 0px 0px rgba(34, 197, 94, 0)", "0px 0px 20px rgba(34, 197, 94, 0.5)", "0px 0px 0px rgba(34, 197, 94, 0)"]
      }}
      transition={{ repeat: Infinity, duration: 2 }}
      href="https://wa.me/2348000000000" 
      className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl"
    >
      <MessageCircle size={28} />
    </motion.a>
    <motion.a 
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href="tel:+2348000000000" 
      className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-2xl md:hidden"
    >
      <Phone size={24} />
    </motion.a>
  </div>
);

const AdminDashboard = ({ 
  cars, 
  onClose, 
  onAdd, 
  onUpdate, 
  onDelete 
}: { 
  cars: Car[], 
  onClose: () => void,
  onAdd: (car: Partial<Car>) => void,
  onUpdate: (id: string, car: Partial<Car>) => void,
  onDelete: (id: string) => void
}) => {
  const [editingCar, setEditingCar] = useState<Partial<Car> | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAdding && editingCar) {
      onAdd(editingCar);
    } else if (editingCar?.id) {
      onUpdate(editingCar.id, editingCar);
    }
    setEditingCar(null);
    setIsAdding(false);
  };

  return (
    <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div>
            <h2 className="text-2xl font-black">Admin Dashboard</h2>
            <p className="text-slate-500 text-sm">Manage your Toyota inventory</p>
          </div>
          <div className="flex gap-2">
            {cars.length === 0 && (
              <button 
                onClick={() => { if(confirm('Import sample Toyota data?')) SAMPLE_CARS.forEach(c => onAdd(c)); }}
                className="bg-slate-900 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all"
              >
                Seed Sample Data
              </button>
            )}
            <button 
              onClick={() => { setEditingCar({ brand: 'Toyota', images: [''], featured: false }); setIsAdding(true); }}
              className="bg-red-600 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-red-700 transition-all"
            >
              <Plus size={20} /> Add New Car
            </button>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-all">
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="flex-grow overflow-y-auto p-6">
          {editingCar ? (
            <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Model</label>
                  <input 
                    type="text" 
                    required 
                    value={editingCar.model || ''} 
                    onChange={e => setEditingCar({...editingCar, model: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600/20 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Year</label>
                  <input 
                    type="number" 
                    required 
                    value={editingCar.year || ''} 
                    onChange={e => setEditingCar({...editingCar, year: Number(e.target.value)})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600/20 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Price (₦)</label>
                  <input 
                    type="number" 
                    required 
                    value={editingCar.price || ''} 
                    onChange={e => setEditingCar({...editingCar, price: Number(e.target.value)})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600/20 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Condition</label>
                  <select 
                    value={editingCar.condition || ''} 
                    onChange={e => setEditingCar({...editingCar, condition: e.target.value as any})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600/20 outline-none"
                  >
                    <option value="">Select Condition</option>
                    {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Main Image URL</label>
                  <input 
                    type="text" 
                    required 
                    value={editingCar.images?.[0] || ''} 
                    onChange={e => setEditingCar({...editingCar, images: [e.target.value]})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600/20 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Video URL (Optional)</label>
                  <input 
                    type="text" 
                    value={editingCar.videoUrl || ''} 
                    onChange={e => setEditingCar({...editingCar, videoUrl: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600/20 outline-none" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Description</label>
                <textarea 
                  required 
                  rows={4}
                  value={editingCar.description || ''} 
                  onChange={e => setEditingCar({...editingCar, description: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-600/20 outline-none" 
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all">
                  {isAdding ? 'Create Listing' : 'Save Changes'}
                </button>
                <button type="button" onClick={() => { setEditingCar(null); setIsAdding(false); }} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all">
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {cars.map(car => (
                <div key={car.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group">
                  <img src={car.images[0]} alt="" className="w-20 h-20 rounded-xl object-cover" referrerPolicy="no-referrer" />
                  <div className="flex-grow">
                    <h4 className="font-bold">{car.brand} {car.model} {car.year}</h4>
                    <p className="text-red-600 font-bold text-sm">₦{car.price.toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                    <button 
                      onClick={() => setEditingCar(car)}
                      className="p-2 bg-white text-slate-600 rounded-lg hover:text-red-600 shadow-sm"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button 
                      onClick={() => { if(confirm('Delete this listing?')) onDelete(car.id); }}
                      className="p-2 bg-white text-slate-600 rounded-lg hover:text-red-600 shadow-sm"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('toyotahub_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [filters, setFilters] = useState({
    brand: '',
    condition: '',
    priceRange: ''
  });

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  // Firestore Listener
  useEffect(() => {
    const q = query(collection(db, 'cars'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const carsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Car[];
      
      // If no cars in Firestore, use sample data as fallback/initial seed
      if (carsData.length === 0 && loading) {
        setCars(SAMPLE_CARS);
      } else {
        setCars(carsData);
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'cars');
    });
    return () => unsubscribe();
  }, [loading]);

  useEffect(() => {
    localStorage.setItem('toyotahub_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login Error:', error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleAddCar = async (carData: Partial<Car>) => {
    try {
      const path = 'cars';
      await addDoc(collection(db, path), {
        ...carData,
        brand: 'Toyota',
        createdAt: Timestamp.now(),
        location: carData.location || 'Lagos, Nigeria',
        transmission: carData.transmission || 'Automatic',
        fuelType: carData.fuelType || 'Petrol',
        mileage: carData.mileage || 0,
        engine: carData.engine || 'V6'
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'cars');
    }
  };

  const handleUpdateCar = async (id: string, carData: Partial<Car>) => {
    try {
      const carRef = doc(db, 'cars', id);
      const { id: _, ...data } = carData;
      await updateDoc(carRef, data);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `cars/${id}`);
    }
  };

  const handleDeleteCar = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'cars', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `cars/${id}`);
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const filteredCars = useMemo(() => {
    return cars.filter(car => {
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
  }, [cars, searchQuery, filters]);

  const scrollToCars = () => {
    const el = document.getElementById('car-listings');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        onOpenContact={() => setIsContactOpen(true)} 
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />
      
      <main className="flex-grow">
        <Hero onBrowse={scrollToCars} />
        <TrustSection />

        {/* Featured Section */}
        <section className="py-20 px-6 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-red-600 font-black uppercase tracking-widest text-sm font-display">Handpicked</span>
                <h2 className="text-4xl font-display font-black mt-2">Featured Toyota</h2>
              </div>
              <button 
                onClick={scrollToCars}
                className="text-slate-900 font-bold flex items-center gap-2 group"
              >
                View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 -mx-6 px-6">
              {cars.filter(c => c.featured).map(car => (
                <div key={car.id} className="flex-shrink-0 w-[350px]">
                  <CarCard 
                    car={car} 
                    onClick={() => setSelectedCar(car)} 
                    isFavorite={favorites.includes(car.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* New Arrivals Section */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px flex-grow bg-slate-100" />
              <h2 className="text-3xl font-display font-black px-4">New Arrivals</h2>
              <div className="h-px flex-grow bg-slate-100" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cars.slice(0, 4).map(car => (
                <div key={car.id} className="relative group">
                  <div className="absolute -top-2 -right-2 z-10 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-lg uppercase tracking-tighter">New</div>
                  <CarCard 
                    car={car} 
                    onClick={() => setSelectedCar(car)} 
                    isFavorite={favorites.includes(car.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
        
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

            {loading ? (
              <div className="py-20 flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-slate-500 font-bold">Loading Toyota Inventory...</p>
              </div>
            ) : filteredCars.length > 0 ? (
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
                  className="mt-6 text-red-600 font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Why Choose Us */}
        <section className="py-24 px-6 bg-white overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-red-600 font-black uppercase tracking-widest text-sm font-display">Our Promise</span>
                <h2 className="text-5xl font-display font-black mt-4 mb-8 leading-tight">
                  Why Thousands <span className="text-red-600">Trust Us</span>
                </h2>
                <div className="space-y-8">
                  {[
                    { 
                      title: 'Rigorous 150-Point Inspection', 
                      desc: 'Every car undergoes a comprehensive mechanical and electrical check before listing.',
                      icon: <CheckCircle2 className="text-red-600" size={24} />
                    },
                    { 
                      title: 'Transparent Pricing', 
                      desc: 'No hidden fees. The price you see is the price you pay, with clear documentation.',
                      icon: <Zap className="text-red-600" size={24} />
                    },
                    { 
                      title: '7-Day Money Back Guarantee', 
                      desc: 'Not happy with your purchase? Return it within 7 days for a full refund.',
                      icon: <Star className="text-red-600" size={24} />
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="flex-shrink-0 w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-xl mb-2">{item.title}</h4>
                        <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -top-10 -right-10 w-64 h-64 bg-red-600/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
                <img 
                  src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=800&auto=format&fit=crop" 
                  alt="Toyota Service" 
                  className="relative z-10 rounded-[3rem] shadow-2xl border-8 border-white"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -right-6 z-20 bg-slate-900 text-white p-8 rounded-3xl shadow-2xl">
                  <p className="text-4xl font-black mb-1">15+</p>
                  <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Years of Excellence</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Testimonials />

        {/* Urgency Banner */}
        <section className="bg-red-600 py-12 px-6 text-center text-white">
          <h2 className="text-3xl font-black mb-4">Don't Miss Out!</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">Our Toyota cars sell fast. Book an inspection today to secure your dream car before someone else does.</p>
          <button 
            onClick={() => setIsContactOpen(true)}
            className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all shadow-xl"
          >
            Book Inspection Now
          </button>
        </section>
      </main>

      <footer className="bg-slate-900 text-white pt-24 pb-12 px-6 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-white to-red-600" />
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota.svg/1200px-Toyota.svg.png" 
                alt="Toyota" 
                className="h-10 w-auto object-contain brightness-0 invert"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-slate-400 text-lg mb-10 max-w-md leading-relaxed">
              Nigeria's most trusted destination for certified Toyota vehicles. Excellence in every drive, transparency in every deal.
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                <motion.div 
                  key={social}
                  whileHover={{ y: -5, backgroundColor: '#dc2626' }}
                  className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Share2 size={20} />
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm p-10 rounded-[3rem] border border-white/5">
              <h4 className="text-2xl font-black mb-4">Join the Inner Circle</h4>
              <p className="text-slate-400 mb-8">Get exclusive access to new arrivals, price drops, and Toyota maintenance tips.</p>
              <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="flex-grow bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                />
                <button className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-red-700 transition-all shadow-xl shadow-red-600/20">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/5 pt-16">
          <div>
            <h5 className="font-black text-xs uppercase tracking-[0.2em] text-slate-500 mb-8">Inventory</h5>
            <ul className="space-y-4 text-slate-400 font-bold">
              <li><button onClick={scrollToCars} className="hover:text-red-600 transition-colors">All Toyota Cars</button></li>
              <li><button className="hover:text-red-600 transition-colors">New Arrivals</button></li>
              <li><button className="hover:text-red-600 transition-colors">Certified Used</button></li>
              <li><button className="hover:text-red-600 transition-colors">Special Offers</button></li>
            </ul>
          </div>
          <div>
            <h5 className="font-black text-xs uppercase tracking-[0.2em] text-slate-500 mb-8">Services</h5>
            <ul className="space-y-4 text-slate-400 font-bold">
              <li><button className="hover:text-red-600 transition-colors">Car Financing</button></li>
              <li><button className="hover:text-red-600 transition-colors">Trade-In</button></li>
              <li><button className="hover:text-red-600 transition-colors">Maintenance</button></li>
              <li><button className="hover:text-red-600 transition-colors">Insurance</button></li>
            </ul>
          </div>
          <div className="col-span-2">
            <h5 className="font-black text-xs uppercase tracking-[0.2em] text-slate-500 mb-8">Visit Us</h5>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-400 font-bold">
                <div className="w-10 h-10 bg-red-600/10 rounded-xl flex items-center justify-center text-red-600">
                  <MapPin size={20} />
                </div>
                <span>Victoria Island, Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-4 text-slate-400 font-bold">
                <div className="w-10 h-10 bg-red-600/10 rounded-xl flex items-center justify-center text-red-600">
                  <Phone size={20} />
                </div>
                <span>+234 800 000 0000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-bold">
          <p>&copy; {new Date().getFullYear()} Toyota Nigeria. All rights reserved.</p>
          <div className="flex gap-8">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
          </div>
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
        {isAdminOpen && (
          <AdminDashboard 
            cars={cars}
            onClose={() => setIsAdminOpen(false)}
            onAdd={handleAddCar}
            onUpdate={handleUpdateCar}
            onDelete={handleDeleteCar}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
