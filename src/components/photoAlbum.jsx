import React from 'react';
import '../css/photoAlbum.css';

const PhotoAlbum = () => {
  const photos = [
    {
      src: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      alt: 'Modelo con vestido de verano',
      category: 'Vestidos',
      orientation: 'landscape'
    },
    {
      src: 'https://images.unsplash.com/photo-1592301933927-35b597393c0a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      alt: 'Modelo con conjunto casual',
      category: 'Conjuntos',
      orientation: 'portrait'
    },
    {
      src: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      alt: 'Accesorios de moda',
      category: 'Accesorios',
      orientation: 'square'
    },
    {
      src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      alt: 'Modelo con traje formal',
      category: 'Ropa Formal',
      orientation: 'portrait'
    },
    {
      src: 'https://images.unsplash.com/photo-1525171254930-643fc658b64e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      alt: 'Modelo en la playa',
      category: 'Ropa de playa',
      orientation: 'landscape'
    },
    {
      src: 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      alt: 'Zapatos de moda',
      category: 'Calzado',
      orientation: 'square'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Inspírate con Nuestro Estilo</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre looks increíbles y encuentra inspiración para tu próximo outfit.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo, index) => (
            <div 
              key={index} 
              className={`photo-item relative overflow-hidden rounded-xl cursor-pointer ${
                photo.orientation === 'landscape' ? 'col-span-2' : 
                photo.orientation === 'portrait' ? 'row-span-2' : ''
              }`}
            >
              <img 
                src={photo.src} 
                alt={photo.alt} 
                className="w-full h-full object-cover transform transition-transform duration-700" 
              />
              <div className="photo-overlay absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 flex items-end p-4">
                <div className="text-white">
                  <p className="text-sm font-medium">{photo.category}</p>
                  <div className="flex items-center mt-2">
                    <button className="text-xs bg-white text-gray-900 px-3 py-1 rounded-full font-medium mr-2">
                      <i className="fas fa-heart mr-1"></i> Me gusta
                    </button>
                    <button className="text-xs bg-white text-gray-900 px-3 py-1 rounded-full font-medium">
                      <i className="fas fa-share-alt mr-1"></i> Compartir
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="inline-flex items-center bg-transparent border-2 border-gray-800 text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-800 hover:text-white transition-all">
            <i className="fab fa-instagram mr-2"></i> Seguir en Instagram
          </button>
        </div>
      </div>


    </section>
  );
};

export default PhotoAlbum;