import React from 'react';
import { 
  Plane, 
  Hotel, 
  Car, 
  Truck, 
  Ship, 
  Bus, 
  Train, 
  Map, 
  Compass, 
  Ticket, 
  Briefcase, 
  FileText, 
  GraduationCap, 
  Calendar, 
  Users, 
  Church, 
  Key, 
  ShieldCheck, 
  FileBadge,
  MessageSquare,
  Tag,
  Heart
} from 'lucide-react';
import { BookingType, SubBookingType } from './types';

export const getBookingTabs = (t: any) => [
  { id: 'flights' as BookingType, label: t('flights', 'Flights'), icon: Plane },
  { id: 'hotels' as BookingType, label: t('hotels', 'Hotels'), icon: Hotel },
  { 
    id: 'transportation' as BookingType, 
    label: t('transportation', 'Transportation'), 
    icon: Car,
    subModules: [
      { id: 'car' as SubBookingType, label: 'Car', icon: Car },
      { id: 'van' as SubBookingType, label: 'Van', icon: Truck },
      { id: 'ferry' as SubBookingType, label: 'Ferry', icon: Ship },
      { id: 'bus' as SubBookingType, label: 'Bus', icon: Bus },
      { id: 'train' as SubBookingType, label: 'Train', icon: Train },
    ]
  },
  { 
    id: 'tours' as BookingType, 
    label: t('tourPackages', 'Tour Packages'), 
    icon: Map,
    subModules: [
      { id: 'experience' as SubBookingType, label: 'Experience (i.e Cruise)', icon: Compass },
      { id: 'attractions' as SubBookingType, label: 'Attractions', icon: Ticket },
    ]
  },
  { 
    id: 'other-services' as BookingType, 
    label: t('otherServices', 'Other Services'), 
    icon: Briefcase,
    subModules: [
      { id: 'documentations' as SubBookingType, label: 'Documentations', icon: FileText },
      { id: 'educational-fieldtrip' as SubBookingType, label: 'Educational FieldTrip', icon: GraduationCap },
      { id: 'event-organizer' as SubBookingType, label: 'Event Organizer', icon: Calendar },
      { id: 'lgu-seminar' as SubBookingType, label: 'LGU Seminar & Training', icon: Users },
      { id: 'pilgrimage' as SubBookingType, label: 'Pilgrimage Tours', icon: Church },
      { id: 'transport-rental' as SubBookingType, label: 'Transport Services Rental', icon: Key },
      { id: 'insurance' as SubBookingType, label: 'Travel Insurances', icon: ShieldCheck },
      { id: 'visa' as SubBookingType, label: 'VISA Processing', icon: FileBadge },
    ]
  },
];

export const sideMenuItems = [
  {
    id: 'home-module',
    label: 'Home',
    icon: Compass,
    subItems: [
      { id: 'about-us', label: 'About Us' },
      { id: 'services', label: 'Services' },
      { id: 'why-choose-us', label: 'Why Choose Us' },
      { id: 'contact-us', label: 'Contact Us' },
    ]
  },
  {
    id: 'book-with-us',
    label: 'Book with us',
    icon: Ticket,
    subItems: [
      { id: 'flights', label: 'Flights' },
      { id: 'hotels', label: 'Hotels' },
      {
        id: 'transportation',
        label: 'Transportations',
        subItems: [
          { id: 'car', label: 'Car' },
          { id: 'van', label: 'Van' },
          { id: 'ferry', label: 'Ferry' },
          { id: 'bus', label: 'Bus' },
          { id: 'train', label: 'Train' },
        ]
      },
      {
        id: 'tours',
        label: 'Tour Packages',
        subItems: [
          { id: 'experience', label: 'Experience (i.e Cruise)' },
          { id: 'attractions', label: 'Attractions' },
        ]
      },
      {
        id: 'other-services',
        label: 'Other Services',
        subItems: [
          { id: 'documentations', label: 'Documentations' },
          { id: 'educational-fieldtrip', label: 'Educational FieldTrip' },
          { id: 'event-organizer', label: 'Event Organizer' },
          { id: 'lgu-seminar', label: 'LGU Seminar & Training' },
          { id: 'pilgrimage', label: 'Pilgrimage Tours' },
          { id: 'transport-rental', label: 'Transport Services Rental' },
          { id: 'insurance', label: 'Travel Insurances' },
          { id: 'visa', label: 'Visa Processing' },
        ]
      }
    ]
  },
  {
    id: 'my-favorites',
    label: 'My Favorites',
    icon: Heart,
    protected: true
  }
];

export const currencySymbols: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  CNY: '¥',
  PHP: '₱'
};

export const languageLabels: Record<string, { code: string, name: string }> = {
  en: { code: 'EN', name: 'English' },
  es: { code: 'ES', name: 'Español' },
  fr: { code: 'FR', name: 'Français' },
  de: { code: 'DE', name: 'Deutsch' },
  zh: { code: 'ZH', name: '中文' },
  ja: { code: 'JA', name: '日本語' },
  tl: { code: 'TL', name: 'Filipino' }
};
