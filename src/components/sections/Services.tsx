import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Plane, Hotel, Car, Map, Users, GraduationCap, Church, FileBadge, Calendar } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    { title: 'Flights', icon: Plane, image: 'https://images.unsplash.com/photo-1544016768-982d1554f0b9?auto=format&fit=crop&q=80&w=800', desc: 'Global flight network with the best rates and real-time availability.' },
    { title: 'Hotels', icon: Hotel, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800', desc: 'Luxury and budget accommodations worldwide, curated for your comfort.' },
    { title: 'Transportation', icon: Car, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800', desc: 'Comprehensive transport solutions: Cars, Vans, Ferries, Buses, and Trains.' },
    { title: 'Tour Packages', icon: Map, image: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&q=80&w=800', desc: 'Unforgettable experiences, cruises, and top-rated local attractions.' },
    { title: 'LGU Seminar & Training', icon: Users, image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800', desc: 'Specialized seminar and training coordination for local government units.' },
    { title: 'Educational FieldTrip', icon: GraduationCap, image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800', desc: 'Safe and enriching educational journeys for students of all levels.' },
    { title: 'Pilgrimage Tours', icon: Church, image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800', desc: 'Spiritually fulfilling pilgrimage tours to sacred sites around the world.' },
    { title: 'VISA & Documentation', icon: FileBadge, image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800', desc: 'Expert assistance with VISA processing and all travel-related documentations.' },
    { title: 'Event Organizer', icon: Calendar, image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', desc: 'Professional event planning and coordination for corporate and private functions.' },
  ];

  return (
    <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex flex-col md:flex-row items-center gap-16 mb-20">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-sm font-bold mb-6">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
            Our Premium Services
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
            Comprehensive Travel Solutions for Every Journey
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            From individual adventures to corporate logistics, we provide end-to-end travel management with a focus on value and excellence.
          </p>
          <button 
            onClick={() => {
              const element = document.getElementById('services-grid');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary px-8 py-4 text-lg flex items-center gap-2"
          >
            Explore All Services <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 relative">
          <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1000" 
              alt="Travel" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 glass-card p-8 rounded-3xl max-w-[240px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                  </div>
                ))}
              </div>
              <span className="text-xs font-bold text-slate-400">+12k Users</span>
            </div>
            <p className="text-sm font-bold text-slate-900">Joined this month for better deals!</p>
          </div>
        </div>
      </div>

      <div id="services-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300"
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                <service.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="p-8 group-hover:bg-slate-50 transition-colors duration-300">
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
