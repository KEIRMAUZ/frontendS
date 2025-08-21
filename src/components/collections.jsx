import React from 'react';
import '../css/colleccion.css'
const Collections = () => {
  const collections = [
    {
      title: 'Colección de Verano',
      description: 'Prendas frescas y ligeras para el sol.',
      image: 'https://images.unsplash.com/photo-1506629905877-52a5ca6d63b1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      gradient: 'from-amber-400 to-orange-500',
      icon: '☀️',
      items: '24 productos'
    },
    {
      title: 'Colección de Invierno',
      description: 'Abrigos y tejidos para mantenerte cálido.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      gradient: 'from-blue-400 to-indigo-700',
      icon: '❄️',
      items: '32 productos'
    },
    {
      title: 'Colección Formal',
      description: 'Elegancia para tus eventos más importantes.',
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      gradient: 'from-gray-600 to-gray-900',
      icon: '🎩',
      items: '18 productos'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Nuestras Colecciones</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre nuestras exclusivas colecciones diseñadas para cada temporada y ocasión.
          </p>
          <div className="floating-icon inline-block mt-6 text-primary-600">
            <i className="fas fa-chevron-down text-2xl"></i>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div key={index} className="collection-card relative overflow-hidden rounded-2xl cursor-pointer h-96">
              <img 
                src={collection.image} 
                alt={collection.title} 
                className="collection-image w-full h-full object-cover" 
              />
              <div className={`absolute inset-0 bg-gradient-to-b ${collection.gradient} bg-opacity-80 flex flex-col justify-between p-6 text-white`}>
                <div>
                  <div className="text-3xl mb-2">{collection.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>
                  <p className="text-white text-opacity-90 mb-4">{collection.description}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{collection.items}</span>
                  <button className="bg-white text-gray-900 px-4 py-2 rounded-full font-semibold flex items-center hover:bg-gray-100 transition-colors">
                    Explorar <i className="fas fa-arrow-right ml-2 text-xs"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
            Ver todas las colecciones
          </button>
        </div>
      </div>

      
    </section>
  );
};

export default Collections;