export type BookingType = 
  | 'flights' 
  | 'hotels' 
  | 'transportation' 
  | 'tours' 
  | 'other-services';

export type SubBookingType = 
  | 'car' | 'van' | 'ferry' | 'bus' | 'train'
  | 'experience' | 'attractions'
  | 'documentations' | 'educational-fieldtrip' | 'event-organizer' | 'lgu-seminar' | 'pilgrimage' | 'transport-rental' | 'insurance' | 'visa';

export type ViewState = 'landing' | 'login' | 'registration' | 'recovery' | 'business-app' | 'dashboard-personal' | 'dashboard-business' | 'otp-verification' | 'booking-confirmation';

export interface NavItem {
  id: string;
  label: string;
  requiresLogin?: boolean;
}
