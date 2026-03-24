import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Heart, Filter, ChevronDown, SlidersHorizontal, X } from 'lucide-react';

interface FlightResultsProps {
  flightResults: any[];
  flightDictionaries: any;
  viewMode: 'list' | 'map';
  setViewMode: (mode: 'list' | 'map') => void;
  maxPrice: number | null;
  setMaxPrice: (price: number | null) => void;
  maxStops: number | null;
  setMaxStops: (stops: number | null) => void;
  iso: any;
  onSelectFlight: (flight: any) => void;
  onToggleSave?: (flight: any) => void;
  savedTrips?: any[];
}

export const FlightResults: React.FC<FlightResultsProps> = ({
  flightResults,
  flightDictionaries,
  viewMode,
  setViewMode,
  maxPrice,
  setMaxPrice,
  maxStops,
  setMaxStops,
  iso,
  onSelectFlight,
  onToggleSave,
  savedTrips = [],
}) => {
  if (flightResults.length === 0) return null;

  const { minPriceVal, maxPriceVal } = useMemo(() => {
    if (flightResults.length === 0) return { minPriceVal: 0, maxPriceVal: 5000 };
    const prices = flightResults.map(f => parseFloat(f.price.total));
    return {
      minPriceVal: Math.floor(Math.min(...prices)),
      maxPriceVal: Math.ceil(Math.max(...prices))
    };
  }, [flightResults]);

  const filteredFlights = flightResults.filter(flight => {
    const stops = flight.itineraries[0].segments.length - 1;
    const price = parseFloat(flight.price.total);
    
    const stopsMatch = maxStops === null || stops <= maxStops;
    const priceMatch = maxPrice === null || price <= maxPrice;
    
    return stopsMatch && priceMatch;
  });

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
              <Filter className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900">Flight Results</h3>
              <p className="text-xs text-slate-500 font-medium">{filteredFlights.length} flights found</p>
            </div>
          </div>
          <div className="flex gap-2 bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
            <button 
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-emerald-700' : 'text-slate-600 hover:text-slate-900'}`}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
            <button 
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${viewMode === 'map' ? 'bg-white shadow-sm text-emerald-700' : 'text-slate-600 hover:text-slate-900'}`}
              onClick={() => setViewMode('map')}
            >
              Map
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-50">
            <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-bold text-slate-900 uppercase tracking-widest">Filters</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end gap-8">
            {/* Max Stops Filter */}
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                <span>Max Stops</span>
              </div>
              <div className="relative group">
                <select 
                  value={maxStops === null ? 'null' : maxStops.toString()}
                  onChange={(e) => setMaxStops(e.target.value === 'null' ? null : parseInt(e.target.value))}
                  className="w-full appearance-none bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer pr-10"
                >
                  <option value="null">Any Number of Stops</option>
                  <option value="0">Non-stop (Direct)</option>
                  <option value="1">Max 1 Stop</option>
                  <option value="2">Max 2 Stops</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover:text-emerald-600 transition-colors" />
              </div>
            </div>

            {/* Max Price Filter */}
            <div className="flex-[2] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Filter className="w-4 h-4 text-emerald-600" />
                  <span>Max Price</span>
                </div>
                <span className="text-emerald-600 font-black text-lg">
                  {maxPrice === null ? 'Any Price' : `$${maxPrice}`}
                </span>
              </div>
              <div className="px-2">
                <input 
                  type="range"
                  min={minPriceVal}
                  max={maxPriceVal}
                  step={10}
                  value={maxPrice === null ? maxPriceVal : maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>${minPriceVal}</span>
                  <span>${maxPriceVal}</span>
                </div>
              </div>
            </div>

            {/* Reset Button */}
            <div className="lg:mb-1">
              <button 
                onClick={() => {
                  setMaxPrice(null);
                  setMaxStops(null);
                }}
                className="w-full lg:w-auto px-6 py-3 text-sm font-bold text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <X className="w-4 h-4" />
                Reset Filters
              </button>
            </div>
          </div>
        </div>
      </div>
      {viewMode === 'list' ? (
        <div className="space-y-4">
          {filteredFlights.length === 0 ? (
            <div className="bg-white p-12 rounded-[2rem] border border-slate-100 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">No flights match your filters</h3>
              <p className="text-sm text-slate-500">Try adjusting your price range or number of stops.</p>
              <button 
                onClick={() => {
                  setMaxPrice(null);
                  setMaxStops(null);
                }}
                className="mt-6 text-emerald-600 font-bold text-sm hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            filteredFlights.map((flight, index) => {
          return (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={flight.id} 
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex flex-col md:flex-row items-stretch justify-between gap-6"
            >
              <div className="flex-1 w-full space-y-6 md:space-y-8">
                {flight.itineraries.map((itinerary: any, itIdx: number) => {
                  const firstSegment = itinerary.segments[0];
                  const lastSegment = itinerary.segments[itinerary.segments.length - 1];
                  const departure = new Date(firstSegment.departure.at);
                  const arrival = new Date(lastSegment.arrival.at);
                  const duration = itinerary.duration.replace('PT', '').toLowerCase();
                  const mainCarrierName = flightDictionaries?.carriers?.[firstSegment.carrierCode] || firstSegment.carrierCode;

                  return (
                    <div key={itIdx} className={itIdx > 0 ? "pt-6 md:pt-8 border-t border-slate-100" : ""}>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center border border-slate-100 overflow-hidden shadow-sm shrink-0">
                            <img 
                              src={`https://pics.avs.io/160/160/${firstSegment.carrierCode}.png`} 
                              alt={mainCarrierName} 
                              className="w-full h-full object-contain p-1"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${mainCarrierName}&background=random&size=40`;
                              }}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 text-sm sm:text-base truncate">{mainCarrierName}</span>
                              <span className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${itIdx === 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                                {itIdx === 0 ? 'Outbound' : 'Return'}
                              </span>
                            </div>
                            <span className="text-[10px] sm:text-xs text-slate-500 block truncate">
                              Flight {firstSegment.carrierCode}{firstSegment.number}
                              {itinerary.segments.length > 1 && ' • Multiple'}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mb-4 gap-2">
                        <div className="text-center min-w-[60px] sm:min-w-[80px]">
                          <span className="text-lg sm:text-2xl font-bold text-slate-900 block">{departure.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                          <span className="text-xs sm:text-sm text-slate-500 font-bold">{firstSegment.departure.iataCode}</span>
                        </div>
                        
                        <div className="flex-1 px-2 sm:px-4 flex flex-col items-center">
                          <span className="text-[10px] text-slate-400 mb-1">{duration}</span>
                          <div className="w-full flex items-center">
                            <div className="h-px bg-slate-200 flex-1"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mx-1"></div>
                            <div className="h-px bg-slate-200 flex-1"></div>
                          </div>
                          <span className="text-[10px] text-emerald-600 mt-1 font-bold">
                            {itinerary.segments.length > 1 
                              ? `${itinerary.segments.length - 1} Stop${itinerary.segments.length > 2 ? 's' : ''}` 
                              : 'Direct'}
                          </span>
                        </div>
                        
                        <div className="text-center min-w-[60px] sm:min-w-[80px]">
                          <span className="text-lg sm:text-2xl font-bold text-slate-900 block">{arrival.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                          <span className="text-xs sm:text-sm text-slate-500 font-bold">{lastSegment.arrival.iataCode}</span>
                        </div>
                      </div>

                      {/* Detailed Segments / Layovers */}
                      {itinerary.segments.length > 1 && (
                        <div className="mt-4 p-4 bg-slate-50 rounded-xl">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Itinerary Details</p>
                          <div className="space-y-3">
                            {itinerary.segments.map((segment: any, segIdx: number) => {
                              const segDep = new Date(segment.departure.at);
                              const segArr = new Date(segment.arrival.at);
                              const carrier = flightDictionaries?.carriers?.[segment.carrierCode] || segment.carrierCode;

                              let layoverElement = null;
                              if (segIdx < itinerary.segments.length - 1) {
                                const nextSegDep = new Date(itinerary.segments[segIdx + 1].departure.at);
                                const layoverTimeMs = nextSegDep.getTime() - segArr.getTime();
                                const layoverHours = Math.floor(layoverTimeMs / (1000 * 60 * 60));
                                const layoverMins = Math.floor((layoverTimeMs % (1000 * 60 * 60)) / (1000 * 60));
                                layoverElement = (
                                  <div className="pl-6 py-1 my-1 border-l-2 border-dashed border-slate-200 ml-1 text-[10px] text-amber-600 font-bold uppercase tracking-tight">
                                    Layover in {(() => {
                                      const loc = flightDictionaries?.locations?.[segment.arrival.iataCode];
                                      const countryName = loc?.address?.countryCode ? iso.whereAlpha2(loc.address.countryCode)?.country : '';
                                      return `${segment.arrival.iataCode} - ${loc?.name || ''}${countryName ? `, ${countryName}` : ''}`;
                                    })()}: {layoverHours}h {layoverMins}m
                                  </div>
                                );
                              }

                              return (
                                <React.Fragment key={segIdx}>
                                  <div className="flex items-start gap-3 text-sm">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 z-10 relative"></div>
                                    <div className="flex-1 pb-1">
                                      <div className="flex justify-between">
                                        <span className="font-semibold text-slate-700">
                                          {(() => {
                                            const loc = flightDictionaries?.locations?.[segment.departure.iataCode];
                                            const countryName = loc?.address?.countryCode ? iso.whereAlpha2(loc.address.countryCode)?.country : '';
                                            return `${segment.departure.iataCode} - ${loc?.name || ''}${countryName ? `, ${countryName}` : ''}`;
                                          })()} → {(() => {
                                            const loc = flightDictionaries?.locations?.[segment.arrival.iataCode];
                                            const countryName = loc?.address?.countryCode ? iso.whereAlpha2(loc.address.countryCode)?.country : '';
                                            return `${segment.arrival.iataCode} - ${loc?.name || ''}${countryName ? `, ${countryName}` : ''}`;
                                          })()}
                                        </span>
                                        <span className="text-slate-500 text-xs">{segment.duration.replace('PT', '').toLowerCase()}</span>
                                      </div>
                                      <div className="text-[11px] text-slate-500 mt-0.5">
                                        {carrier} • Flight {segment.carrierCode}{segment.number}
                                      </div>
                                      <div className="text-[11px] text-slate-500">
                                        {segDep.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {segArr.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                      </div>
                                    </div>
                                  </div>
                                  {layoverElement}
                                </React.Fragment>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              
              <div className="hidden md:flex flex-col items-end justify-center pl-6 border-l border-slate-100 min-w-[180px]">
                <div className="text-right mb-4">
                  <span className="text-xs text-slate-500 block mb-1">Total Price</span>
                  <span className="text-3xl font-display font-black text-slate-900 block">{flight.price.currency} {flight.price.total}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Includes all taxes & fees</span>
                </div>
                <div className="flex gap-2 w-full">
                  <button 
                    onClick={() => onToggleSave?.(flight)}
                    className={`p-3 rounded-xl border transition-all ${savedTrips.some(t => t.details.id === flight.id) ? 'bg-red-50 border-red-100 text-red-500' : 'bg-slate-50 border-slate-100 text-slate-400 hover:text-red-500'}`}
                  >
                    <Heart className={`w-5 h-5 ${savedTrips.some(t => t.details.id === flight.id) ? 'fill-current' : ''}`} />
                  </button>
                  <button 
                    onClick={() => onSelectFlight(flight)}
                    className="flex-1 btn-primary py-3 text-sm flex items-center justify-center gap-2"
                  >
                    Select Flight <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="md:hidden pt-6 border-t border-slate-100 w-full">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-500 font-medium">Total Price</span>
                  <span className="text-2xl font-bold text-slate-900">{flight.price.currency} {flight.price.total}</span>
                </div>
                <button 
                  onClick={() => onSelectFlight(flight)}
                  className="w-full btn-primary py-4"
                >
                  Select for {flight.price.currency} {flight.price.total}
                </button>
              </div>
            </motion.div>
          );
        })
      )}
    </div>
  ) : (
        <div className="h-[500px] bg-slate-100 rounded-2xl flex flex-col items-center justify-center border border-slate-200 p-6">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
            <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <h4 className="text-lg font-bold text-slate-900 mb-2">Interactive Map</h4>
          <p className="text-slate-500 font-medium text-center max-w-sm">
            Map view is not yet implemented. This feature will display flight routes, departure, and arrival points on an interactive map.
          </p>
        </div>
      )}
    </section>
  );
};
