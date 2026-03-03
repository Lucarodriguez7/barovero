import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, Search, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { cars } from '../data/cars';
import { CarType } from '../types';

export const Catalog: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') as CarType | null;

  const [filters, setFilters] = useState({
    brand: '',
    type: initialType || '',
    minPrice: '',
    maxPrice: '',
    year: '',
    search: ''
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const brands = useMemo(() => Array.from(new Set(cars.map(c => c.brand))), []);
  const types = ['Hatchback', 'Sedan', 'Pickup', 'SUV'];
  const years = useMemo(() => Array.from(new Set(cars.map(c => c.year))).sort((a, b) => b - a), []);

  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      const matchBrand = !filters.brand || car.brand === filters.brand;
      const matchType = !filters.type || car.type === filters.type;
      const matchMinPrice = !filters.minPrice || car.price >= parseInt(filters.minPrice);
      const matchMaxPrice = !filters.maxPrice || car.price <= parseInt(filters.maxPrice);
      const matchYear = !filters.year || car.year === parseInt(filters.year);
      const matchSearch = !filters.search || 
        car.model.toLowerCase().includes(filters.search.toLowerCase()) ||
        car.brand.toLowerCase().includes(filters.search.toLowerCase());

      return matchBrand && matchType && matchMinPrice && matchMaxPrice && matchYear && matchSearch;
    });
  }, [filters]);

  const FilterContent = () => (
    <div className="space-y-8">
      <div>
        <h4 className="text-sm font-bold uppercase tracking-widest mb-4 text-brand-red">Marca</h4>
        <select 
          value={filters.brand}
          onChange={(e) => setFilters({...filters, brand: e.target.value})}
          className="w-full bg-brand-black border border-white/10 p-3 rounded-lg text-sm focus:border-brand-red outline-none transition-all"
        >
          <option value="">Todas las marcas</option>
          {brands.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>

      <div>
        <h4 className="text-sm font-bold uppercase tracking-widest mb-4 text-brand-red">Tipo</h4>
        <div className="grid grid-cols-2 gap-2">
          {types.map(t => (
            <button
              key={t}
              onClick={() => setFilters({...filters, type: filters.type === t ? '' : t})}
              className={`p-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all ${
                filters.type === t ? 'bg-brand-red border-brand-red text-white' : 'bg-brand-black border-white/10 text-white/50 hover:border-white/30'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold uppercase tracking-widest mb-4 text-brand-red">Precio (U$S)</h4>
        <div className="flex gap-2">
          <input 
            type="number" 
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
            className="w-1/2 bg-brand-black border border-white/10 p-3 rounded-lg text-sm focus:border-brand-red outline-none"
          />
          <input 
            type="number" 
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
            className="w-1/2 bg-brand-black border border-white/10 p-3 rounded-lg text-sm focus:border-brand-red outline-none"
          />
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold uppercase tracking-widest mb-4 text-brand-red">Año</h4>
        <select 
          value={filters.year}
          onChange={(e) => setFilters({...filters, year: e.target.value})}
          className="w-full bg-brand-black border border-white/10 p-3 rounded-lg text-sm focus:border-brand-red outline-none"
        >
          <option value="">Todos los años</option>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      <button 
        onClick={() => setFilters({brand: '', type: '', minPrice: '', maxPrice: '', year: '', search: ''})}
        className="w-full py-3 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-brand-red transition-colors"
      >
        Limpiar Filtros
      </button>
    </div>
  );

  return (
    <div className="pt-32 pb-24 bg-brand-black min-h-screen">
      <div className="container mx-auto px-6">
        <header className="mb-12">
          <h1 className="text-5xl font-black uppercase tracking-tighter mb-4">
            Nuestro <span className="text-brand-red">Catálogo</span>
          </h1>
          <p className="text-white/50 max-w-2xl">
            Explorá nuestra selección exclusiva de vehículos verificados. Calidad garantizada en cada unidad.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-32 glass-morphism p-8 rounded-2xl">
              <div className="flex items-center gap-2 mb-8">
                <Filter size={20} className="text-brand-red" />
                <h3 className="text-lg font-bold uppercase tracking-widest">Filtros</h3>
              </div>
              <FilterContent />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-grow">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
                <input 
                  type="text" 
                  placeholder="Buscar por marca o modelo..."
                  value={filters.search}
                  onChange={(e) => setFilters({...filters, search: e.target.value})}
                  className="w-full bg-brand-dark border border-white/5 p-4 pl-12 rounded-xl focus:border-brand-red outline-none transition-all"
                />
              </div>
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden flex items-center justify-center gap-2 bg-brand-dark border border-white/5 p-4 rounded-xl font-bold uppercase tracking-widest text-sm"
              >
                <SlidersHorizontal size={20} />
                Filtrar
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredCars.map((car, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  key={car.id}
                  className="group bg-brand-dark rounded-2xl overflow-hidden border border-white/5 hover:border-brand-red transition-all"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={car.image} 
                      alt={car.model} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {car.year}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">{car.brand}</p>
                        <h3 className="text-xl font-bold uppercase">{car.model}</h3>
                      </div>
                      <span className="text-brand-red font-black text-lg">U$S {car.price.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex gap-4 mb-6 text-white/40 text-xs font-medium">
                      <span>{car.km.toLocaleString()} KM</span>
                      <span>•</span>
                      <span>{car.transmission}</span>
                      <span>•</span>
                      <span>{car.fuel}</span>
                    </div>

                    <Link 
                      to={`/catalogo/${car.id}`}
                      className="w-full flex items-center justify-center gap-2 bg-white/5 py-3 rounded-lg font-bold uppercase tracking-widest text-xs group-hover:bg-brand-red transition-all"
                    >
                      Ver Detalle <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredCars.length === 0 && (
              <div className="text-center py-24">
                <p className="text-white/30 text-xl font-light italic">No se encontraron vehículos con los filtros seleccionados.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-full max-w-xs bg-brand-dark z-[70] p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-bold uppercase tracking-widest">Filtros</h3>
                <button onClick={() => setIsSidebarOpen(false)} className="text-white/50 hover:text-white">
                  <X size={24} />
                </button>
              </div>
              <FilterContent />
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="w-full mt-8 btn-primary"
              >
                Aplicar Filtros
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
