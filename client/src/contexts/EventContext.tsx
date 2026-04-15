import { createContext, useContext, useState, ReactNode } from 'react';
import type { Event } from '@/../../shared/types';
import { dummyEvents } from '@/lib/dummyData';

interface EventContextType {
  selectedEvent: Event | null;
  allEvents: Event[];
  activeEvents: Event[];
  setSelectedEvent: (event: Event) => void;
  getEventColor: (eventId: string) => string;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export function EventProvider({ children }: { children: ReactNode }) {
  const allEvents = dummyEvents;
  const activeEvents = allEvents.filter((e) => e.status === 'active');
  
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(
    activeEvents[0] || null
  );

  // Color coding for events
  const eventColors: Record<string, string> = {
    'sou-3.0': 'bg-blue-50 border-blue-200',
    'coastal-ride': 'bg-green-50 border-green-200',
    'mountain-challenge': 'bg-purple-50 border-purple-200',
  };

  const getEventColor = (eventId: string) => {
    return eventColors[eventId] || 'bg-gray-50 border-gray-200';
  };

  return (
    <EventContext.Provider
      value={{
        selectedEvent,
        allEvents,
        activeEvents,
        setSelectedEvent,
        getEventColor,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEventContext() {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEventContext must be used within EventProvider');
  }
  return context;
}
