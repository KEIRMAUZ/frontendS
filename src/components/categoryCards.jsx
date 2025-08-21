import React from 'react';
import '../css/categoryCards.css'
const CategoryCards = () => {
  const categories = [
    { 
      name: 'Vestidos', 
      description: 'Elegantes y modernos para toda ocasión',
      img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      icon: 'fas fa-tshirt'
    },
    { 
      name: 'Pantalones', 
      description: 'Estilos variados para tu día a día',
      img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      icon: 'fas fa-vest'
    },
    { 
      name: 'Camisas', 
      description: 'Formales e informales para lucir impecable',
      img: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      icon: 'fas fa-shirt'
    },
    { 
      name: 'Accesorios', 
      description: 'Complementos que marcan la diferencia',
      img: 'https://images.unsplash.com/photo-1611010344444-5f9e4d86a6e1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
      icon: 'fas fa-gem'
    },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Explora Nuestras Categorías</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre las últimas tendencias en moda y encuentra tu estilo perfecto en cada categoría.
          </p>
          <div className="floating-icon inline-block mt-6 text-primary-600">
            <i className="fas fa-chevron-down text-2xl"></i>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="category-card relative overflow-hidden rounded-2xl cursor-pointer h-96">
              <img 
                src={category.img} 
                alt={category.name} 
                className="category-image w-full h-full object-cover" 
              />
              <div className="category-overlay absolute inset-0 flex flex-col items-center justify-end p-8">
                <div className="bg-white/20 p-3 rounded-full mb-4">
                  <i className={`${category.icon} text-white text-xl`}></i>
                </div>
                <h3 className="text-white text-2xl font-bold mb-2">{category.name}</h3>
                <p className="text-purple-100 text-center mb-4">{category.description}</p>
                <button className="explore-btn bg-white text-primary-700 px-6 py-3 rounded-full font-semibold flex items-center">
                  Explorar <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      
    </section>
  );
};

export default CategoryCards;