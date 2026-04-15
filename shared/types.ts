/* Operational Minimalism Design System - Shared Types */

export type UserRole = 'club' | 'admin' | 'super_admin';
export type RiderStatus = 'pending' | 'checked_in' | 'completed' | 'failed';
export type EventStatus = 'upcoming' | 'active' | 'completed' | 'cancelled';
export type ActionType = 'check_in' | 'food' | 'goodies' | 'tshirt' | 'entry' | 'parking' | 'custom';
export type EventType = 'free' | 'paid';
export type PaymentStatus = 'pending' | 'partial' | 'paid';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  clubId?: string;
  createdAt: string;
}

export interface Club {
  id: string;
  name: string;
  city: string;
  contactPerson: string;
  phone: string;
  logo?: string;
  walletBalance: number;
  totalSpent: number;
  createdAt: string;
}

export interface PriceCategory {
  id: string;
  label: string;
  amount: number;
  isDefault: boolean;
}

export interface Event {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  meetupPoint: string;
  meetupTime: string;
  venueStartTime: string;
  venue: string;
  city: string;
  banner?: string;
  organizerId: string;
  status: EventStatus;
  registrationLink: string;
  totalRegistered: number;
  checkedIn: number;
  pending: number;
  createdAt: string;
  todayRegistrations?: number;
  conversionRate?: number;
  linkClicks?: number;
  lastActivity?: string;
  clubLink?: string;
  date?: string;
  time?: string;
  createdBy?: 'club' | 'admin';
  createdByUs?: boolean;
  qrSentCount?: number;
  qrNotSentCount?: number;
  whatsappFailedCount?: number;
  whatsappEnabled?: boolean;
  eventType: EventType;
  priceCategories?: PriceCategory[];
}

export interface PaymentRecord {
  id: string;
  riderId: string;
  eventId: string;
  priceCategory: string;
  amountDue: number;
  amountPaid: number;
  paymentStatus: PaymentStatus;
  history: PaymentHistory[];
  updatedAt: string;
}

export interface PaymentHistory {
  date: string;
  amount: number;
  note?: string;
}

export interface Rider {
  id: string;
  qrId: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  bikeModel?: string;
  gender?: string;
  emergencyContact?: string;
  clubName?: string;
  isPillion: boolean;
  eventId: string;
  clubId: string;
  status: RiderStatus;
  registeredAt: string;
  checkedInAt?: string;
  actions: RiderAction[];
  priceCategory?: string;
  paymentRecord?: PaymentRecord;
}

export interface RiderAction {
  id: string;
  riderId: string;
  actionType: ActionType;
  label: string;
  completedAt?: string;
  status: 'pending' | 'completed';
}

export interface QRConfig {
  eventId: string;
  buttons: QRButton[];
  freeShowQR: boolean;
  paidSendWhatsApp: boolean;
  paidSendEmail: boolean;
  costPerRider: number;
}

export interface QRButton {
  id: string;
  label: string;
  actionType: ActionType;
  color: string;
  icon: string;
  order: number;
}

export interface RegistrationForm {
  eventId: string;
  fields: FormField[];
}

export interface FormField {
  id: string;
  name: string;
  type: 'text' | 'email' | 'phone' | 'select' | 'checkbox' | 'radio';
  label: string;
  required: boolean;
  options?: string[];
}

export interface WalletTransaction {
  id: string;
  clubId: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  riderId?: string;
  eventId?: string;
  createdAt: string;
}

export interface FundsRequest {
  id: string;
  clubId: string;
  amount: number;
  note: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  approvedAt?: string;
}
