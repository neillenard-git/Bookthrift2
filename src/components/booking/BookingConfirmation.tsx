import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle, Plane, Calendar, Clock, CreditCard, AlertCircle } from 'lucide-react';

interface BookingConfirmationProps {
  flight: any;
  flightDictionaries: any;
  iso: any;
  onBack: () => void;
  onConfirm: () => void;
}

export const BookingConfirmation: React.FC<BookingConfirmationProps> = ({
  flight,
  flightDictionaries,
  iso,
  onBack,
  onConfirm,
}) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  if (!flight) return null;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors mb-6 font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Results
        </button>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
        >
          <div className="bg-emerald-600 p-6 sm:p-8 text-white text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Plane className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-2">Review Your Flight</h2>
            <p className="text-sm sm:text-base text-emerald-100">Please review your flight details before confirming.</p>
          </div>

          <div className="p-5 sm:p-8">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-600" /> Flight Itinerary
            </h3>

            <div className="space-y-6 sm:space-y-8">
              {flight.itineraries.map((itinerary: any, itIdx: number) => {
                const firstSegment = itinerary.segments[0];
                const lastSegment = itinerary.segments[itinerary.segments.length - 1];
                const departure = new Date(firstSegment.departure.at);
                const arrival = new Date(lastSegment.arrival.at);
                const duration = itinerary.duration.replace('PT', '').toLowerCase();
                const mainCarrierName = flightDictionaries?.carriers?.[firstSegment.carrierCode] || firstSegment.carrierCode;

                return (
                  <div key={itIdx} className="bg-slate-50 rounded-2xl p-4 sm:p-6 border border-slate-100">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${itIdx === 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                          {itIdx === 0 ? 'Outbound' : 'Return'}
                        </span>
                        <span className="font-bold text-slate-900 text-sm sm:text-base">{mainCarrierName}</span>
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-slate-500 flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {duration}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="text-center min-w-[60px] sm:min-w-[80px]">
                        <span className="text-lg sm:text-2xl font-bold text-slate-900 block">{departure.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        <span className="text-xs sm:text-sm text-slate-500 font-bold">{firstSegment.departure.iataCode}</span>
                        <span className="text-[10px] sm:text-xs text-slate-400 block mt-1">{departure.toLocaleDateString()}</span>
                      </div>
                      
                      <div className="flex-1 px-2 sm:px-8 flex flex-col items-center">
                        <div className="w-full flex items-center">
                          <div className="h-px bg-slate-300 flex-1"></div>
                          <Plane className="w-3 h-3 sm:w-4 sm:h-4 text-slate-400 mx-1 sm:mx-2" />
                          <div className="h-px bg-slate-300 flex-1"></div>
                        </div>
                        <span className="text-[10px] sm:text-xs text-slate-500 mt-2 font-medium">
                          {itinerary.segments.length > 1 ? `${itinerary.segments.length - 1} Stop${itinerary.segments.length > 2 ? 's' : ''}` : 'Direct'}
                        </span>
                      </div>
                      
                      <div className="text-center min-w-[60px] sm:min-w-[80px]">
                        <span className="text-lg sm:text-2xl font-bold text-slate-900 block">{arrival.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        <span className="text-xs sm:text-sm text-slate-500 font-bold">{lastSegment.arrival.iataCode}</span>
                        <span className="text-[10px] sm:text-xs text-slate-400 block mt-1">{arrival.toLocaleDateString()}</span>
                      </div>
                    </div>

                    {/* Segments Details */}
                    <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
                      {itinerary.segments.map((segment: any, segIdx: number) => {
                        const carrierName = flightDictionaries?.carriers?.[segment.carrierCode] || segment.carrierCode;
                        const flightNumber = `${segment.carrierCode} ${segment.number}`;
                        const segDeparture = new Date(segment.departure.at);
                        const segArrival = new Date(segment.arrival.at);
                        const segDuration = segment.duration.replace('PT', '').toLowerCase();

                        return (
                          <div key={segIdx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-100">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center border border-slate-100">
                                <Plane className="w-5 h-5 text-emerald-600" />
                              </div>
                              <div>
                                <div className="font-bold text-slate-900">{carrierName}</div>
                                <div className="text-xs text-slate-500">Flight {flightNumber}</div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-6 flex-1 sm:justify-end">
                              <div className="text-right">
                                <div className="font-bold text-slate-900">{segDeparture.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                                <div className="text-xs text-slate-500">{segment.departure.iataCode}</div>
                              </div>
                              
                              <div className="flex flex-col items-center px-4">
                                <span className="text-[10px] text-slate-400 mb-1">{segDuration}</span>
                                <div className="w-16 h-px bg-slate-300 relative">
                                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                                </div>
                              </div>
                              
                              <div className="text-left">
                                <div className="font-bold text-slate-900">{segArrival.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                                <div className="text-xs text-slate-500">{segment.arrival.iataCode}</div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-slate-100">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-600" /> Price Summary
              </h3>
              
              <div className="bg-slate-50 rounded-2xl p-4 sm:p-6 border border-slate-100 space-y-4">
                <div className="flex justify-between text-slate-600 text-sm sm:text-base">
                  <span>Base Fare</span>
                  <span>{flight.price.currency} {parseFloat(flight.price.base || flight.price.total).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600 text-sm sm:text-base">
                  <span>Taxes & Fees</span>
                  <span>{flight.price.currency} {(parseFloat(flight.price.total) - parseFloat(flight.price.base || flight.price.total)).toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-base sm:text-lg font-bold text-slate-900">Total Price</span>
                  <span className="text-2xl sm:text-3xl font-display font-black text-emerald-600">
                    {flight.price.currency} {flight.price.total}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onBack}
                className="order-2 sm:order-1 flex-1 px-6 py-4 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowConfirmDialog(true)}
                className="order-1 sm:order-2 flex-1 btn-primary py-4 flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" /> Confirm Booking
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showConfirmDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setShowConfirmDialog(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="p-8">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertCircle className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 text-center mb-2">Confirm Your Booking</h3>
                <p className="text-slate-500 text-center mb-8">
                  Are you sure you want to proceed with this booking? The total amount of <span className="font-bold text-slate-900">{flight.price.currency} {flight.price.total}</span> will be charged.
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setShowConfirmDialog(false)}
                    className="flex-1 px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                      setShowConfirmDialog(false);
                      onConfirm();
                    }}
                    className="flex-1 btn-primary py-3"
                  >
                    Yes, Confirm
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
