import { createContext, useContext, useState, ReactNode } from 'react';

export interface PriceCategory {
  id: string;
  label: string;
  amount: number;
  isDefault: boolean;
}

export interface QRAction {
  id: string;
  label: string;
  color: string;
}

export interface CreateEventFormData {
  // Step 1: Basic Details
  eventName: string;
  eventType: 'free' | 'paid';
  isSingleDay: boolean;
  eventDate: string;
  startDate: string;
  endDate: string;
  meetupTime: string;
  eventStartTime: string;
  meetupLocation: string;
  eventVenue: string;
  city: string;

  // Step 2: Pricing (for paid events)
  priceCategories: PriceCategory[];

  // Step 3: QR Actions
  qrActions: QRAction[];

  // Step 4: Registration Fields
  registrationFields: string[];

  // Step 5: Additional Info
  description: string;
  maxParticipants: number;

  // Step 6: Review & Confirm
  confirmed: boolean;
}

interface CreateEventContextType {
  formData: CreateEventFormData;
  updateFormData: (data: Partial<CreateEventFormData>) => void;
  resetFormData: () => void;
  getPriceCategories: () => PriceCategory[];
}

const defaultFormData: CreateEventFormData = {
  eventName: '',
  eventType: 'free',
  isSingleDay: true,
  eventDate: '',
  startDate: '',
  endDate: '',
  meetupTime: '',
  eventStartTime: '',
  meetupLocation: '',
  eventVenue: '',
  city: '',
  priceCategories: [],
  qrActions: [
    { id: '1', label: 'Check-in', color: 'bg-green-500' },
    { id: '2', label: 'Food Collected', color: 'bg-blue-500' },
    { id: '3', label: 'Goodies Collected', color: 'bg-purple-500' },
  ],
  registrationFields: ['name', 'phone', 'email'],
  description: '',
  maxParticipants: 0,
  confirmed: false,
};

const CreateEventContext = createContext<CreateEventContextType | undefined>(undefined);

export function CreateEventProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<CreateEventFormData>(defaultFormData);

  const updateFormData = (data: Partial<CreateEventFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const resetFormData = () => {
    setFormData(defaultFormData);
  };

  const getPriceCategories = () => {
    return formData.priceCategories;
  };

  return (
    <CreateEventContext.Provider
      value={{
        formData,
        updateFormData,
        resetFormData,
        getPriceCategories,
      }}
    >
      {children}
    </CreateEventContext.Provider>
  );
}

export function useCreateEventContext() {
  const context = useContext(CreateEventContext);
  if (context === undefined) {
    throw new Error('useCreateEventContext must be used within CreateEventProvider');
  }
  return context;
}
