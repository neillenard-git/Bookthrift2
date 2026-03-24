import React from 'react';
import { motion } from 'motion/react';
import { User, CircleDollarSign, MapPin, Calendar, Heart, Trash2, Tag, ArrowRight } from 'lucide-react';

interface DashboardProps {
  currentView: 'dashboard-personal' | 'dashboard-business';
  user: { uid: string; email: string; role: string; displayName?: string; photoURL?: string } | null;
  savedTrips: any[];
  exclusiveDeals: any[];
  setCurrentView: (view: any) => void;
  handleSignOut: () => void;
  onToggleSave: (trip: any) => void;
  onProfileSwitch: (role: 'personal' | 'business') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  currentView,
  user,
  savedTrips,
  exclusiveDeals,
  setCurrentView,
  handleSignOut,
  onToggleSave,
  onProfileSwitch,
}) => {
  if (!user) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[200] bg-slate-50 overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 md:mb-12">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 ${currentView === 'dashboard-business' ? 'bg-purple-600' : 'bg-emerald-600'}`}>
              {currentView === 'dashboard-business' ? <CircleDollarSign className="w-5 h-5 sm:w-6 sm:h-6" /> : <User className="w-5 h-5 sm:w-6 sm:h-6" />}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold truncate max-w-[200px] sm:max-w-none">
                {currentView === 'dashboard-business' ? 'Business' : 'Personal'} Dashboard
              </h1>
              <p className="text-sm text-slate-500">Welcome back, {user.displayName || user.email.split('@')[0]}!</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="flex items-center bg-slate-200 p-1 rounded-2xl w-full sm:w-auto">
              <button 
                onClick={() => onProfileSwitch('personal')}
                className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${currentView === 'dashboard-personal' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Personal
              </button>
              <button 
                onClick={() => onProfileSwitch('business')}
                className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${currentView === 'dashboard-business' ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Business
              </button>
            </div>
            <div className="h-8 w-px bg-slate-200 mx-2 hidden lg:block" />
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button onClick={() => setCurrentView('landing')} className="flex-1 sm:flex-none text-slate-500 text-sm font-bold hover:text-slate-900 transition-colors px-4 py-2">Home</button>
              <button onClick={handleSignOut} className="flex-1 sm:flex-none btn-secondary text-sm py-2 px-4">Sign Out</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Saved Trips Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500 fill-current" /> Saved Trips ({savedTrips.length})
              </h2>
            </div>
            
            {savedTrips.length === 0 ? (
              <div className="bg-white p-12 rounded-[2rem] border border-slate-100 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">No saved trips yet</h3>
                <p className="text-sm text-slate-500">Start exploring and save your favorite flights here.</p>
                <button 
                  onClick={() => setCurrentView('landing')}
                  className="mt-6 text-emerald-600 font-bold text-sm hover:underline"
                >
                  Explore Flights
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {savedTrips.map((trip) => (
                  <motion.div 
                    layout
                    key={trip.id}
                    className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-50 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 truncate">
                          {trip.details.itineraries[0].segments[0].departure.iataCode} → {trip.details.itineraries[0].segments[trip.details.itineraries[0].segments.length - 1].arrival.iataCode}
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-500 flex items-center gap-2 mt-1">
                          <Calendar className="w-3 h-3" /> {trip.details.itineraries[0].segments[0].departure.at.split('T')[0]}
                          <span className="mx-1">•</span>
                          {trip.details.price.currency} {trip.details.price.total}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-end gap-2 border-t sm:border-t-0 pt-3 sm:pt-0">
                      <button 
                        onClick={() => onToggleSave(trip.details)}
                        className="flex items-center gap-2 px-3 py-2 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-xl transition-colors text-xs font-bold"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span className="sm:hidden">Remove</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Exclusive Deals Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Tag className="w-5 h-5 text-emerald-500" /> Exclusive Deals
            </h2>
            
            <div className="space-y-4">
              {exclusiveDeals.length === 0 ? (
                // Mock deals if none in DB
                [
                  { title: 'Tokyo Flash Sale', discount: '30% OFF', category: 'Flights' },
                  { title: 'Paris Luxury Stay', discount: '20% OFF', category: 'Hotels' },
                  { title: 'Swiss Alps Escape', discount: '$200 Credit', category: 'Packages' }
                ].map((deal, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm group cursor-pointer hover:border-emerald-200 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                        {deal.category}
                      </span>
                      <span className="font-black text-slate-900">{deal.discount}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1">{deal.title}</h3>
                    <p className="text-xs text-slate-500 mb-4">Limited time offer for Bookthrift members.</p>
                    <div className="flex items-center text-xs font-bold text-emerald-600 group-hover:gap-2 transition-all">
                      Claim Deal <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                ))
              ) : (
                exclusiveDeals.map((deal) => (
                  <div key={deal.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm group cursor-pointer hover:border-emerald-200 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                        {deal.category}
                      </span>
                      <span className="font-black text-slate-900">{deal.discount}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1">{deal.title}</h3>
                    <p className="text-xs text-slate-500 mb-4">{deal.description}</p>
                    <div className="flex items-center text-xs font-bold text-emerald-600 group-hover:gap-2 transition-all">
                      Claim Deal <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
