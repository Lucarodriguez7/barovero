import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, TrendingUp, ShieldCheck, Clock, ArrowRight, Phone } from 'lucide-react';

export const Financing: React.FC = () => {
  const benefits = [
    {
      title: 'Tasa Fija y en Pesos',
      desc: 'Mantené tu cuota estable durante todo el plan sin sorpresas.',
      icon: <TrendingUp size={32} />
    },
    {
      title: 'Aprobación Inmediata',
      desc: 'Gestión ágil para que retires tu vehículo en el menor tiempo posible.',
      icon: <Clock size={32} />
    },
    {
      title: 'Mínimos Requisitos',
      desc: 'Solo con tu DNI y un servicio podés acceder a tu próximo auto.',
      icon: <ShieldCheck size={32} />
    },
    {
      title: 'Planes a Medida',
      desc: 'Financiamos hasta el 50% del valor de la unidad en cuotas fijas.',
      icon: <CreditCard size={32} />
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <header className="mb-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6"
          >
            Financiación <span className="text-brand-red">Exclusiva</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 max-w-2xl mx-auto text-lg"
          >
            Hacemos realidad tu sueño. Contamos con las mejores herramientas financieras para que llegues a tu próximo vehículo de la manera más simple.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {benefits.map((benefit, idx) => (
            <div 
              key={idx}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="p-10 glass-morphism rounded-3xl border border-white/5 flex gap-8 items-start group hover:border-brand-red transition-all"
            >
              <div className="p-4 bg-brand-red/10 text-brand-red rounded-2xl group-hover:bg-brand-red group-hover:text-white transition-all">
                {benefit.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">{benefit.title}</h3>
                <p className="text-white/50 leading-relaxed">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div data-aos="fade-right" className="space-y-8">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Requisitos <span className="text-brand-red">Básicos</span></h2>
            <ul className="space-y-6">
              {[
                'Documento Nacional de Identidad (DNI).',
                'Servicio a tu nombre para validar domicilio.',
                'Demostración de ingresos (opcional según el plan).',
                'Calificación crediticia apta.'
              ].map((req, i) => (
                <li key={i} className="flex items-center gap-4 text-lg text-white/80">
                  <div className="w-2 h-2 bg-brand-red rounded-full" />
                  {req}
                </li>
              ))}
            </ul>
            <button className="btn-primary flex items-center gap-3">
              Solicitar Asesoramiento <ArrowRight size={20} />
            </button>
          </div>
          <div data-aos="fade-left" className="relative">
            <div className="rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000" 
                alt="Financing" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 p-8 bg-brand-red rounded-2xl shadow-2xl">
              <p className="text-4xl font-black">50%</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-80">Financiado</p>
            </div>
          </div>
        </div>

        <div data-aos="zoom-in" className="mt-32 p-16 bg-brand-dark rounded-[3rem] text-center border border-white/5">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8">
            ¿Tenés dudas sobre <span className="text-brand-red">tu crédito?</span>
          </h2>
          <p className="text-white/50 text-xl mb-12 max-w-2xl mx-auto">
            Nuestros asesores están listos para realizar una pre-aprobación online en minutos.
          </p>
          <a 
            href="https://wa.me/54935643586" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-3"
          >
            <Phone size={20} />
            Hablar con un asesor
          </a>
        </div>
      </div>
    </div>
  );
};
