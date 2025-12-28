import React from 'react';
import { Download, ExternalLink } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const products = [
    { img: '/burner-3.jpeg', name: 'Gas Burner - Single', category: 'Burners' },
    { img: '/burner-2.jpeg', name: 'Gas Burner - Double', category: 'Burners' },
    { img: '/burner-1.jpeg', name: 'Gas Burner - Four', category: 'Burners' },
    { img: '/burner-4.jpeg', name: 'Industrial Gas Burner', category: 'Burners' },
    { img: '/rack-1.jpeg', name: 'Storage Rack - Compact', category: 'Storage' },
    { img: '/rack-2.jpeg', name: 'Storage Rack - Medium', category: 'Storage' },
    { img: '/rack-3.jpeg', name: 'Storage Rack - Large', category: 'Storage' },
    { img: '/rack-4.jpeg', name: 'Multi-Tier Rack', category: 'Storage' },
    { img: '/tea-coffee-counter.jpeg', name: 'Tea & Coffee Counter', category: 'Counters' },
    { img: '/chat-and-pavbaji-counter.jpeg', name: 'Chat & Pav Bhaji Counter', category: 'Counters' },
    { img: '/icecream-counter.jpeg', name: 'Ice Cream Counter', category: 'Counters' },
    { img: '/holder-1.jpeg', name: 'Utensil Holder', category: 'Accessories' },
    { img: '/dustbin-1.jpeg', name: 'Commercial Dustbin', category: 'Accessories' },
  ];

  const categories = ['All', 'Burners', 'Storage', 'Counters', 'Accessories'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 gradient-blue text-white">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Products</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Explore our wide range of commercial kitchen equipment
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white/95 backdrop-blur-sm sticky top-20 z-40 shadow-md">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-primary text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 fade-in"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <h3 className="font-semibold text-gray-900 mt-2">{product.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalogue Section */}
      <section className="py-20 gradient-warm">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Product <span className="text-primary">Catalogue</span></h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto mb-6"></div>
            <p className="section-subtitle">
              Download or view our complete product catalogue
            </p>
          </div>

          {/* Catalogue Actions */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a 
              href="/CATLOGUE.pdf" 
              download
              className="btn-primary inline-flex items-center gap-2"
            >
              <Download size={20} />
              Download Catalogue
            </a>
            <a 
              href="/CATLOGUE.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <ExternalLink size={20} />
              Open in New Tab
            </a>
          </div>

          {/* PDF Viewer */}
          <div className="rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
            <iframe 
              src="/CATLOGUE.pdf" 
              width="100%" 
              height="800" 
              style={{ border: 0 }}
              title="BPL Equipments Product Catalogue"
              className="w-full"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-12 text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Interested in Our Products?</h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Contact us today to discuss your requirements and get a customized quote for your commercial kitchen.
            </p>
            <a 
              href="/contact" 
              className="inline-block bg-white text-primary hover:bg-gray-100 font-semibold py-4 px-10 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
