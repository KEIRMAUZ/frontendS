import React, { useState, useEffect } from 'react';
import '../css/header.css'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Efecto para detectar scroll y cambiar el estilo del header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white shadow-lg py-2' 
        : 'bg-purple-50 shadow-md py-4'
    }`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo y título de la tienda */}
        <div className="flex items-center">
          <a href="#" className="text-2xl font-extrabold text-purple-900 tracking-wide flex items-center">
            <span className="mr-2">👗</span>
            Glamour Grove
          </a>
        </div>
        
        {/* Navegación principal */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8 text-base font-semibold">
            {['Inicio', 'Colecciones', 'Novedades', 'Contacto'].map((item) => (
              <li key={item}>
                <a 
                  href="#" 
                  className={`transition-colors duration-300 hover:text-purple-600 ${
                    isScrolled ? 'text-gray-800' : 'text-gray-700'
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Íconos de acción (carrito y búsqueda) */}
        <div className="flex items-center space-x-6">
          <button 
            className={`transition-colors duration-300 hover:text-purple-600 ${
              isScrolled ? 'text-gray-800' : 'text-gray-700'
            }`}
            aria-label="Buscar"
          >
            <i className="fas fa-search text-lg"></i>
          </button>
          
          <button 
            className={`transition-colors duration-300 hover:text-purple-600 relative ${
              isScrolled ? 'text-gray-800' : 'text-gray-700'
            }`}
            aria-label="Carrito de compras"
          >
            <i className="fas fa-shopping-cart text-lg"></i>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </button>
          
          {/* Botón de menú móvil */}
          <button 
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Abrir menú"
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute top-full left-0 right-0">
          <ul className="px-4 py-4 space-y-4">
            {['Inicio', 'Colecciones', 'Novedades', 'Contacto'].map((item) => (
              <li key={item}>
                <a 
                  href="#" 
                  className="block text-gray-800 font-semibold py-2 border-b border-gray-100 hover:text-purple-600 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;