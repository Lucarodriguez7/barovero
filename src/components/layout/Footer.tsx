import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Phone, MapPin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-black tracking-tighter mb-6 block">
              BAROVERO <span className="text-brand-red">AUTOMOTORES</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              Líderes en la comercialización de vehículos de alta gama y utilitarios. 
              Calidad, confianza y transparencia en cada operación.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Navegación</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-white/50 hover:text-brand-red transition-colors text-sm">Inicio</Link></li>
              <li><Link to="/catalogo" className="text-white/50 hover:text-brand-red transition-colors text-sm">Catálogo</Link></li>
              <li><Link to="/financiacion" className="text-white/50 hover:text-brand-red transition-colors text-sm">Financiación</Link></li>
              <li><Link to="/consignacion" className="text-white/50 hover:text-brand-red transition-colors text-sm">Consignación</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/50 text-sm">
                <MapPin size={18} className="text-brand-red shrink-0" />
                <span>San Martin esquina Belgrano, Porteña</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Phone size={18} className="text-brand-red shrink-0" />
                <span>+54 9 3564 3586</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Mail size={18} className="text-brand-red shrink-0" />
                <span>contacto@barovero.com.ar</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest">Horarios</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li className="flex justify-between">
                <span>Lunes a Viernes:</span>
                <span className="text-white">08:30 - 12:30 / 15:30 - 19:30</span>
              </li>
              <li className="flex justify-between">
                <span>Sábados:</span>
                <span className="text-white">09:00 - 12:30</span>
              </li>
              <li className="flex justify-between">
                <span>Domingos:</span>
                <span className="text-brand-red font-bold">Cerrado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs uppercase tracking-widest">
            © 2024 Barovero Automotores. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-xs uppercase tracking-widest">
            Diseñado con potencia y precisión.
          </p>
        </div>
      </div>
    </footer>
  );
};
