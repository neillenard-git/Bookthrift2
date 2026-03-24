/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import iso from 'iso-3166-1';
import { DateRangePicker } from './components/DateRangePicker';
import { 
  Plane, 
  Hotel, 
  Car, 
  Map, 
  Ship, 
  Train, 
  Search, 
  Globe, 
  CircleDollarSign, 
  HelpCircle, 
  User, 
  Menu, 
  X, 
  Heart, 
  Tag, 
  Compass, 
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Calendar,
  Users,
  MapPin,
  Shield,
  FileText,
  Bus,
  Truck,
  Ticket,
  Briefcase,
  GraduationCap,
  Church,
  ShieldCheck,
  FileBadge,
  Key
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { DayPicker, DateRange } from 'react-day-picker';
import { format, parseISO, isValid } from 'date-fns';
import 'react-day-picker/dist/style.css';
import { BookingType, SubBookingType, ViewState } from './types';
import { LocationSelect } from './components/LocationSelect';
import { LogoIcon } from './components/LogoIcon';
import { TestimonialSlider } from './components/TestimonialSlider';
import { LoginModalContent } from './components/auth/LoginModal';
import { AuthModal } from './components/auth/AuthModal';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './components/views/Dashboard';
import { Services } from './components/sections/Services';
import { Testimonials } from './components/sections/Testimonials';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { Hero } from './components/sections/Hero';
import { BookingTabs } from './components/booking/BookingTabs';
import { FlightResults } from './components/booking/FlightResults';
import { BookingConfirmation } from './components/booking/BookingConfirmation';
import { BookingSearchForm } from './components/booking/BookingSearchForm';
import { getBookingTabs, sideMenuItems, currencySymbols, languageLabels } from './constants';
import { AIAssistant } from './components/AIAssistant';
import { signInWithPopup, onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { auth, googleProvider, db, handleFirestoreError, OperationType } from './firebase';
import { doc, getDoc, setDoc, collection, onSnapshot, query, where, addDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';

export default function App() {
  const { t, i18n } = useTranslation();
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [activeTab, setActiveTab] = useState<BookingType>('flights');
  const [activeSubTab, setActiveSubTab] = useState<SubBookingType | null>(null);
  const [isSubTabDropdownOpen, setIsSubTabDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const [user, setUser] = useState<{ uid: string; email: string; role: 'personal' | 'business' | 'admin'; displayName?: string; photoURL?: string } | null>(null);
  const [savedTrips, setSavedTrips] = useState<any[]>([]);
  const [exclusiveDeals, setExclusiveDeals] = useState<any[]>([]);
  const [selectedFlight, setSelectedFlight] = useState<any>(null);
  
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Flight Search States
  const [tripType, setTripType] = useState<'round-trip' | 'one-way'>('round-trip');
  const [origin, setOrigin] = useState<{ iataCode: string; name: string } | null>(null);
  const [destination, setDestination] = useState<{ iataCode: string; name: string } | null>(null);
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [travelClass, setTravelClass] = useState('ECONOMY');
  const [isTravelersOpen, setIsTravelersOpen] = useState(false);
  const [flightResults, setFlightResults] = useState<any[]>([]);
  const [flightDictionaries, setFlightDictionaries] = useState<any>(null);
  const [isSearchingFlights, setIsSearchingFlights] = useState(false);
  const [flightSearchError, setFlightSearchError] = useState('');
  const [hasSearchedFlights, setHasSearchedFlights] = useState(false);
  const [maxStops, setMaxStops] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  useEffect(() => {
    if (dateRange?.from) {
      setDepartureDate(format(dateRange.from, 'yyyy-MM-dd'));
    } else {
      setDepartureDate('');
    }
    if (dateRange?.to) {
      setReturnDate(format(dateRange.to, 'yyyy-MM-dd'));
    } else {
      setReturnDate('');
    }
  }, [dateRange]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setActiveSubTab((prevSubTab) => {
      const currentTab = getBookingTabs(t).find(tab => tab.id === activeTab);
      if (currentTab?.subModules) {
        // Only set to the first sub-module if the current activeSubTab is not valid for the new tab
        const isValidSubTab = currentTab.subModules.some(sub => sub.id === prevSubTab);
        return isValidSubTab ? prevSubTab : currentTab.subModules[0].id;
      }
      return null;
    });
  }, [activeTab, t]);

  useEffect(() => {
    if (hasSearchedFlights && origin && destination && departureDate) {
      handleFlightSearch();
    }
  }, [currency]);

  const handleProtectedAction = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentView('login');
    setShowLoginModal(true);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Set basic user info first to update UI immediately
        const basicUser: any = {
          uid: firebaseUser.uid,
          email: firebaseUser.email!,
          role: 'personal',
          displayName: firebaseUser.displayName || undefined,
          photoURL: firebaseUser.photoURL || undefined
        };
        setUser(basicUser);

        // Check if user exists in Firestore for role and other metadata
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        try {
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              ...basicUser,
              role: userData.role || 'personal',
            });
          } else {
            // Create new user profile
            const newUser = {
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              role: 'personal',
              displayName: firebaseUser.displayName || '',
              photoURL: firebaseUser.photoURL || '',
              createdAt: new Date().toISOString()
            };
            await setDoc(userDocRef, newUser);
          }
        } catch (error) {
          console.error('Error fetching/creating user profile:', error);
          // We don't call handleFirestoreError here to avoid blocking the app if Firestore is down
        }
      } else {
        setUser(null);
        setSavedTrips([]);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    // Listen for saved trips
    const tripsQuery = query(collection(db, 'saved_trips'), where('uid', '==', user.uid));
    const unsubscribeTrips = onSnapshot(tripsQuery, (snapshot) => {
      const trips = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSavedTrips(trips);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'saved_trips');
    });

    // Listen for exclusive deals
    const dealsQuery = collection(db, 'exclusive_deals');
    const unsubscribeDeals = onSnapshot(dealsQuery, (snapshot) => {
      const deals = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setExclusiveDeals(deals);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'exclusive_deals');
    });

    return () => {
      unsubscribeTrips();
      unsubscribeDeals();
    };
  }, [user]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setCurrentView('landing');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const toggleSaveTrip = async (trip: any, type: 'flight' | 'hotel' | 'car' = 'flight') => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    const existingTrip = savedTrips.find(t => t.details.id === trip.id);
    if (existingTrip) {
      try {
        await deleteDoc(doc(db, 'saved_trips', existingTrip.id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `saved_trips/${existingTrip.id}`);
      }
    } else {
      try {
        await addDoc(collection(db, 'saved_trips'), {
          uid: user.uid,
          type,
          details: trip,
          savedAt: new Date().toISOString()
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, 'saved_trips');
      }
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setLoginError('');
    try {
      await signInWithPopup(auth, googleProvider);
      resetToLanding();
    } catch (error: any) {
      console.error('Google login error:', error);
      if (error.code === 'auth/popup-blocked') {
        setLoginError('Popup blocked. Please allow popups for this site.');
      } else {
        setLoginError('Failed to sign in with Google');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const resetToLanding = () => {
    setCurrentView('landing');
    setShowLoginModal(false);
    setIsSidebarOpen(false);
    setLoginError('');
  };

  const handleFlightSearch = async () => {
    if (!origin || !destination || !departureDate) {
      setFlightSearchError('Please fill in all required fields (Origin, Destination, Date).');
      return;
    }

    if (tripType === 'round-trip' && !returnDate) {
      setFlightSearchError('Please select a return date for a round-trip flight.');
      return;
    }

    setHasSearchedFlights(true);
    setIsSearchingFlights(true);
    setFlightSearchError('');
    setFlightResults([]);
    setMaxPrice(null);
    setMaxStops(null);

    try {
      let url = `/api/flights?originLocationCode=${origin.iataCode}&destinationLocationCode=${destination.iataCode}&departureDate=${departureDate}&adults=${adults}&children=${children}&infants=${infants}&travelClass=${travelClass}&currencyCode=${currency}`;
      if (tripType === 'round-trip' && returnDate) {
        url += `&returnDate=${returnDate}`;
      }
      const response = await fetch(url);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch flights');
      }
      const data = await response.json();
      setFlightResults(data.data || []);
      setFlightDictionaries(data.dictionaries || null);
    } catch (error: any) {
      setFlightSearchError(error.message || 'An error occurred while searching for flights.');
    } finally {
      setIsSearchingFlights(false);
    }
  };

  const handleAISearch = async (params: any) => {
    setIsSearchingFlights(true);
    setFlightSearchError('');
    setHasSearchedFlights(true);
    setMaxPrice(null);
    setMaxStops(null);
    
    try {
      const resolveLocation = async (keyword: string) => {
        if (!keyword || keyword === 'null' || keyword.trim() === '') return null;
        if (keyword.length === 3 && keyword === keyword.toUpperCase()) return { iataCode: keyword, name: keyword };
        try {
          const res = await fetch(`/api/locations?keyword=${keyword}`);
          if (!res.ok) return null;
          const data = await res.json();
          if (data && data.length > 0) {
            return { iataCode: data[0].iataCode, name: data[0].name };
          }
        } catch (e) {
          console.error('Location resolution error:', e);
        }
        return null;
      };

      const resolvedOrigin = params.origin ? await resolveLocation(params.origin) : null;
      const resolvedDestination = params.destination ? await resolveLocation(params.destination) : null;

      if (resolvedOrigin) setOrigin(resolvedOrigin);
      if (resolvedDestination) setDestination(resolvedDestination);
      
      if (!resolvedOrigin || !resolvedDestination) {
        setFlightSearchError(`Could not find location for: ${!resolvedOrigin ? params.origin : params.destination}. Please try manual search.`);
        setIsSearchingFlights(false);
        return;
      }
      if (params.departureDate) setDepartureDate(params.departureDate);
      if (params.returnDate) setReturnDate(params.returnDate);
      if (params.tripType) setTripType(params.tripType);
      if (params.passengers) {
        if (params.passengers.adults) setAdults(params.passengers.adults);
        if (params.passengers.children) setChildren(params.passengers.children);
        if (params.passengers.infants) setInfants(params.passengers.infants);
      }

      if (resolvedOrigin && resolvedDestination && params.departureDate) {
        let url = `/api/flights?originLocationCode=${resolvedOrigin.iataCode}&destinationLocationCode=${resolvedDestination.iataCode}&departureDate=${params.departureDate}&adults=${params.passengers?.adults || 1}&children=${params.passengers?.children || 0}&infants=${params.passengers?.infants || 0}&travelClass=${travelClass}&currencyCode=${currency}`;
        if (params.tripType === 'round-trip' && params.returnDate) {
          url += `&returnDate=${params.returnDate}`;
        }
        const response = await fetch(url);
        const data = await response.json();
        setFlightResults(data.data || []);
        setFlightDictionaries(data.dictionaries || null);
        
        setTimeout(() => {
          document.getElementById('flight-results')?.scrollIntoView({ behavior: 'smooth' });
        }, 500);
      }
    } catch (error) {
      console.error('AI Search Error:', error);
      setFlightSearchError('Failed to execute AI search. Please try manual search.');
    } finally {
      setIsSearchingFlights(false);
    }
  };

  const handleProfileSwitch = async (newRole: 'personal' | 'business') => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, { role: newRole }, { merge: true });
      setUser({ ...user, role: newRole });
      setCurrentView(newRole === 'business' ? 'dashboard-business' : 'dashboard-personal');
    } catch (error) {
      console.error('Error switching profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header 
        scrolled={scrolled}
        setIsSidebarOpen={setIsSidebarOpen}
        i18n={i18n}
        setCurrency={setCurrency}
        currency={currency}
        t={t}
        user={user}
        setCurrentView={setCurrentView}
        setShowLoginModal={setShowLoginModal}
        handleSignOut={handleSignOut}
      />

      {/* Sidebar */}
      <Sidebar 
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        t={t}
        handleProtectedAction={handleProtectedAction}
        setCurrentView={setCurrentView}
        setShowLoginModal={setShowLoginModal}
        setActiveTab={setActiveTab}
        setActiveSubTab={setActiveSubTab}
        user={user}
      />

      {/* AI Assistant */}
      <AIAssistant onSearch={handleAISearch} />

      {/* Hero Section */}
      {currentView === 'landing' && (
      <main className="flex-grow">
        <Hero t={t} />

          <BookingTabs
            bookingTabs={getBookingTabs(t)}
            activeTab={activeTab}
            setActiveTab={setActiveTab as any}
            activeSubTab={activeSubTab as any}
            setActiveSubTab={setActiveSubTab as any}
            isSubTabDropdownOpen={isSubTabDropdownOpen}
            setIsSubTabDropdownOpen={setIsSubTabDropdownOpen}
            renderSearchFields={() => (
              <BookingSearchForm 
                activeTab={activeTab}
                tripType={tripType}
                setTripType={setTripType}
                origin={origin}
                setOrigin={setOrigin}
                destination={destination}
                setDestination={setDestination}
                dateRange={dateRange}
                setDateRange={setDateRange}
                adults={adults}
                setAdults={setAdults}
                children={children}
                setChildren={setChildren}
                infants={infants}
                setInfants={setInfants}
                travelClass={travelClass}
                setTravelClass={setTravelClass}
                isTravelersOpen={isTravelersOpen}
                setIsTravelersOpen={setIsTravelersOpen}
                isDatePickerOpen={isDatePickerOpen}
                setIsDatePickerOpen={setIsDatePickerOpen}
              />
            )}
            handleFlightSearch={handleFlightSearch}
            isSearchingFlights={isSearchingFlights}
            flightSearchError={flightSearchError}
          />

        <FlightResults
          flightResults={flightResults}
          flightDictionaries={flightDictionaries}
          viewMode={viewMode}
          setViewMode={setViewMode}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          maxStops={maxStops}
          setMaxStops={setMaxStops}
          iso={iso}
          onSelectFlight={(flight) => {
            setSelectedFlight(flight);
            setCurrentView('booking-confirmation');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onToggleSave={toggleSaveTrip}
          savedTrips={savedTrips}
        />

        {/* Services Section */}
        <Services />

        {/* Testimonials Carousel */}
        <Testimonials />

        {/* Why Choose Us */}
        <WhyChooseUs t={t} />
      </main>
      )}

      {currentView === 'booking-confirmation' && (
        <main className="flex-grow">
          <BookingConfirmation
            flight={selectedFlight}
            flightDictionaries={flightDictionaries}
            iso={iso}
            onBack={() => {
              setCurrentView('landing');
              setTimeout(() => {
                document.getElementById('book-with-us')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            onConfirm={() => {
              alert('Booking confirmed! (This is a placeholder)');
              setCurrentView('landing');
            }}
          />
        </main>
      )}

      {/* Footer */}
      <Footer />

      {/* Auth Modal */}
      <AuthModal 
        showLoginModal={showLoginModal}
        resetToLanding={resetToLanding}
        isLoading={isLoading}
        loginError={loginError}
        handleGoogleLogin={handleGoogleLogin}
        setShowLoginModal={setShowLoginModal}
      />

      {/* Dashboards */}
      <AnimatePresence>
        {(currentView === 'dashboard-personal' || currentView === 'dashboard-business') && (
          <Dashboard 
            currentView={currentView as any}
            user={user}
            savedTrips={savedTrips}
            exclusiveDeals={exclusiveDeals}
            setCurrentView={setCurrentView}
            handleSignOut={handleSignOut}
            onToggleSave={toggleSaveTrip}
            onProfileSwitch={handleProfileSwitch}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
