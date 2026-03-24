import React from 'react';
import { TestimonialSlider } from '../TestimonialSlider';

export const Testimonials: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-display font-bold text-slate-900">What our client say</h2>
      </div>
      
      <div className="relative group/carousel">
        <TestimonialSlider />
      </div>
    </section>
  );
};
