import React from 'react';
import { Tag, Compass, HelpCircle } from 'lucide-react';

interface WhyChooseUsProps {
  t: any;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ t }) => {
  const features = [
    { title: t('feature1Title', 'Best Price Guarantee'), desc: t('feature1Desc', 'Find it cheaper elsewhere? We will match the price and give you a credit.'), icon: Tag },
    { title: t('feature2Title', 'AI-Powered Itineraries'), desc: t('feature2Desc', 'Let our smart engine plan your perfect trip based on your preferences.'), icon: Compass },
    { title: t('feature3Title', '24/7 Global Support'), desc: t('feature3Desc', 'Our team is always here to help you, no matter where you are in the world.'), icon: HelpCircle },
  ];

  return (
    <section id="why-choose-us" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">{t('whyBookTitle', 'Why Book with Bookthrift?')}</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">{t('whyBookSubtitle', 'We combine cutting-edge AI with deep industry partnerships to bring you the best travel deals.')}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {features.map((feature, i) => (
          <div key={i} className="text-center group">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
              <feature.icon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
            <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
