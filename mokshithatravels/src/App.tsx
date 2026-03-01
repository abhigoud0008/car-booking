/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import ReactCrop, { type Crop, centerCrop, makeAspectCrop, PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { 
  Car, 
  Calendar, 
  Phone, 
  User, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  CheckCircle2,
  X,
  Menu,
  Shield,
  Clock,
  Zap,
  Plus,
  Trash2,
  Edit,
  Upload,
  Settings,
  LogOut
} from 'lucide-react';

// --- Types ---
interface CarData {
  id: string;
  name: string;
  type: string;
  image: string;
  features: string[];
  description: string;
}

// --- Components ---

const Navbar: React.FC<{ onAdminClick: () => void }> = ({ onAdminClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Cars', href: '#cars' },
    { name: 'Booking', href: '#booking' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
            <Car className="text-white" size={24} />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Mokshithatravels</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAdminClick}
            className="px-4 py-2 rounded-xl glass text-white/60 hover:text-white text-xs font-bold transition-all flex items-center gap-2"
          >
            <Settings size={14} /> Admin
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-2 rounded-full bg-white text-slate-900 text-sm font-bold shadow-xl hover:shadow-white/20 transition-all"
          >
            Book Now
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => { setIsMobileMenuOpen(false); onAdminClick(); }}
                className="text-lg font-medium text-blue-400 flex items-center gap-2"
              >
                <Settings size={18} /> Admin Panel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=1000",
      name: "Innova Crysta",
      speed: "180 KM/H",
      accel: "11.5s 0-100"
    },
    {
      url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1000",
      name: "Maruti Ciaz",
      speed: "190 KM/H",
      accel: "10.2s 0-100"
    },
    {
      url: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000",
      name: "Toyota Innova",
      speed: "175 KM/H",
      accel: "12.8s 0-100"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-bg opacity-30 blur-3xl -z-10" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px] animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
            Go anywhere, <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400">anytime</span> Explore our premium fleet
          </h1>
          <p className="text-lg text-white/60 mb-8 max-w-lg leading-relaxed">
            Experience luxury and performance with our curated collection of world-class vehicles. From electric speedsters to rugged SUVs, we have it all.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#cars"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-2xl shadow-blue-500/20 flex items-center gap-2"
            >
              Explore Fleet <ChevronRight size={20} />
            </motion.a>
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl glass text-white font-bold flex items-center gap-2"
            >
              Quick Booking
            </motion.a>
          </div>
        </motion.div>

        <div className="relative h-[400px] md:h-[500px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="relative w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-[100px] opacity-20" />
              <img 
                src={images[currentIndex].url} 
                alt={images[currentIndex].name} 
                className="relative z-10 w-full h-auto rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
              />
              
              <div className="absolute top-4 left-4 z-20 glass px-4 py-2 rounded-xl">
                <p className="text-sm font-bold text-white">{images[currentIndex].name}</p>
              </div>

              {/* Floating Stats */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 glass p-4 rounded-2xl z-20"
              >
                <p className="text-xs text-white/50 uppercase font-bold mb-1">Top Speed</p>
                <p className="text-xl font-display font-bold">{images[currentIndex].speed}</p>
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl z-20"
              >
                <p className="text-xs text-white/50 uppercase font-bold mb-1">Acceleration</p>
                <p className="text-xl font-display font-bold">{images[currentIndex].accel}</p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const CarCard: React.FC<{ car: CarData, onBook: (car: CarData) => void }> = ({ car, onBook }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="glass-dark rounded-3xl overflow-hidden group"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-xs font-bold text-blue-400">
          {car.type}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-display font-bold mb-2">{car.name}</h3>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1 text-white/60 text-sm">
            <Clock size={14} /> 24/7 Support
          </div>
          <div className="flex items-center gap-1 text-white/60 text-sm">
            <Shield size={14} /> Insured
          </div>
        </div>
        <div className="flex items-center justify-end pt-4 border-t border-white/10">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onBook(car)}
            className="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-sm shadow-lg"
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const Modal = ({ car, onClose, onConfirm }: { car: CarData | null, onClose: () => void, onConfirm: () => void }) => {
  if (!car) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="glass-dark w-full max-w-4xl rounded-[2rem] overflow-y-auto max-h-[90vh] relative"
      >
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-all"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="h-64 md:h-full">
            <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
          </div>
          <div className="p-8 md:p-12">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-2 block">{car.type}</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">{car.name}</h2>
            <p className="text-white/60 mb-8 leading-relaxed">{car.description}</p>
            
            <div className="space-y-4 mb-8">
              <h4 className="font-bold text-sm uppercase tracking-wider text-white/40">Key Features</h4>
              <div className="grid grid-cols-2 gap-3">
                {car.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 size={16} className="text-green-400" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-end gap-6 pt-8 border-t border-white/10">
              <div className="flex gap-4 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="flex-1 sm:flex-none px-8 py-4 rounded-2xl glass text-white font-bold hover:bg-white/10 transition-all"
                >
                  Back
                </button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onConfirm}
                  className="flex-1 sm:flex-none px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-xl"
                >
                  Confirm Booking
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BookingForm: React.FC<{ cars: CarData[], selectedCarName?: string }> = ({ cars, selectedCarName }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickup: '',
    drop: '',
    car: ''
  });

  useEffect(() => {
    if (selectedCarName) {
      setFormData(prev => ({ ...prev, car: selectedCarName }));
    }
  }, [selectedCarName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const message = `*New Booking Request from Mokshithatravels*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Car:* ${formData.car}%0A` +
      `*Pickup Date:* ${formData.pickup}%0A` +
      `*Drop Date:* ${formData.drop}`;
    
    const whatsappNumber = "9963237280";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="booking" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[150px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to Hit the Road?</h2>
            <p className="text-lg text-white/60 mb-10 leading-relaxed">
              Fill out the form and our team will get in touch with you within 15 minutes to finalize your dream ride.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: <Clock className="text-blue-400" />, title: "Instant Confirmation", desc: "No waiting around. Get your booking confirmed instantly." },
                { icon: <Zap className="text-purple-400" />, title: "Fast Delivery", desc: "We bring the car to your doorstep within 2 hours." },
                { icon: <Shield className="text-orange-400" />, title: "Fully Insured", desc: "All our vehicles come with comprehensive insurance." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-white/50">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[2.5rem] relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-colors"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                    <input 
                      required
                      type="tel" 
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-colors"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Pickup Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                    <input 
                      required
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-colors"
                      value={formData.pickup}
                      onChange={(e) => setFormData({...formData, pickup: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Drop Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                    <input 
                      required
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-colors"
                      value={formData.drop}
                      onChange={(e) => setFormData({...formData, drop: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Select Car</label>
                <div className="relative">
                  <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <select 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                    value={formData.car}
                    onChange={(e) => setFormData({...formData, car: e.target.value})}
                  >
                    <option value="" className="bg-slate-900">Choose your ride</option>
                    {cars.map(car => (
                      <option key={car.id} value={car.name} className="bg-slate-900">{car.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-5 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 text-white font-bold text-lg shadow-2xl shadow-purple-500/20"
              >
                Reserve Now
              </motion.button>
            </form>

            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 glass rounded-[2.5rem] flex flex-col items-center justify-center p-8 text-center z-20"
                >
                  <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                    <CheckCircle2 className="text-green-500" size={48} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Booking Successful!</h3>
                  <p className="text-white/60">Thank you, {formData.name}. We'll call you shortly at {formData.phone}.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-sm font-bold text-blue-400 hover:underline"
                  >
                    Back to form
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const AdminPanel: React.FC<{ 
  cars: CarData[], 
  onAdd: (car: CarData) => Promise<void>,
  onEdit: (car: CarData) => Promise<void>,
  onDelete: (id: string) => Promise<void>,
  onClose: () => void 
}> = ({ cars, onAdd, onEdit, onDelete, onClose }) => {
  const [editingCar, setEditingCar] = useState<CarData | null>(null);
  const [carToDelete, setCarToDelete] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Cropping State
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [isEditModeForCrop, setIsEditModeForCrop] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const [newCar, setNewCar] = useState<Partial<CarData>>({
    name: '',
    type: '',
    image: '',
    features: [],
    description: ''
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageToCrop(reader.result as string);
        setIsEditModeForCrop(isEdit);
        setCrop(undefined); // Reset crop
      };
      reader.readAsDataURL(file);
    }
  };

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    const initialCrop = centerCrop(
      {
        unit: '%',
        width: 90,
        height: 90,
      },
      width,
      height
    );
    setCrop(initialCrop);
  };

  const getCroppedImg = async (image: HTMLImageElement, crop: PixelCrop): Promise<string> => {
    const canvas = document.createElement('canvas');
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    canvas.width = crop.width;
    canvas.height = crop.height;
    const ctx = canvas.getContext('2d');

    if (!ctx) return '';

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width,
      crop.height
    );

    return canvas.toDataURL('image/jpeg');
  };

  const handleCropSave = async () => {
    if (imgRef.current && completedCrop) {
      const croppedImage = await getCroppedImg(imgRef.current, completedCrop);
      if (isEditModeForCrop && editingCar) {
        setEditingCar({ ...editingCar, image: croppedImage });
      } else {
        setNewCar({ ...newCar, image: croppedImage });
      }
      setImageToCrop(null);
    }
  };

  const handleAddCar = async () => {
    if (newCar.name && newCar.type && newCar.image) {
      setIsSaving(true);
      try {
        const carToAdd: CarData = {
          id: Date.now().toString(),
          name: newCar.name,
          type: newCar.type,
          image: newCar.image,
          features: newCar.features || [],
          description: newCar.description || ''
        };
        await onAdd(carToAdd);
        setIsAdding(false);
        setNewCar({ name: '', type: '', image: '', features: [], description: '' });
      } catch (error) {
        alert('Failed to add car');
      } finally {
        setIsSaving(false);
      }
    } else {
      alert('Please fill in Name, Type, and Upload an Image.');
    }
  };

  const handleSaveEdit = async () => {
    if (editingCar) {
      setIsSaving(true);
      try {
        await onEdit(editingCar);
        setEditingCar(null);
      } catch (error) {
        alert('Failed to save changes');
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleDeleteCar = async (id: string) => {
    setIsSaving(true);
    try {
      await onDelete(id);
      setCarToDelete(null);
    } catch (error) {
      alert('Failed to delete car');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[150] bg-slate-950 overflow-y-auto p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-display font-bold">Admin Dashboard</h2>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsAdding(true)}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-2"
            >
              <Plus size={20} /> Add New Car
            </button>
            <button 
              onClick={onClose}
              className="px-6 py-3 rounded-xl glass text-white font-bold flex items-center gap-2"
            >
              <LogOut size={20} /> Exit Admin
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {cars.map(car => (
            <div key={car.id} className="glass-dark rounded-3xl overflow-hidden p-6">
              <img src={car.image} alt={car.name} className="w-full h-40 object-cover rounded-2xl mb-4" />
              <h3 className="text-xl font-bold mb-1">{car.name}</h3>
              <p className="text-white/40 text-sm mb-4">{car.type}</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setEditingCar(car)}
                  className="flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold flex items-center justify-center gap-2"
                >
                  <Edit size={16} /> Edit
                </button>
                <button 
                  onClick={() => setCarToDelete(car.id)}
                  className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit Modal */}
        <AnimatePresence>
          {(isAdding || editingCar) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[160] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="glass-dark w-full max-w-2xl rounded-[2rem] p-8 max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold">{isAdding ? 'Add New Car' : 'Edit Car'}</h3>
                  <button onClick={() => { setIsAdding(false); setEditingCar(null); }}><X /></button>
                </div>

                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Car Name</label>
                      <input 
                        type="text"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500"
                        value={isAdding ? newCar.name : editingCar?.name}
                        onChange={(e) => isAdding ? setNewCar({...newCar, name: e.target.value}) : setEditingCar({...editingCar!, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Car Type</label>
                      <input 
                        type="text"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500"
                        value={isAdding ? newCar.type : editingCar?.type}
                        onChange={(e) => isAdding ? setNewCar({...newCar, type: e.target.value}) : setEditingCar({...editingCar!, type: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Image Upload</label>
                      <div className="relative">
                        <input 
                          type="file"
                          accept="image/*"
                          className="hidden"
                          id="car-image-upload"
                          onChange={(e) => handleImageUpload(e, !isAdding)}
                        />
                        <label 
                          htmlFor="car-image-upload"
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 flex items-center justify-center gap-2 cursor-pointer hover:bg-white/10 transition-colors"
                        >
                          <Upload size={18} /> {(isAdding ? newCar.image : editingCar?.image) ? 'Change Image' : 'Select Image'}
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Description</label>
                    <textarea 
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500"
                      value={isAdding ? newCar.description : editingCar?.description}
                      onChange={(e) => isAdding ? setNewCar({...newCar, description: e.target.value}) : setEditingCar({...editingCar!, description: e.target.value})}
                    />
                  </div>

                  <div className="flex gap-4">
                    <button 
                      disabled={isSaving}
                      onClick={isAdding ? handleAddCar : handleSaveEdit}
                      className="flex-1 py-4 rounded-xl bg-blue-600 text-white font-bold shadow-xl disabled:opacity-50"
                    >
                      {isSaving ? 'Saving...' : (isAdding ? 'Add Car' : 'Save Changes')}
                    </button>
                    {!isAdding && (
                      <button 
                        disabled={isSaving}
                        onClick={() => {
                          if (editingCar) {
                            setCarToDelete(editingCar.id);
                          }
                        }}
                        className="px-6 py-4 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {carToDelete && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="glass-dark w-full max-w-sm rounded-[2rem] p-8 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center mx-auto mb-6">
                  <Trash2 className="text-red-500" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Confirm Delete</h3>
                <p className="text-white/40 mb-8">Are you sure you want to remove this car? This action cannot be undone.</p>
                <div className="flex gap-4">
                  <button 
                    disabled={isSaving}
                    onClick={() => setCarToDelete(null)}
                    className="flex-1 py-3 rounded-xl glass text-white font-bold disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button 
                    disabled={isSaving}
                    onClick={() => {
                      handleDeleteCar(carToDelete);
                      if (editingCar?.id === carToDelete) {
                        setEditingCar(null);
                      }
                    }}
                    className="flex-1 py-3 rounded-xl bg-red-600 text-white font-bold shadow-xl shadow-red-500/20 disabled:opacity-50"
                  >
                    {isSaving ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Image Cropper Modal */}
        <AnimatePresence>
          {imageToCrop && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[210] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="glass-dark w-full max-w-4xl rounded-[2rem] p-8 flex flex-col max-h-[90vh]"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold">Adjust Image</h3>
                  <button onClick={() => setImageToCrop(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>
                
                <div className="relative flex-1 bg-black/40 rounded-2xl overflow-hidden mb-6 flex items-center justify-center min-h-[300px] min-h-0">
                  <ReactCrop
                    crop={crop}
                    onChange={(c) => setCrop(c)}
                    onComplete={(c) => setCompletedCrop(c)}
                    aspect={undefined} // Allow free adjustment of height and width
                    className="max-w-full max-h-full"
                  >
                    <img
                      ref={imgRef}
                      src={imageToCrop}
                      alt="Crop me"
                      onLoad={onImageLoad}
                      className="max-w-full max-h-[50vh] w-auto h-auto object-contain block"
                    />
                  </ReactCrop>
                </div>

                <div className="space-y-6">
                  <p className="text-white/40 text-sm text-center">Drag the corners to adjust both height and width of the image.</p>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setImageToCrop(null)}
                      className="flex-1 py-4 rounded-xl glass text-white font-bold"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleCropSave}
                      className="flex-1 py-4 rounded-xl bg-blue-600 text-white font-bold shadow-xl shadow-blue-500/20"
                    >
                      Apply Adjustment
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="pt-24 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-10 -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Car className="text-white" size={24} />
              </div>
              <span>Mokshithatravels</span>
            </div>
            <p className="text-white/50 leading-relaxed mb-8">
              Redefining luxury car rentals with a focus on customer experience and premium vehicle selection.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-white/40">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#cars" className="hover:text-white transition-colors">Fleet</a></li>
              <li><a href="#booking" className="hover:text-white transition-colors">Booking</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-white/40">Fleet</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Electric Cars</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Luxury Sedans</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sport SUVs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Supercars</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-white/40">Contact Us</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-center gap-3"><Phone size={18} className="text-purple-400" /> +91 9963237280</li>
              <li className="flex items-center gap-3"><User size={18} className="text-orange-400" /> mokshithatravels</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/30">
          <p>© 2024 Mokshithatravels. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const LoadingScreen = () => {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-slate-950 flex flex-col items-center justify-center"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 360],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/40"
      >
        <Car className="text-white" size={32} />
      </motion.div>
      <h2 className="text-2xl font-display font-bold tracking-widest uppercase">Mokshithatravels</h2>
      <div className="mt-8 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="w-full h-full bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500"
        />
      </div>
    </motion.div>
  );
};

const LoginModal: React.FC<{ onLogin: () => void, onClose: () => void }> = ({ onLogin, onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Unique credentials
    if (username === 'admin' && password === 'mokshitha@travels') {
      onLogin();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-dark w-full max-w-md rounded-[2rem] p-8 relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-white/50 hover:text-white">
          <X size={24} />
        </button>
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-xl">
            <Shield className="text-white" size={32} />
          </div>
          <h2 className="text-2xl font-display font-bold">Admin Login</h2>
          <p className="text-white/40 text-sm">Enter credentials to access dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Username</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input 
                required
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-colors"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Password</label>
            <div className="relative">
              <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input 
                required
                type="password" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-colors"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-xl shadow-blue-500/20"
          >
            Login
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedCar, setSelectedCar] = useState<CarData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [cars, setCars] = useState<CarData[]>([]);

  const fetchCars = async () => {
    try {
      const response = await fetch('/api/cars');
      const data = await response.json();
      setCars(data);
    } catch (error) {
      console.error('Failed to fetch cars:', error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    fetchCars();
    return () => clearTimeout(timer);
  }, []);

  const handleAddCar = async (car: CarData) => {
    await fetch('/api/cars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(car)
    });
    await fetchCars();
  };

  const handleEditCar = async (car: CarData) => {
    await fetch('/api/cars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(car)
    });
    await fetchCars();
  };

  const handleDeleteCar = async (id: string) => {
    await fetch(`/api/cars/${id}`, {
      method: 'DELETE'
    });
    await fetchCars();
  };

  const handleBook = (car: CarData) => {
    setSelectedCar(car);
    const bookingSection = document.getElementById('booking');
    bookingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConfirmBooking = () => {
    setIsModalOpen(false);
    const bookingSection = document.getElementById('booking');
    bookingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans selection:bg-blue-500/30">
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>

      <Navbar onAdminClick={() => setIsLoginModalOpen(true)} />
      
      <main>
        <Hero />

        {/* Fleet Section */}
        <section id="cars" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-2 block"
                >
                  Our Fleet
                </motion.span>
                <h2 className="text-4xl md:text-5xl font-display font-bold">Choose Your Ride</h2>
              </div>
              <p className="text-white/50 max-w-md">
                From luxury sedans to high-performance supercars, discover the perfect vehicle for your next journey.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cars.map((car) => (
                <CarCard key={car.id} car={car} onBook={handleBook} />
              ))}
            </div>
          </div>
        </section>

        <BookingForm cars={cars} selectedCarName={selectedCar?.name} />
      </main>

      <Footer />

      <AnimatePresence>
        {isLoginModalOpen && (
          <LoginModal 
            onLogin={() => { setIsLoginModalOpen(false); setIsAdminMode(true); }} 
            onClose={() => setIsLoginModalOpen(false)} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAdminMode && (
          <AdminPanel 
            cars={cars} 
            onAdd={handleAddCar}
            onEdit={handleEditCar}
            onDelete={handleDeleteCar}
            onClose={() => setIsAdminMode(false)} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isModalOpen && (
          <Modal 
            car={selectedCar} 
            onClose={() => setIsModalOpen(false)} 
            onConfirm={handleConfirmBooking}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
