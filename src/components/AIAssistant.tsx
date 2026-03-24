import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  X, 
  Map, 
  MessageSquare, 
  Search, 
  Loader2, 
  Calendar, 
  MapPin, 
  DollarSign, 
  ChevronRight,
  Info
} from 'lucide-react';
import { generateItinerary, getTravelAdvice, parseSmartSearch, ItineraryResponse } from '../services/gemini';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string | ItineraryResponse;
  contentType: 'text' | 'itinerary' | 'search-params';
}

export const AIAssistant: React.FC<{ onSearch?: (params: any) => void }> = ({ onSearch }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<'itinerary' | 'advice' | 'search'>('advice');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      contentType: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      let aiResponse: any;
      let contentType: Message['contentType'] = 'text';

      if (activeMode === 'itinerary') {
        aiResponse = await generateItinerary(input);
        contentType = 'itinerary';
      } else if (activeMode === 'search') {
        aiResponse = await parseSmartSearch(input);
        contentType = 'search-params';
      } else {
        aiResponse = await getTravelAdvice(input);
        contentType = 'text';
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        contentType
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('AI Assistant Error:', error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: "I'm sorry, I encountered an error. Please try again.",
        contentType: 'text'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderItinerary = (itinerary: ItineraryResponse) => (
    <div className="space-y-4">
      <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
        <h3 className="text-lg font-bold text-emerald-900 flex items-center gap-2">
          <Map className="w-5 h-5" /> {itinerary.destination}
        </h3>
        <div className="flex gap-4 mt-2 text-sm text-emerald-700 font-medium">
          <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {itinerary.duration}</span>
          <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> {itinerary.budget}</span>
        </div>
      </div>

      <div className="space-y-6">
        {itinerary.itinerary.map((day) => (
          <div key={day.day} className="relative pl-6 border-l-2 border-slate-100">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white shadow-sm" />
            <h4 className="font-bold text-slate-900 mb-3">Day {day.day}: {day.title}</h4>
            <div className="space-y-3">
              {day.activities.map((act, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1">{act.time}</div>
                  <p className="text-sm text-slate-700">{act.description}</p>
                  {act.location && (
                    <div className="mt-2 flex items-center gap-1 text-[11px] text-slate-400">
                      <MapPin className="w-3 h-3" /> {act.location}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
        <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
          <Info className="w-4 h-4 text-emerald-500" /> Travel Tips
        </h4>
        <ul className="space-y-1">
          {itinerary.travelTips.map((tip, i) => (
            <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
              <span className="text-emerald-500 mt-1">•</span> {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderSearchParams = (params: any) => (
    <div className="bg-slate-900 text-white p-4 rounded-2xl space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-bold flex items-center gap-2">
          <Search className="w-4 h-4 text-emerald-400" /> Search Parameters
        </h4>
        <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">
          {params.tripType}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">From</div>
          <div className="font-medium">{params.origin && params.origin !== 'null' ? params.origin : 'Anywhere'}</div>
        </div>
        <div>
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">To</div>
          <div className="font-medium">{params.destination && params.destination !== 'null' ? params.destination : 'TBD'}</div>
        </div>
        <div>
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Departure</div>
          <div className="font-medium">{params.departureDate || 'Anytime'}</div>
        </div>
        {params.returnDate && (
          <div>
            <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Return</div>
            <div className="font-medium">{params.returnDate}</div>
          </div>
        )}
      </div>

      <button 
        onClick={() => onSearch?.(params)}
        className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold py-2 rounded-xl transition-colors flex items-center justify-center gap-2"
      >
        Execute Search <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center z-[150] group overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <Sparkles className="w-7 h-7 text-emerald-400" />
      </motion.button>

      {/* Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[160]"
            />
            <motion.div
              initial={{ opacity: 0, x: 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              className="fixed bottom-8 right-8 w-[450px] max-w-[calc(100vw-64px)] h-[700px] max-h-[calc(100vh-64px)] bg-white rounded-[2.5rem] shadow-2xl z-[170] flex flex-col overflow-hidden border border-slate-200"
            >
              {/* Header */}
              <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-slate-900" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-lg">Bookthrift AI</h2>
                    <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-black">Smart Concierge</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mode Selector */}
              <div className="flex p-2 bg-slate-100 m-4 rounded-2xl gap-1">
                {[
                  { id: 'advice', label: 'Advisor', icon: MessageSquare },
                  { id: 'itinerary', label: 'Itinerary', icon: Map },
                  { id: 'search', label: 'Smart Search', icon: Search },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setActiveMode(mode.id as any)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${activeMode === mode.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    <mode.icon className="w-3.5 h-3.5" />
                    {mode.label}
                  </button>
                ))}
              </div>

              {/* Messages Area */}
              <div 
                ref={scrollRef}
                className="flex-grow overflow-y-auto p-6 space-y-6 scroll-smooth"
              >
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                    <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center">
                      {activeMode === 'itinerary' ? <Map className="w-8 h-8 text-slate-300" /> : 
                       activeMode === 'search' ? <Search className="w-8 h-8 text-slate-300" /> : 
                       <MessageSquare className="w-8 h-8 text-slate-300" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {activeMode === 'itinerary' ? 'Plan your dream trip' : 
                         activeMode === 'search' ? 'Search with natural language' : 
                         'Ask me anything about travel'}
                      </h3>
                      <p className="text-xs text-slate-500 max-w-[200px] mx-auto mt-1">
                        {activeMode === 'itinerary' ? 'Tell me where you want to go, for how long, and your budget.' : 
                         activeMode === 'search' ? 'Try: "Cheapest flight to Tokyo next month from London"' : 
                         'Visa requirements, weather, local tips, and more.'}
                      </p>
                    </div>
                  </div>
                )}

                {messages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] ${msg.type === 'user' ? 'bg-emerald-500 text-white rounded-2xl rounded-tr-none' : 'bg-slate-50 text-slate-800 rounded-2xl rounded-tl-none'} p-4 shadow-sm`}>
                      {msg.contentType === 'text' && <p className="text-sm leading-relaxed">{msg.content as string}</p>}
                      {msg.contentType === 'itinerary' && renderItinerary(msg.content as ItineraryResponse)}
                      {msg.contentType === 'search-params' && renderSearchParams(msg.content)}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
                      <Loader2 className="w-4 h-4 text-emerald-500 animate-spin" />
                      <span className="text-xs font-medium text-slate-500 italic">Gemini is thinking...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="p-6 border-t border-slate-100">
                <div className="relative">
                  <input 
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={
                      activeMode === 'itinerary' ? "e.g. 5 days in Paris, $2000 budget" : 
                      activeMode === 'search' ? "e.g. Flights to Tokyo next month" : 
                      "Ask a travel question..."
                    }
                    className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-sm font-medium"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);
