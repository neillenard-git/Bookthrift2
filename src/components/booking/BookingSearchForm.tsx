import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, Users, Car, FileText, User } from 'lucide-react';
import { format } from 'date-fns';
import { LocationSelect } from '../LocationSelect';
import { DateRangePicker } from '../DateRangePicker';

interface Location {
  iataCode: string;
  name: string;
  detailedName?: string;
}

interface BookingSearchFormProps {
  activeTab: string;
  origin: Location | null;
  setOrigin: (val: Location | null) => void;
  destination: Location | null;
  setDestination: (val: Location | null) => void;
  dateRange: { from?: Date; to?: Date } | undefined;
  setDateRange: (range: { from?: Date; to?: Date } | undefined) => void;
  adults: number;
  setAdults: (val: number) => void;
  children: number;
  setChildren: (val: number) => void;
  infants: number;
  setInfants: (val: number) => void;
  travelClass: string;
  setTravelClass: (val: string) => void;
  isTravelersOpen: boolean;
  setIsTravelersOpen: (val: boolean) => void;
  isDatePickerOpen: boolean;
  setIsDatePickerOpen: (val: boolean) => void;
}

export const BookingSearchForm: React.FC<BookingSearchFormProps> = ({
  activeTab,
  origin,
  setOrigin,
  destination,
  setDestination,
  dateRange,
  setDateRange,
  adults,
  setAdults,
  children,
  setChildren,
  infants,
  setInfants,
  travelClass,
  setTravelClass,
  isTravelersOpen,
  setIsTravelersOpen,
  isDatePickerOpen,
  setIsDatePickerOpen,
}) => {
  const [activeDateField, setActiveDateField] = React.useState<'depart' | 'return'>('depart');

  switch (activeTab) {
    case 'flights':
      return (
        <>
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">From</label>
            <div className="relative">
              <LocationSelect
                value={origin}
                onChange={setOrigin}
                placeholder="Origin City"
              />
            </div>
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">To</label>
            <div className="relative">
              <LocationSelect
                value={destination}
                onChange={setDestination}
                placeholder="Destination City"
              />
            </div>
          </div>
          <div className="md:col-span-2 space-y-1.5 relative">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Depart - Return</label>
            <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500 transition-all h-[58px]">
              <Calendar className="absolute left-4 w-4 h-4 text-slate-400 z-10" />
              <button 
                type="button"
                onClick={() => {
                  setActiveDateField('depart');
                  setIsDatePickerOpen(true);
                }}
                className={`flex-1 pl-11 pr-4 py-4 text-left text-sm font-medium transition-colors h-full ${activeDateField === 'depart' && isDatePickerOpen ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-100/50'}`}
              >
                {dateRange?.from ? format(dateRange.from, 'MMM dd') : <span className="text-slate-400">Depart</span>}
              </button>
              <div className="w-[1px] h-8 bg-slate-200" />
              <button 
                type="button"
                onClick={() => {
                  setActiveDateField('return');
                  setIsDatePickerOpen(true);
                }}
                className={`flex-1 px-4 py-4 text-left text-sm font-medium transition-colors h-full ${activeDateField === 'return' && isDatePickerOpen ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-100/50'}`}
              >
                {dateRange?.to ? format(dateRange.to, 'MMM dd') : <span className="text-slate-400">Return</span>}
              </button>
            </div>

            <AnimatePresence>
              {isDatePickerOpen && (
                <>
                  <div className="fixed inset-0 z-[90]" onClick={() => setIsDatePickerOpen(false)} />
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full left-0 md:left-auto md:right-0 mt-2 z-[100] bg-white border border-slate-200 rounded-3xl shadow-2xl p-4 w-full md:w-auto min-w-0 md:min-w-[320px]"
                  >
                    <DateRangePicker 
                      selected={dateRange} 
                      activeField={activeDateField}
                      onSelect={(range) => {
                        setDateRange(range);
                        if (activeDateField === 'depart') {
                          if (!range?.to) {
                            setActiveDateField('return');
                          } else {
                            setIsDatePickerOpen(false);
                          }
                        } else if (activeDateField === 'return') {
                          if (range?.to) {
                            setIsDatePickerOpen(false);
                          }
                        }
                      }} 
                      onClose={() => setIsDatePickerOpen(false)} 
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
          <div className="md:col-span-1 space-y-1.5 relative">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Passengers/Class</label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 z-10" />
              <button 
                type="button"
                onClick={() => setIsTravelersOpen(!isTravelersOpen)}
                className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-left text-sm font-medium text-slate-700 whitespace-nowrap overflow-hidden text-ellipsis h-[58px] hover:bg-slate-100/50"
              >
                {adults + children + infants} {adults + children + infants === 1 ? 'Traveler' : 'Travelers'} • <span className="text-slate-500">{travelClass.charAt(0) + travelClass.slice(1).toLowerCase().replace('_', ' ')}</span>
              </button>

              <AnimatePresence>
                {isTravelersOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsTravelersOpen(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-2 w-full md:w-[340px] bg-white border border-slate-200 rounded-3xl shadow-2xl p-4 md:p-6 z-50"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-slate-900">Passengers</h4>
                            <Users className="w-4 h-4 text-emerald-600" />
                          </div>

                          <div className="space-y-5">
                            {[
                              { label: 'Adults', sub: '12+ years', value: adults, setter: setAdults, min: 1 },
                              { label: 'Children', sub: '2-11 years', value: children, setter: setChildren, min: 0 },
                              { label: 'Infants', sub: 'Under 2 years', value: infants, setter: setInfants, min: 0 },
                            ].map((item) => (
                              <div key={item.label} className="flex items-center justify-between">
                                <div>
                                  <div className="font-semibold text-sm text-slate-800">{item.label}</div>
                                  <div className="text-[11px] text-slate-500">{item.sub}</div>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-50 p-1 rounded-full border border-slate-100">
                                  <button 
                                    onClick={() => item.setter(Math.max(item.min, item.value - 1))}
                                    className="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center text-slate-600 hover:text-emerald-600 transition-colors shrink-0"
                                  >
                                    -
                                  </button>
                                  <span className="font-bold text-slate-800 w-6 text-center tabular-nums">{item.value}</span>
                                  <button 
                                    onClick={() => item.setter(item.value + 1)}
                                    className="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center text-slate-600 hover:text-emerald-600 transition-colors shrink-0"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-6 border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8">
                          <div>
                            <h4 className="font-bold text-slate-900">Flight class</h4>
                            <p className="text-[11px] text-slate-500 mt-1">Select your preferred cabin class</p>
                          </div>

                          <div className="space-y-4">
                            <select 
                              value={travelClass}
                              onChange={(e) => setTravelClass(e.target.value)}
                              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none"
                            >
                              <option value="ECONOMY">Economy</option>
                              <option value="PREMIUM_ECONOMY">Premium Economy</option>
                              <option value="BUSINESS">Business</option>
                              <option value="FIRST">First</option>
                            </select>

                            <div className="pt-4">
                              <button 
                                onClick={() => setIsTravelersOpen(false)}
                                className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors"
                              >
                                Done
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </>
      );
    case 'hotels':
      return (
        <>
          <div className="md:col-span-3 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Destination</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Where to?" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-1.5 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Check-in</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="date" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-1.5 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Check-out</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="date" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-1 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Guests</label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none">
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>4 Guests</option>
              </select>
            </div>
          </div>
        </>
      );
    case 'transportation':
      return (
        <>
          <div className="md:col-span-3 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Pick-up</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Location" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-1.5 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Pick-up Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="date" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-1.5 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Return Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="date" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-1 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Type</label>
            <div className="relative">
              <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none">
                <option>Standard</option>
                <option>Premium</option>
                <option>Group/Large</option>
              </select>
            </div>
          </div>
        </>
      );
    case 'tours':
      return (
        <>
          <div className="md:col-span-4 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Destination</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Where to?" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="date" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-1 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Participants</label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none">
                <option>1 Person</option>
                <option>2 People</option>
                <option>Group (5+)</option>
              </select>
            </div>
          </div>
        </>
      );
    case 'other-services':
      return (
        <>
          <div className="md:col-span-4 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Service Details</label>
            <div className="relative">
              <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="What service do you need?" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Preferred Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="date" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="md:col-span-1 space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Contact Info</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Your name/email" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
        </>
      );
    default:
      return (
        <>
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Destination</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Where to?" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="date" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Travelers</label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="number" min="1" defaultValue="1" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
            </div>
          </div>
        </>
      );
  }
};
