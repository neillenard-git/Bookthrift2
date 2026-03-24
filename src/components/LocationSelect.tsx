import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Loader2, ChevronDown } from 'lucide-react';

interface Location {
  iataCode: string;
  name: string;
  detailedName?: string;
}

const POPULAR_LOCATIONS: Location[] = [
  { iataCode: 'JFK', name: 'New York', detailedName: 'John F. Kennedy International Airport' },
  { iataCode: 'LHR', name: 'London', detailedName: 'Heathrow Airport' },
  { iataCode: 'CDG', name: 'Paris', detailedName: 'Charles de Gaulle Airport' },
  { iataCode: 'HND', name: 'Tokyo', detailedName: 'Haneda Airport' },
  { iataCode: 'NRT', name: 'Tokyo', detailedName: 'Narita International Airport' },
  { iataCode: 'KIX', name: 'Osaka', detailedName: 'Kansai International Airport' },
  { iataCode: 'ITM', name: 'Osaka', detailedName: 'Itami Airport' },
  { iataCode: 'FUK', name: 'Fukuoka', detailedName: 'Fukuoka Airport' },
  { iataCode: 'CTS', name: 'Sapporo', detailedName: 'New Chitose Airport' },
  { iataCode: 'MNL', name: 'Manila', detailedName: 'Ninoy Aquino International Airport' },
  { iataCode: 'CEB', name: 'Cebu', detailedName: 'Mactan-Cebu International Airport' },
  { iataCode: 'CRK', name: 'Clark', detailedName: 'Clark International Airport' },
  { iataCode: 'DVO', name: 'Davao', detailedName: 'Francisco Bangoy International Airport' },
  { iataCode: 'ILO', name: 'Iloilo', detailedName: 'Iloilo International Airport' }
];

interface LocationSelectProps {
  placeholder: string;
  value: Location | null;
  onChange: (location: Location | null) => void;
}

export function LocationSelect({ placeholder, value, onChange }: LocationSelectProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Location[]>(POPULAR_LOCATIONS);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Sync input with selected value when closed
  useEffect(() => {
    if (!isOpen) {
      setQuery(value ? `${value.iataCode} - ${value.detailedName || value.name}` : '');
    }
  }, [value, isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchLocations = async () => {
      if (query.length < 2) {
        setResults(POPULAR_LOCATIONS);
        return;
      }
      
      setIsLoading(true);
      try {
        const response = await fetch(`/api/locations?keyword=${encodeURIComponent(query)}`);
        if (response.ok) {
          const data = await response.json();
          const formattedResults = data.map((item: any) => ({
            iataCode: item.iataCode,
            name: item.name,
            detailedName: item.detailedName
          })).filter((item: any) => item.iataCode);
          setResults(formattedResults);
        }
      } catch (error) {
        console.error('Failed to fetch locations:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isOpen && query !== (value ? `${value.name} (${value.iataCode})` : '')) {
      const debounceTimer = setTimeout(fetchLocations, 300);
      return () => clearTimeout(debounceTimer);
    }
  }, [query, isOpen, value]);

  return (
    <div className="relative" ref={wrapperRef}>
      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          if (!isOpen) setIsOpen(true);
        }}
        onFocus={() => {
          setIsOpen(true);
          if (value && query === `${value.iataCode} - ${value.detailedName || value.name}`) {
             setQuery(''); // Clear to show default list or allow new search
          }
        }}
        className="w-full pl-11 pr-10 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all cursor-text"
      />
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
        {isLoading ? (
          <Loader2 className="w-4 h-4 text-slate-400 animate-spin" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400" />
        )}
      </div>
      
      {isOpen && (
        <div className="absolute z-50 min-w-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl max-h-60 overflow-y-auto py-2">
          {results.length === 0 ? (
            <div className="px-4 py-3 text-sm text-slate-500 text-center">No locations found</div>
          ) : (
            <>
              {query.length < 2 && <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Popular Destinations</div>}
              {results.map((location, index) => (
                <button
                  key={`${location.iataCode}-${index}`}
                  onClick={() => {
                    onChange(location);
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex flex-col"
                >
                  <div className="font-bold text-slate-900 w-full whitespace-nowrap">
                    {location.iataCode} - {location.detailedName || location.name}
                  </div>
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
