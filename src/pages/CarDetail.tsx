import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Calendar, 
  Gauge, 
  Zap, 
  Settings, 
  Droplets, 
  Phone, 
  ChevronLeft, 
  ChevronRight,
  Maximize2,
  X
} from 'lucide-react';
import { cars } from '../data/cars';

export const CarDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const car = cars.find(c => c.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [paymentMode, setPaymentMode] = useState<'contado' | 'financiar'>('contado');
  const [installments, setInstallments] = useState(24);

  if (!car) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Vehículo no encontrado</h2>
        <Link to="/catalogo" className="btn-primary inline-block">Volver al catálogo</Link>
      </div>
    );
  }

  const estimatedInstallment = useMemo(() => {
    // Simple estimation: (Price * 1.2) / installments (just for UI purposes)
    return (car.price * 1.2) / installments;
  }, [car.price, installments]);

  const handleWhatsApp = () => {
    const message = `Hola Barovero Automotores! Estoy interesado en el ${car.brand} ${car.model} (${car.year}). 
Forma de pago: ${paymentMode === 'contado' ? 'Contado' : `Financiado en ${installments} cuotas`}. 
¿Podrían darme más información?`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/54935643586?text=${encodedMessage}`, '_blank');
  };

  const nextImage = () => setActiveImage((prev) => (prev + 1) % car.gallery.length);
  const prevImage = () => setActiveImage((prev) => (prev - 1 + car.gallery.length) % car.gallery.length);

  return (
    <div className="pt-32 pb-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/50 hover:text-brand-red transition-colors mb-8 uppercase text-xs font-bold tracking-widest"
        >
          <ArrowLeft size={16} /> Volver
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery Section */}
          <div className="space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden group">
              <img 
                src={car.gallery[activeImage]} 
                alt={car.model} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all" />
              
              <button 
                onClick={() => setIsGalleryOpen(true)}
                className="absolute top-4 right-4 p-3 bg-black/50 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all"
              >
                <Maximize2 size={20} />
              </button>

              {car.gallery.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            <div className="grid grid-cols-4 gap-4">
              {car.gallery.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-brand-red scale-95' : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div>
            <div className="mb-8">
              <p className="text-brand-red font-bold uppercase tracking-[0.3em] mb-2">{car.brand}</p>
              <h1 className="text-5xl font-black uppercase tracking-tighter mb-4">{car.model}</h1>
              <div className="flex items-center gap-6">
                <span className="text-4xl font-black text-white">U$S {car.price.toLocaleString()}</span>
                <span className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-sm font-bold uppercase tracking-widest text-white/50">
                  {car.year}
                </span>
              </div>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
              <div className="p-4 bg-brand-dark border border-white/5 rounded-xl">
                <Calendar className="text-brand-red mb-2" size={20} />
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Año</p>
                <p className="font-bold">{car.year}</p>
              </div>
              <div className="p-4 bg-brand-dark border border-white/5 rounded-xl">
                <Gauge className="text-brand-red mb-2" size={20} />
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Kilometraje</p>
                <p className="font-bold">{car.km.toLocaleString()} KM</p>
              </div>
              <div className="p-4 bg-brand-dark border border-white/5 rounded-xl">
                <Zap className="text-brand-red mb-2" size={20} />
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Motor</p>
                <p className="font-bold">{car.engine}</p>
              </div>
              <div className="p-4 bg-brand-dark border border-white/5 rounded-xl">
                <Settings className="text-brand-red mb-2" size={20} />
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Transmisión</p>
                <p className="font-bold">{car.transmission}</p>
              </div>
              <div className="p-4 bg-brand-dark border border-white/5 rounded-xl">
                <Droplets className="text-brand-red mb-2" size={20} />
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Combustible</p>
                <p className="font-bold">{car.fuel}</p>
              </div>
            </div>

            {/* Purchase Options */}
            <div className="p-8 glass-morphism rounded-2xl mb-12">
              <h3 className="text-xl font-bold uppercase tracking-widest mb-6">Opciones de Compra</h3>
              
              <div className="flex gap-4 mb-8">
                <button 
                  onClick={() => setPaymentMode('contado')}
                  className={`flex-grow py-3 rounded-lg font-bold uppercase tracking-widest text-xs transition-all ${
                    paymentMode === 'contado' ? 'bg-brand-red text-white' : 'bg-white/5 text-white/50'
                  }`}
                >
                  Contado
                </button>
                <button 
                  onClick={() => setPaymentMode('financiar')}
                  className={`flex-grow py-3 rounded-lg font-bold uppercase tracking-widest text-xs transition-all ${
                    paymentMode === 'financiar' ? 'bg-brand-red text-white' : 'bg-white/5 text-white/50'
                  }`}
                >
                  Financiar
                </button>
              </div>

              <AnimatePresence mode="wait">
                {paymentMode === 'financiar' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6 overflow-hidden"
                  >
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3 block">
                        Cantidad de cuotas: {installments}
                      </label>
                      <div className="flex gap-2">
                        {[12, 24, 36, 48].map(num => (
                          <button 
                            key={num}
                            onClick={() => setInstallments(num)}
                            className={`flex-grow py-2 rounded-lg text-sm font-bold transition-all ${
                              installments === num ? 'bg-white text-black' : 'bg-white/5 text-white/50'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest mb-1">Cuota estimada</p>
                      <p className="text-2xl font-black text-brand-red">U$S {estimatedInstallment.toFixed(0)}</p>
                      <p className="text-[10px] text-white/20 mt-2 italic">* Sujeto a aprobación crediticia.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                onClick={handleWhatsApp}
                className="w-full mt-8 btn-primary flex items-center justify-center gap-3"
              >
                <Phone size={20} />
                Consultar por WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* Premium Banner */}
        <div data-aos="fade-up" className="mt-24 p-12 bg-brand-dark rounded-3xl border border-white/5 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-brand-red" />
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-4">
            Compromiso <span className="text-brand-red">Barovero</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
            En Barovero Automotores garantizamos transparencia y confianza en cada operación. 
            Nuestra trayectoria nos avala como la agencia líder en la región.
          </p>
        </div>
      </div>

      {/* Fullscreen Gallery Modal */}
      <AnimatePresence>
        {isGalleryOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4 md:p-12"
          >
            <button 
              onClick={() => setIsGalleryOpen(false)}
              className="absolute top-8 right-8 text-white/50 hover:text-white z-10"
            >
              <X size={40} />
            </button>
            
            <div className="relative w-full h-full flex items-center justify-center">
              <img 
                src={car.gallery[activeImage]} 
                alt={car.model} 
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
              
              <button 
                onClick={prevImage}
                className="absolute left-0 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 rounded-full transition-all"
              >
                <ChevronLeft size={40} />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 rounded-full transition-all"
              >
                <ChevronRight size={40} />
              </button>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
              {car.gallery.map((_, idx) => (
                <div 
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeImage === idx ? 'bg-brand-red w-8' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
