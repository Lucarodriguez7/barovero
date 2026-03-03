import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

interface StatItemProps {
  number: number;
  label: string;
  prefix?: string;
  suffix?: string;
}

const StatItem: React.FC<StatItemProps> = ({ number, label, prefix = '', suffix = '' }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <div ref={ref} className="text-center group p-6 transition-all duration-500 hover:bg-white/5 rounded-2xl">
      <div className="text-5xl md:text-7xl font-black text-brand-red mb-4 tracking-tighter flex justify-center items-center">
        <span>{prefix}</span>
        {inView ? (
          <CountUp
            start={0}
            end={number}
            duration={2.5}
            useEasing={true}
            separator="."
          />
        ) : (
          <span>0</span>
        )}
        <span>{suffix}</span>
      </div>
      <p className="text-white/60 text-sm md:text-base font-bold uppercase tracking-[0.2em] leading-tight max-w-[150px] mx-auto">
        {label}
      </p>
    </div>
  );
};

export const StatsSection: React.FC = () => {
  const stats = [
    { number: 250, label: 'Vehículos vendidos', prefix: '+' },
    { number: 180, label: 'Clientes felices', prefix: '+' },
    { number: 15, label: 'Marcas disponibles', prefix: '+' },
    { number: 12, label: 'Años acompañando a nuestros clientes', prefix: '+' },
  ];

  return (
    <section className="py-32 bg-brand-black border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div 
          data-aos="fade-up" 
          className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16"
        >
          {stats.map((stat, index) => (
            <StatItem 
              key={index}
              number={stat.number}
              label={stat.label}
              prefix={stat.prefix}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
