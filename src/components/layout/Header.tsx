import React from 'react';
import { Menu, Globe, ChevronDown, CircleDollarSign, HelpCircle, User, Search } from 'lucide-react';
import { LogoIcon } from '../LogoIcon';

import { languageLabels, currencySymbols } from '../../constants';

interface HeaderProps {
  scrolled: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  i18n: any;
  setCurrency: (curr: string) => void;
  currency: string;
  t: any;
  user: { email: string; role: 'personal' | 'business' } | null;
  setCurrentView: (view: any) => void;
  setShowLoginModal: (show: boolean) => void;
  handleSignOut: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  scrolled,
  setIsSidebarOpen,
  i18n,
  setCurrency,
  currency,
  t,
  user,
  setCurrentView,
  setShowLoginModal,
  handleSignOut,
}) => {
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-8">
          <button onClick={() => setIsSidebarOpen(true)} className="p-1.5 sm:p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-slate-700" />
          </button>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <LogoIcon className="w-8 h-8 sm:w-10 sm:h-10" />
            <span className="text-lg sm:text-2xl font-display font-bold tracking-tight text-slate-900 hidden xs:block">Bookthrift</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="relative group">
            <button className="flex items-center gap-1.5 nav-link">
              <Globe className="w-4 h-4" />
              <span className="uppercase">{i18n.language.substring(0, 2)}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            <div className="absolute top-full right-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden">
              {['en', 'es', 'fr', 'de', 'zh', 'ja', 'tl'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    i18n.changeLanguage(lang);
                    if (lang === 'en') setCurrency('USD');
                    else if (['es', 'fr', 'de'].includes(lang)) setCurrency('EUR');
                    else if (lang === 'zh') setCurrency('CNY');
                    else if (lang === 'ja') setCurrency('JPY');
                    else if (lang === 'tl') setCurrency('PHP');
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 flex items-center justify-between"
                >
                  <span>{languageLabels[lang].name}</span>
                  <span className="font-semibold text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md">{languageLabels[lang].code}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="relative group">
            <button className="flex items-center gap-1.5 nav-link">
              <CircleDollarSign className="w-4 h-4" />
              <span>{currency} {currencySymbols[currency] || ''}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            <div className="absolute top-full right-0 mt-2 w-28 bg-white rounded-xl shadow-lg border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden">
              {['USD', 'EUR', 'GBP', 'JPY', 'CNY', 'PHP'].map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 flex items-center justify-between"
                >
                  <span>{curr}</span>
                  <span className="font-semibold text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md">{currencySymbols[curr] || ''}</span>
                </button>
              ))}
            </div>
          </div>
          <button className="nav-link">
            <HelpCircle className="w-4 h-4 inline mr-1.5" />
            {t('helpCenter', 'Help Center')}
          </button>
          <div className="h-6 w-px bg-slate-200 mx-2" />
          {user ? (
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentView(user.role === 'business' ? 'dashboard-business' : 'dashboard-personal')}
                className="flex items-center gap-2 font-bold text-slate-900 hover:text-emerald-600 transition-colors"
              >
                <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-slate-600" />
                </div>
                <span>{user.email.split('@')[0]}</span>
              </button>
              <button onClick={handleSignOut} className="text-sm font-medium text-slate-500 hover:text-red-600 transition-colors">Sign Out</button>
            </div>
          ) : (
            <button onClick={() => { setCurrentView('login'); setShowLoginModal(true); }} className="btn-primary px-8">{t('signIn', 'Login')}</button>
          )}
        </div>

        <button className="md:hidden p-2 hover:bg-slate-100 rounded-lg">
          <Search className="w-6 h-6 text-slate-700" />
        </button>
      </div>
    </header>
  );
};
