import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, ShieldCheck, DollarSign, Camera, ArrowRight, Phone } from 'lucide-react';
import { Link } from "react-router-dom";
export const Consignment: React.FC = () => {
  const steps = [
    {
      title: 'Tasación Profesional',
      desc: 'Evaluamos tu vehículo con criterios de mercado actuales para asegurar el mejor precio.',
      icon: <DollarSign size={32} />
    },
    {
      title: 'Preparación y Fotos',
      desc: 'Realizamos una sesión de fotos profesional y acondicionamos la unidad para su exhibición.',
      icon: <Camera size={32} />
    },
    {
      title: 'Exhibición Premium',
      desc: 'Tu auto estará en nuestro salón principal y en las plataformas digitales más importantes.',
      icon: <Handshake size={32} />
    },
    {
      title: 'Venta Garantizada',
      desc: 'Nos encargamos de toda la documentación y gestoría para una operación segura.',
      icon: <ShieldCheck size={32} />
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
            Vendé tu auto <span className="text-brand-red">con nosotros</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 max-w-2xl mx-auto text-lg"
          >
            Dejanos tu vehículo en consignación y despreocupate. Nosotros nos encargamos de todo el proceso de venta con la máxima seguridad y profesionalismo.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {steps.map((step, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="p-8 bg-brand-dark border border-white/5 rounded-3xl group hover:border-brand-red transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 rounded-bl-full -mr-8 -mt-8 group-hover:bg-brand-red/20 transition-all" />
              <div className="text-brand-red mb-6">{step.icon}</div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-brand-dark rounded-[3rem] overflow-hidden border border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 space-y-8">
              <h2 className="text-4xl font-black uppercase tracking-tighter">Beneficios de la <span className="text-brand-red">Consignación</span></h2>
              <div className="space-y-6">
                {[
                  { t: 'Seguridad Total', d: 'Evitá mostrar tu auto a desconocidos en tu domicilio.' },
                  { t: 'Mejor Precio', d: 'Logramos valores de venta superiores a la entrega en parte de pago.' },
                  { t: 'Financiación', d: 'Ofrecemos crédito al comprador, facilitando la venta de tu unidad.' },
                  { t: 'Gestoría Integral', d: 'Realizamos todos los trámites de transferencia y verificación.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1.5 w-2 h-2 bg-brand-red rounded-full shrink-0" />
                    <div>
                      <h4 className="font-bold uppercase text-sm tracking-wider mb-1">{item.t}</h4>
                      <p className="text-white/50 text-sm">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a
                href="https://wa.me/54935643586"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-3"
              >
                Quiero consignar mi auto <ArrowRight size={20} />
              </a>
            </div>
            <div className="relative h-full min-h-[400px]">
              <img
                src="https://imgur.com/7N0tQaW.jpg"
                alt="Showroom"
                className="absolute inset-0 w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <div data-aos="fade-up" className="mt-24 text-center">
          <h2 className="text-3xl font-black uppercase tracking-tighter mb-8">¿Listo para vender?</h2>
          <p className="text-white/50 mb-10">Contactanos hoy mismo y coordinamos una tasación sin cargo.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://wa.me/54935643586" className="btn-primary flex items-center gap-3">
              <Phone size={20} /> WhatsApp
            </a>
            <Link to="/catalogo" className="btn-outline">Ver Catálogo</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
