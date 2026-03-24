import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, ChevronDown, ChevronRight, Heart } from 'lucide-react';
import { sideMenuItems } from '../../constants';

interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  t: any;
  handleProtectedAction: (e: React.MouseEvent) => void;
  setCurrentView: (view: any) => void;
  setShowLoginModal: (show: boolean) => void;
  setActiveTab: (tab: any) => void;
  setActiveSubTab: (tab: any) => void;
  user: any;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isSidebarOpen,
  setIsSidebarOpen,
  t,
  handleProtectedAction,
  setCurrentView,
  setShowLoginModal,
  setActiveTab,
  setActiveSubTab,
  user,
}) => {
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'home-module': true,
    'book-with-us': true,
  });

  const toggleModule = (id: string) => {
    setExpandedModules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleItemClick = (item: any, parentId?: string, grandParentId?: string) => {
    if (item.protected && !user) {
      handleProtectedAction(new MouseEvent('click') as any);
      return;
    }

    if (item.id === 'my-favorites') {
      if (user) {
        setCurrentView(user.role === 'business' ? 'dashboard-business' : 'dashboard-personal');
        setIsSidebarOpen(false);
      }
      return;
    }

    // Switch to landing view if not already there
    setCurrentView('landing');

    // Use setTimeout to allow the DOM to update before scrolling
    setTimeout(() => {
      // Handle Home Module Links
      if (parentId === 'home-module' || grandParentId === 'home-module') {
        const element = document.getElementById(item.id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsSidebarOpen(false);
        return;
      }

      // Handle Book With Us Links
      if (parentId === 'book-with-us') {
        setActiveTab(item.id);
        const element = document.getElementById('book-with-us');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsSidebarOpen(false);
        return;
      }

      // Handle nested Book With Us Links (e.g. Car under Transportations)
      if (grandParentId === 'book-with-us') {
        setActiveTab(parentId);
        setActiveSubTab(item.id);
        const element = document.getElementById('book-with-us');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsSidebarOpen(false);
        return;
      }

      setIsSidebarOpen(false);
    }, 150);
  };

  const renderSubItems = (subItems: any[], parentId: string, grandParentId?: string, depth = 1) => {
    return (
      <div className={`pl-${depth * 4} space-y-1 mt-1`}>
        {subItems.map((subItem) => (
          <div key={subItem.id}>
            <div className={`w-full flex items-center justify-between p-2 rounded-lg hover:bg-emerald-50 text-slate-600 transition-all text-sm group ${subItem.subItems ? 'font-semibold' : ''}`}>
              <button
                onClick={() => {
                  if (subItem.subItems) {
                    // If it has sub-items, it's a booking tab like "Transportations"
                    // We should navigate to it AND toggle it
                    toggleModule(subItem.id);
                    handleItemClick(subItem, parentId, grandParentId);
                  } else {
                    handleItemClick(subItem, parentId, grandParentId);
                  }
                }}
                className="flex items-center gap-2 group-hover:text-emerald-700 flex-grow text-left"
              >
                {subItem.icon && <subItem.icon className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />}
                <span>{subItem.label}</span>
              </button>
              {subItem.subItems && (
                <button onClick={() => toggleModule(subItem.id)} className="p-1 hover:bg-emerald-100/50 text-slate-400 group-hover:text-emerald-600 rounded-lg transition-colors">
                  {expandedModules[subItem.id] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              )}
            </div>
            {subItem.subItems && expandedModules[subItem.id] && (
              renderSubItems(subItem.subItems, subItem.id, parentId, depth + 1)
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-80 bg-white z-[70] shadow-2xl p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-xl font-display font-bold">{t('menu', 'Menu')}</span>
              <button onClick={() => setIsSidebarOpen(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-4 pb-32">
              {sideMenuItems.map((item) => (
                <div key={item.id} className="border-b border-slate-100 pb-4 last:border-0">
                  <div className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-emerald-50 text-slate-800 transition-all group font-bold">
                    <button
                      onClick={() => {
                        setCurrentView('landing');
                        setTimeout(() => {
                          if (item.id === 'home-module') {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          } else if (item.id === 'book-with-us') {
                            document.getElementById('book-with-us')?.scrollIntoView({ behavior: 'smooth' });
                          }
                          setIsSidebarOpen(false);
                        }, 150);
                      }}
                      className="flex items-center gap-3 group-hover:text-emerald-700 flex-grow text-left"
                    >
                      {item.icon && <item.icon className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition-colors" />}
                      <span>{item.label}</span>
                    </button>
                    <button onClick={() => toggleModule(item.id)} className="p-2 hover:bg-emerald-100/50 text-slate-400 group-hover:text-emerald-600 rounded-lg transition-colors">
                      {expandedModules[item.id] ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </button>
                  </div>
                  {expandedModules[item.id] && item.subItems && renderSubItems(item.subItems, item.id)}
                </div>
              ))}
            </nav>
            {!user && (
              <div className="fixed bottom-0 left-0 w-80 p-6 bg-white border-t border-slate-100 z-10">
                <p className="text-sm text-emerald-800 font-medium mb-3">Unlock exclusive deals!</p>
                <button onClick={() => { setCurrentView('login'); setShowLoginModal(true); }} className="w-full btn-primary py-2 text-sm">Sign In Now</button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
