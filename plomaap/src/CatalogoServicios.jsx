import React, { useState, useMemo } from 'react';

const SERVICES_DATA = [
  {
    id: 1,
    name: 'Fontaneria',
    type: 'fontaneria',
    price: 50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3TV4'
  },
  {
    id: 2,
    name: 'Electricidad',
    type: 'electricidad',
    price: 60,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAE-G'
  },
  {
    id: 3,
    name: 'Plomeria',
    type: 'plomeria',
    price: 45,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwxmh'
  },
  {
    id: 4,
    name: 'Jardineria',
    type: 'jardineria',
    price: 70,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3N1'
  },
  {
    id: 5,
    name: 'Pintura',
    type: 'pintura',
    price: 55,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9fk'
  },
  {
    id: 6,
    name: 'Carpinteria',
    type: 'carpinteria',
    price: 65,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA5O'
  }
];

function CatalogoServicios() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [maxPrice, setMaxPrice] = useState(100);

  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter((service) => {
      const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || service.type === selectedType;
      const matchesPrice = service.price <= maxPrice;
      return matchesSearch && matchesType && matchesPrice;
    });
  }, [searchQuery, selectedType, maxPrice]);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-white overflow-x-hidden" style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}>
      <div className="layout-container flex h-full grow flex-col">
        
        {/* Header Superior con Buscador */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f3f4] px-10 py-3">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 text-[#111618]">
              <div className="size-4 text-[#1193d4]">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" fill="currentColor"></path>
                </svg>
              </div>
              <h2 className="text-[#111618] text-lg font-bold leading-tight tracking-[-0.015em]">PlomApp</h2>
            </div>
            <div className="flex items-center gap-9">
              <a className="text-[#111618] text-sm font-medium leading-normal" href="#inicio">Inicio</a>
              <a className="text-[#111618] text-sm font-medium leading-normal" href="#servicios">Servicios</a>
              <a className="text-[#111618] text-sm font-medium leading-normal" href="#contacto">Contacto</a>
            </div>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            <label className="flex flex-col min-w-40 !h-10 max-w-64">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                <div className="text-[#617c89] flex border-none bg-[#f0f3f4] items-center justify-center pl-4 rounded-l-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-input flex w-full min-w-0 flex-1 border-none bg-[#f0f3f4] h-full placeholder:text-[#617c89] px-4 rounded-r-lg pl-2 text-base font-normal outline-none"
                />
              </div>
            </label>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-[#1193d4] text-white text-sm font-bold">
              Solicitar Servicio
            </button>
          </div>
        </header>

        {/* Cuerpo Inferior con Filtros y Grid */}
        <div className="gap-6 px-6 flex flex-1 justify-center py-5">
          {/* Barra Lateral de Filtros */}
          <aside className="layout-content-container flex flex-col w-64 shrink-0 bg-gray-50 p-4 rounded-xl h-fit border border-gray-100">
            <h2 className="text-[#111618] text-xl font-bold mb-4">Filtrar</h2>
            
            <div className="flex flex-col gap-1.5 mb-5">
              <label className="text-sm font-semibold text-gray-600">Tipo</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full rounded-lg text-[#111618] border border-gray-300 bg-white h-10 px-3 text-sm outline-none focus:border-[#1193d4]"
              >
                <option value="all">Todos los servicios</option>
                <option value="fontaneria">Fontanería</option>
                <option value="electricidad">Electricidad</option>
                <option value="plomeria">Plomería</option>
                <option value="jardineria">Jardinería</option>
                <option value="pintura">Pintura</option>
                <option value="carpinteria">Carpintería</option>
              </select>
            </div>

            <div className="w-full mb-2">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-gray-600">Precio máximo</label>
                <span className="text-sm font-bold text-[#1193d4]">${maxPrice}</span>
              </div>
              <div className="flex items-center gap-2 w-full">
                <span className="text-xs text-gray-400">$45</span>
                <input
                  type="range"
                  min="45"
                  max="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#1193d4] h-1.5 bg-gray-200 rounded-lg cursor-pointer"
                />
                <span className="text-xs text-gray-400">$100</span>
              </div>
            </div>
          </aside>

          {/* Listado Principal de Tarjetas */}
          <main className="layout-content-container flex flex-col max-w-[960px] flex-1">
            <div className="pb-4">
              <h1 className="text-[#111618] text-2xl font-bold leading-tight">Servicios de Mantenimiento Domiciliario</h1>
            </div>

            {filteredServices.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                No se encontraron servicios que coincidan con los filtros.
              </div>
            ) : (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
                {filteredServices.map((service) => (
                  <div key={service.id} className="flex flex-col gap-2 pb-3 bg-white border border-gray-100 rounded-xl p-2 shadow-sm hover:shadow-md transition-shadow">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg bg-gray-100"
                      style={{ backgroundImage: `url("${service.image}")` }}
                    ></div>
                    <div className="px-1">
                      <p className="text-[#111618] text-base font-semibold leading-snug">{service.name}</p>
                      <p className="text-[#617c89] text-sm mt-0.5">Precio base: <span className="font-medium text-gray-800">${service.price}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>

      </div>
    </div>
  );
}

export default CatalogoServicios;