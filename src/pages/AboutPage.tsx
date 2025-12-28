import React from 'react';
import { Target, Eye } from 'lucide-react';

const AboutPage: React.FC = () => {
  const missions = [
    {
      title: 'Mission 1',
      description: '"To deliver high-quality, reliable, and innovative commercial kitchen solutions that empower food service businesses to operate efficiently, safely, and sustainably. We are committed to excellence in design, manufacturing, and service, ensuring customer satisfaction and long-term value in every kitchen we build."'
    },
    {
      title: 'Mission 2',
      description: '"To be a trusted partner for commercial kitchens by providing superior-quality equipment that enhances productivity, ensures food safety, and supports the evolving needs of the food service industry. Through innovation, customization, and exceptional service, we aim to build lasting relationships with our clients."'
    }
  ];

  const visions = [
    {
      title: 'Vision 01',
      description: '"To be a leading provider of world-class commercial kitchen solutions, setting benchmarks in quality, innovation, and customer satisfaction, while contributing to the growth of the global food service industry."'
    },
    {
      title: 'Vision 02',
      description: '"To transform commercial kitchens into smart, efficient, and sustainable spaces by consistently delivering cutting-edge equipment and reliable service, becoming the preferred choice for food service professionals across the globe."'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 gradient-blue text-white">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Leading provider of commercial kitchen equipment solutions
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <div className="relative slide-in-left">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl"></div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img 
                  src="/comercial-kitchen-3.jpg" 
                  alt="BPL Equipment" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Decorative Dots */}
              <div className="absolute top-10 right-10 grid grid-cols-3 gap-2 opacity-40">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-primary rounded-full"></div>
                ))}
              </div>
            </div>

            {/* Right - Content */}
            <div className="space-y-6 slide-in-right">
              <h2 className="text-5xl font-bold text-gray-900">
                ABOUT <span className="text-primary">COMPANY</span>
              </h2>
              <div className="h-1 w-24 bg-primary rounded"></div>
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>BPL Equipments</strong> is a brand in the commercial kitchen equipment industry, catering to the needs of hotels, restaurants, cafes, catering services, bakeries, and industrial kitchens.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                BPL specializes in designing, manufacturing, and supplying a wide range of durable, energy-efficient, and user-friendly kitchen appliances for professional use.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                  <div className="text-4xl font-bold text-primary mb-2">10+</div>
                  <p className="text-gray-600 font-medium">Years Experience</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                  <div className="text-4xl font-bold text-primary mb-2">500+</div>
                  <p className="text-gray-600 font-medium">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      <section className="py-20 gradient-warm">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">Our <span className="text-primary">Expertise</span></h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto mb-6"></div>
            <p className="section-subtitle">
              Decades of experience in commercial kitchen equipment manufacturing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🏭</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Manufacturing Facility</h3>
              <p className="text-gray-700 leading-relaxed">
                Our modern manufacturing unit in Peenya Industrial Area is equipped with advanced machinery and skilled workforce. We maintain strict quality control at every stage of production to ensure consistent excellence.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🔬</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quality Assurance</h3>
              <p className="text-gray-700 leading-relaxed">
                Every product undergoes rigorous testing for durability, safety, and performance. We use premium-grade stainless steel and components that meet international standards for food service equipment.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom Fabrication</h3>
              <p className="text-gray-700 leading-relaxed">
                We specialize in custom-designed equipment tailored to your specific requirements. Our design team works closely with clients to create solutions that maximize efficiency and functionality.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Industry-Specific Solutions</h3>
                <p className="text-white/90 leading-relaxed mb-6">
                  We understand that different food service establishments have unique requirements. Whether you run a fine-dining restaurant, a quick-service cafe, a large hotel kitchen, or an industrial bakery, we have the expertise to deliver equipment that meets your specific operational needs.
                </p>
                <ul className="space-y-3">
                  {[
                    'Hotels & Resorts',
                    'Restaurants & Cafes',
                    'Catering Services',
                    'Bakeries & Confectioneries',
                    'Industrial Kitchens',
                    'Cloud Kitchens'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">1000+</div>
                  <div className="text-sm text-white/80">Equipment Installed</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-sm text-white/80">Customer Satisfaction</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <div className="text-sm text-white/80">Product Variants</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">15+</div>
                  <div className="text-sm text-white/80">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-bold text-gray-900 mb-4">MISSION</h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {missions.map((mission, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-primary to-primary-dark p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="text-white" size={32} />
                    <h3 className="text-2xl font-bold text-white">{mission.title}</h3>
                  </div>
                  <p className="text-white/90 leading-relaxed text-justify">
                    {mission.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 gradient-warm">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-bold text-gray-900 mb-4">VISION</h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {visions.map((vision, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-primary/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Eye className="text-primary" size={32} />
                    <h3 className="text-2xl font-bold text-primary">{vision.title}</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-justify">
                    {vision.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Our <span className="text-primary">Values</span></h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: '💎', title: 'Quality', desc: 'Excellence in every product' },
              { icon: '🤝', title: 'Trust', desc: 'Building lasting relationships' },
              { icon: '💡', title: 'Innovation', desc: 'Cutting-edge solutions' },
              { icon: '🌱', title: 'Sustainability', desc: 'Eco-friendly practices' }
            ].map((value, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
