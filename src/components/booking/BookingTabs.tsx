import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search } from 'lucide-react';

interface BookingTabsProps {
  bookingTabs: any[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeSubTab: string;
  setActiveSubTab: (tab: string) => void;
  isSubTabDropdownOpen: boolean;
  setIsSubTabDropdownOpen: (open: boolean) => void;
  renderSearchFields: () => React.ReactNode;
  handleFlightSearch: () => void;
  isSearchingFlights: boolean;
  flightSearchError: string | null;
}

export const BookingTabs: React.FC<BookingTabsProps> = ({
  bookingTabs,
  activeTab,
  setActiveTab,
  activeSubTab,
  setActiveSubTab,
  isSubTabDropdownOpen,
  setIsSubTabDropdownOpen,
  renderSearchFields,
  handleFlightSearch,
  isSearchingFlights,
  flightSearchError,
}) => {
  return (
    <motion.div 
      id="book-with-us"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="max-w-7xl mx-auto -mt-32 relative z-20 bg-white/95 backdrop-blur-md rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-slate-900/20 p-5 sm:p-8 md:p-10 border border-white/20"
    >
      {/* Tab Selection */}
      <div className="flex flex-nowrap items-center justify-start md:justify-center gap-2 md:gap-6 mb-8 md:mb-10 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
        {bookingTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.subModules) {
                setActiveSubTab(tab.subModules[0].id);
              }
            }}
            className={`flex items-center gap-2 px-4 md:px-5 py-2.5 md:py-3 rounded-full transition-all duration-300 whitespace-nowrap ${activeTab === tab.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <tab.icon className={`w-3.5 h-3.5 md:w-4 md:h-4 ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`} />
            <span className="font-bold text-xs md:text-sm uppercase tracking-tight">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Sub Tabs Selection */}
      {bookingTabs.find(t => t.id === activeTab)?.subModules && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 -mt-4">
          <div className="relative">
            <button 
              onClick={() => setIsSubTabDropdownOpen(!isSubTabDropdownOpen)}
              className="flex items-center gap-2 px-6 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-semibold hover:border-emerald-300 transition-all"
            >
              {(() => {
                const sub = bookingTabs.find(t => t.id === activeTab)?.subModules?.find(s => s.id === activeSubTab);
                if (sub) {
                  return (
                    <>
                      <sub.icon className="w-4 h-4 text-emerald-600" />
                      <span>{sub.label}</span>
                    </>
                  );
                }
                return <span>Select Type</span>;
              })()}
              <ChevronDown className={`w-4 h-4 transition-transform ${isSubTabDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isSubTabDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 py-2 overflow-hidden"
                >
                  {bookingTabs.find(t => t.id === activeTab)?.subModules?.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        setActiveSubTab(sub.id);
                        setIsSubTabDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all ${activeSubTab === sub.id ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                      <sub.icon className="w-4 h-4" />
                      <span className="font-medium">{sub.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Search Form */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-8 gap-4"
        >
          {renderSearchFields()}
          <div className="flex items-end md:col-span-1">
            <button 
              onClick={activeTab === 'flights' ? handleFlightSearch : undefined}
              disabled={isSearchingFlights}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed h-[60px]"
            >
              {isSearchingFlights ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
              Search
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
      
      {/* Flight Search Error */}
      {flightSearchError && (
        <div className="mt-4 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
          {flightSearchError}
        </div>
      )}
    </motion.div>
  );
};
