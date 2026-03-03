import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, CheckCircle, CreditCard, Users, Car as CarIcon, ArrowRight, Instagram } from 'lucide-react';
import { cars } from '../data/cars';
import { StatsSection } from '../components/sections/StatsSection';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const featuredCars = cars.filter(car => car.featured);

  const brands = [
    { name: 'Ford', logo: 'https://www.carlogos.org/car-logos/ford-logo.png' },
    { name: 'Volkswagen', logo: 'https://www.carlogos.org/car-logos/volkswagen-logo.png' },
    { name: 'Toyota', logo: 'https://www.carlogos.org/car-logos/toyota-logo.png' },
    { name: 'Chevrolet', logo: 'https://www.carlogos.org/car-logos/chevrolet-logo.png' },
    { name: 'Jeep', logo: 'https://www.carlogos.org/car-logos/jeep-logo.png' },
    { name: 'Peugeot', logo: 'https://www.carlogos.org/car-logos/peugeot-logo.png' },
    { name: 'BMW', logo: 'https://www.carlogos.org/car-logos/bmw-logo.png' },
    { name: 'Audi', logo: 'https://www.carlogos.org/car-logos/audi-logo.png' },
  ];

  const categories = [
    { name: 'Hatchback', icon: <CarIcon size={40} />, type: 'Hatchback' },
    { name: 'Sedan', icon: <CarIcon size={40} />, type: 'Sedan' },
    { name: 'Pickup', icon: <CarIcon size={40} />, type: 'Pickup' },
    { name: 'SUV', icon: <CarIcon size={40} />, type: 'SUV' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-brand-black" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter"
          >
            BAROVERO <span className="text-brand-red">AUTOMOTORES</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto font-light"
          >
            Potencia, confianza y calidad en cada vehículo. Tu próximo destino comienza aquí.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/catalogo" className="btn-primary inline-block">
              Ver Catálogo
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Brand Carousel */}
      <section className="py-12 bg-brand-dark border-y border-white/5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-infinite-scroll">
          {[...brands, ...brands].map((brand, idx) => (
            <div key={idx} className="flex items-center justify-center mx-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <img src={brand.logo} alt={brand.name} className="h-12 object-contain" />
            </div>
          ))}
        </div>
      </section>

      {/* Virtues Section */}
      <section className="py-24 bg-brand-black">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div data-aos="fade-up" className="p-8 glass-morphism rounded-2xl group hover:border-brand-red transition-all">
              <Shield className="text-brand-red mb-6 group-hover:scale-110 transition-transform" size={48} />
              <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">Compra Segura</h3>
              <p className="text-white/50 text-sm leading-relaxed">Garantizamos la transparencia total en cada una de nuestras operaciones comerciales.</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="100" className="p-8 glass-morphism rounded-2xl group hover:border-brand-red transition-all">
              <CheckCircle className="text-brand-red mb-6 group-hover:scale-110 transition-transform" size={48} />
              <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">Unidades Verificadas</h3>
              <p className="text-white/50 text-sm leading-relaxed">Cada vehículo pasa por un riguroso proceso de inspección técnica y estética.</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="200" className="p-8 glass-morphism rounded-2xl group hover:border-brand-red transition-all">
              <CreditCard className="text-brand-red mb-6 group-hover:scale-110 transition-transform" size={48} />
              <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">Financiación Flexible</h3>
              <p className="text-white/50 text-sm leading-relaxed">Planes a medida con las mejores tasas del mercado para que alcances tu objetivo.</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="300" className="p-8 glass-morphism rounded-2xl group hover:border-brand-red transition-all">
              <Users className="text-brand-red mb-6 group-hover:scale-110 transition-transform" size={48} />
              <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">Atención Personalizada</h3>
              <p className="text-white/50 text-sm leading-relaxed">Asesoramiento experto para encontrar el vehículo que mejor se adapte a tus necesidades.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-black overflow-hidden">

        {/* Glow rojo decorativo */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-700/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-red-600/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-16">
            <h2 className="text-xs md:text-sm font-bold text-red-600 uppercase tracking-[0.4em] mb-4">
              Categorías
            </h2>
            <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
              ¿Qué estás buscando?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:h-[750px]">

            {/* Card Base Style */}
            {[
              {
                title: "SEDÁN",
                desc: "Elegancia y confort en cada viaje. Descubrí el sedán ideal para vos y tu familia.",
                img: "https://imgur.com/6C8gQ02.jpg",
                delay: 100
              },
              {
                title: "MOTOS",
                desc: "Libertad sobre dos ruedas. Encuentra la moto que se adapta a tu estilo de vida.",
                img: "https://imgur.com/QLh4V7O.jpg",
                delay: 200
              }
            ].map((item, i) => (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={item.delay}
                className="relative group overflow-hidden rounded-xl h-[350px] md:h-auto cursor-pointer border border-white/10 hover:border-red-600 transition-all duration-500"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Overlay negro + degradado rojo en hover */}
                <div className="absolute inset-0 bg-black/70 group-hover:bg-gradient-to-t group-hover:from-red-900/70 group-hover:to-black/80 transition-all duration-500" />

                <div className="relative z-10 p-8 flex flex-col justify-end h-full text-white">
                  <h4 className="text-3xl font-black tracking-tight mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* PICKUP */}
            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="relative group overflow-hidden rounded-xl md:row-span-2 h-[450px] md:h-auto cursor-pointer border border-white/10 hover:border-red-600 transition-all duration-500"
            >
              <img
                src="https://imgur.com/uio65Wh.jpg"
                alt="Pick-up"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/70 group-hover:bg-gradient-to-t group-hover:from-red-900/70 group-hover:to-black/80 transition-all duration-500" />
              <div className="relative z-10 p-8 flex flex-col justify-end h-full text-white">
                <h4 className="text-3xl font-black tracking-tight mb-2">
                  PICK-UP
                </h4>
                <p className="text-sm text-gray-300">
                  Potencia y versatilidad en cada camino. Encuentra la pick-up perfecta para trabajo o aventura.
                </p>
              </div>
            </div>

            {/* HATCHBACK */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="relative group overflow-hidden rounded-xl md:col-span-2 h-[350px] md:h-auto cursor-pointer border border-white/10 hover:border-red-600 transition-all duration-500"
            >
              <img
                src="https://imgur.com/OXrKStt.jpg"
                alt="Hatchback"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/70 group-hover:bg-gradient-to-t group-hover:from-red-900/70 group-hover:to-black/80 transition-all duration-500" />
              <div className="relative z-10 p-8 flex flex-col justify-end h-full text-white">
                <h4 className="text-3xl font-black tracking-tight mb-2">
                  HATCHBACK
                </h4>
                <p className="text-sm text-gray-300">
                  Ágil, compacto y con estilo. Encontrá el hatchback perfecto para moverte con libertad.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* Featured Units */}
      <section className="py-24 bg-brand-black">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 data-aos="fade-right" className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
              Unidades <span className="text-brand-red">Destacadas</span>
            </h2>
            <Link to="/catalogo" className="hidden md:flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest hover:gap-4 transition-all">
              Ver todo <ArrowRight size={20} />
            </Link>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-8 overflow-x-auto pb-8 md:pb-0 snap-x no-scrollbar">
            {featuredCars.map((car, idx) => (
              <div
                key={car.id}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="min-w-[300px] md:min-w-0 snap-center group bg-brand-dark rounded-2xl overflow-hidden border border-white/5 hover:border-brand-red transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.model}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-brand-red px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-sm">
                    Destacado
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">{car.brand}</p>
                  <h3 className="text-xl font-bold mb-4 uppercase">{car.model}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-black text-brand-red">U$S {car.price.toLocaleString()}</span>
                    <Link
                      to={`/catalogo/${car.id}`}
                      className="p-3 bg-white/5 rounded-full hover:bg-brand-red transition-colors"
                    >
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 bg-brand-dark relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right">
              <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tighter leading-none">
                ¿Todavía no nos seguís en <span className="text-brand-red">Instagram?</span>
              </h2>
              <p className="text-white/60 text-lg mb-10 max-w-lg leading-relaxed">
                Sumate a nuestra comunidad y enterate de los nuevos ingresos antes que nadie.
                Subimos contenido exclusivo, reviews y lifestyle automotriz todos los días.
              </p>
              <a
                href="https://instagram.com/barovero.automotores"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-3"
              >
                <Instagram size={20} />
                Seguinos ahora
              </a>
            </div>
            <div data-aos="fade-left" className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://imgur.com/di33Vzc.jpg"
                  alt="Instagram Lifestyle"
                  className="w-full h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -inset-4 bg-brand-red/20 blur-3xl rounded-full z-0" />
            </div>
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Final Banner */}
      <section className="py-32 bg-brand-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=2000"
            alt="Banner Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 data-aos="zoom-in" className="text-5xl md:text-7xl font-black mb-12 uppercase tracking-tighter">
            Encontrá el vehículo que estás <span className="text-brand-red">buscando hoy.</span>
          </h2>
          <div data-aos="fade-up" data-aos-delay="200">
            <Link to="/catalogo" className="btn-outline inline-block">
              Explorar Catálogo
            </Link>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 30s linear infinite;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
};
