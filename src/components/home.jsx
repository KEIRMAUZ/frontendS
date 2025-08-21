// src/components/Home.jsx
import React from 'react';
import Header from './Header';
import HeroCarousel from './HeroCarousel';
import CategoryCards from './CategoryCards';
import PhotoAlbum from './PhotoAlbum';
import Collections from './Collections';
import Footer from './Footer';

// Componente para Productos Destacados
const FeaturedProducts = () => {
  const featured = [
    { id: 1, name: 'Camisa Casual', price: '$35.00', img: 'https://via.placeholder.com/300x400?text=Camisa' },
    { id: 2, name: 'Pantalón de Lino', price: '$49.99', img: 'https://via.placeholder.com/300x400?text=Pantalon' },
    { id: 3, name: 'Vestido Florido', price: '$59.50', img: 'https://via.placeholder.com/300x400?text=Vestido' },
    { id: 4, name: 'Chaqueta de Mezclilla', price: '$75.00', img: 'https://via.placeholder.com/300x400?text=Chaqueta' },
  ];
  return (
    <section className="container mx-auto py-16">
      <h2 className="text-4xl font-bold text-center text-purple-800 mb-10">Productos Destacados</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {featured.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition duration-300">
            <img src={product.img} alt={product.name} className="w-full h-80 object-cover" />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold mb-1 text-gray-700">{product.name}</h3>
              <p className="text-purple-600 font-bold">{product.price}</p>
              <button className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition duration-300">
                Ver Producto
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Componente para Testimonios de Clientes
const Testimonials = () => {
  const testimonials = [
    { name: 'Ana M.', text: '¡Me encanta mi nuevo vestido! La calidad es increíble y el envío fue muy rápido.' },
    { name: 'Carlos R.', text: 'Excelente servicio al cliente. Encontré el outfit perfecto para mi evento.' },
    { name: 'Sofía P.', text: 'La ropa es muy cómoda y los diseños son únicos. Definitivamente volveré a comprar.' },
  ];
  return (
    <section className="bg-purple-100 py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold text-purple-800 mb-10">Lo que dicen nuestros clientes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <p className="italic text-gray-600 mb-4">"{t.text}"</p>
              <p className="font-semibold text-purple-700">- {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Componente principal Home
const Home = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      <Header />
      <div className="pt-20"> {/* Aumentado a pt-20 para dar más espacio bajo el header */}
        <HeroCarousel />
        <CategoryCards />
        <FeaturedProducts /> {/* Nueva sección de productos destacados */}
        <Collections />
        <Testimonials /> {/* Nueva sección de testimonios */}
        <PhotoAlbum />
      </div>
      <Footer />
    </div>
  );
};

export default Home;