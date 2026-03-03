import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Instagram, Facebook, MapPin } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-brand-dark border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          <div className="p-8">
            <h2 className="text-3xl font-bold mb-2">Barovero Automotores</h2>
            <p className="text-white/60 mb-8">Conectate con nosotros a través de nuestras redes oficiales.</p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-white/80 mb-6">
                <MapPin className="text-brand-red" size={20} />
                <span>San Martin esquina Belgrano, Porteña</span>
              </div>

              <a
                href="https://wa.me/54935643586"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full p-4 bg-green-600/10 border border-green-600/20 rounded-xl hover:bg-green-600/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-green-600 rounded-lg text-white">
                    <Phone size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-green-500 font-semibold uppercase tracking-wider">WhatsApp</p>
                    <p className="text-lg font-bold">+54 9 3564 3586</p>
                  </div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-bold uppercase">Contactar</span>
                </div>
              </a>

              <a
                href="https://instagram.com/barovero.automotores"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full p-4 bg-pink-600/10 border border-pink-600/20 rounded-xl hover:bg-pink-600/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gradient-to-tr from-yellow-400 via-pink-600 to-purple-600 rounded-lg text-white">
                    <Instagram size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-pink-500 font-semibold uppercase tracking-wider">Instagram</p>
                    <p className="text-lg font-bold">@barovero.automotores</p>
                  </div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-bold uppercase">Seguir</span>
                </div>
              </a>

              <a
                href="https://facebook.com/barovero.autos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full p-4 bg-blue-600/10 border border-blue-600/20 rounded-xl hover:bg-blue-600/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-blue-600 rounded-lg text-white">
                    <Facebook size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-blue-500 font-semibold uppercase tracking-wider">Facebook</p>
                    <p className="text-lg font-bold">barovero.autos</p>
                  </div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-bold uppercase">Visitar</span>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-white/5 p-4 text-center">
            <p className="text-xs text-white/40 uppercase tracking-[0.2em]">Excelencia Automotriz</p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
