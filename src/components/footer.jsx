import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ModaStyle
              </span>
            </div>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Descubre las últimas tendencias en moda y expresa tu estilo único con nuestras colecciones exclusivas.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="social-icon w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-purple-600 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social-icon w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-purple-600 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-icon w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-purple-600 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-icon w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-purple-600 transition-colors">
                <i className="fab fa-pinterest-p"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 relative inline-block">
              Compañía
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-purple-500"></span>
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors flex items-center">
                <i className="fas fa-chevron-right text-xs mr-2 text-purple-500"></i> Nuestra historia
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors flex items-center">
                <i className="fas fa-chevron-right text-xs mr-2 text-purple-500"></i> Trabaja con nosotros
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors flex items-center">
                <i className="fas fa-chevron-right text-xs mr-2 text-purple-500"></i> Responsabilidad social
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors flex items-center">
                <i className="fas fa-chevron-right text-xs mr-2 text-purple-500"></i> Blog de moda
              </a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold text-lg mb-6 relative inline-block">
              Ayuda
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-purple-500"></span>
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors flex items-center">
                <i className="fas fa-chevron-right text-xs mr-2 text-purple-500"></i> Preguntas frecuentes
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors flex items-center">
                <i className="fas fa-chevron-right text-xs mr-2 text-purple-500"></i> Guía de tallas
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors flex items-center">
                <i className="fas fa-chevron-right text-xs mr-2 text-purple-500"></i> Devoluciones
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors flex items-center">
                <i className="fas fa-chevron-right text-xs mr-2 text-purple-500"></i> Envíos y entregas
              </a></li>
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6 relative inline-block">
              Mantente informado
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-purple-500"></span>
            </h4>
            <p className="text-gray-400 mb-4 text-sm">Suscríbete para recibir novedades y ofertas exclusivas.</p>
            
            <div className="mb-6">
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Tu email" 
                  className="bg-gray-800 text-white px-4 py-3 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-purple-500 w-full text-sm"
                />
                <button className="bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-r-lg transition-colors">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>

            <div>
              <h5 className="font-medium mb-2">Contacto</h5>
              <div className="space-y-2 text-sm text-gray-400">
                <p className="flex items-center">
                  <i className="fas fa-envelope mr-2 text-purple-400"></i> info@modastyle.com
                </p>
                <p className="flex items-center">
                  <i className="fas fa-phone-alt mr-2 text-purple-400"></i> +123 456 7890
                </p>
                <p className="flex items-center">
                  <i className="fas fa-map-marker-alt mr-2 text-purple-400"></i> Av. de la Moda 123, Ciudad
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods & Copyright */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; 2024 ModaStyle. Todos los derechos reservados.
            </p>
            
            <div className="flex items-center space-x-2">
              <span className="text-gray-500 text-sm mr-2">Métodos de pago:</span>
              <div className="flex space-x-1">
                <div className="bg-gray-800 p-1 rounded">
                  <i className="fab fa-cc-visa text-gray-300"></i>
                </div>
                <div className="bg-gray-800 p-1 rounded">
                  <i className="fab fa-cc-mastercard text-gray-300"></i>
                </div>
                <div className="bg-gray-800 p-1 rounded">
                  <i className="fab fa-cc-paypal text-gray-300"></i>
                </div>
                <div className="bg-gray-800 p-1 rounded">
                  <i className="fab fa-cc-apple-pay text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex flex-wrap justify-center md:justify-start space-x-4 text-xs text-gray-500">
            <a href="#" className="hover:text-purple-400 transition-colors">Política de privacidad</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Términos y condiciones</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Política de cookies</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .social-icon {
          transition: all 0.3s ease;
        }
        
        .social-icon:hover {
          transform: translateY(-3px);
        }
      `}</style>
    </footer>
  );
};

export default Footer;