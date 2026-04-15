import { useState } from 'react';
import { useEventContext } from '@/contexts/EventContext';
import { ChevronDown, Check, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function EventSwitcher() {
  const {
    selectedEvent,
    activeEvents,
    allEvents,
    setSelectedEvent,
  } = useEventContext();

  const [searchTerm, setSearchTerm] = useState('');
  const [open, setOpen] = useState(false);

  const upcomingEvents = allEvents.filter((e) => e.status === 'upcoming');
  const pastEvents = allEvents.filter((e) => e.status === 'completed');

  // Filter events based on search term
  const filteredActive = activeEvents.filter((e) =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredUpcoming = upcomingEvents.filter((e) =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredPast = pastEvents.filter((e) =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectEvent = (event: any) => {
    setSelectedEvent(event);
    setOpen(false);
    setSearchTerm('');
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">
          {selectedEvent?.name || 'Select Event'}
          <ChevronDown className="w-4 h-4" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="w-64 p-0">
          {/* Search Field */}
          <div className="sticky top-0 bg-white border-b border-border p-2 z-10">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-8 h-8 text-sm"
                autoFocus
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-2.5 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="max-h-64 overflow-y-auto">
            {/* Active Events */}
            {filteredActive.length > 0 && (
              <>
                <div className="px-2 py-1">
                  <DropdownMenuLabel className="text-xs font-bold uppercase text-muted-foreground">
                    Active
                  </DropdownMenuLabel>
                </div>
                <DropdownMenuGroup className="px-1">
                  {filteredActive.map((event) => (
                    <button
                      key={event.id}
                      onClick={() => handleSelectEvent(event)}
                      className="w-full flex items-center justify-between px-2 py-2 text-sm hover:bg-accent rounded cursor-pointer"
                    >
                      <div className="text-left flex-1">
                        <p className="font-medium text-foreground">{event.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {event.totalRegistered} riders • {event.checkedIn} checked-in
                        </p>
                      </div>
                      {selectedEvent?.id === event.id && (
                        <Check className="w-4 h-4 text-primary flex-shrink-0 ml-2" />
                      )}
                    </button>
                  ))}
                </DropdownMenuGroup>
                {(filteredUpcoming.length > 0 || filteredPast.length > 0) && (
                  <DropdownMenuSeparator />
                )}
              </>
            )}

            {/* Upcoming Events */}
            {filteredUpcoming.length > 0 && (
              <>
                <div className="px-2 py-1">
                  <DropdownMenuLabel className="text-xs font-bold uppercase text-muted-foreground">
                    Upcoming
                  </DropdownMenuLabel>
                </div>
                <DropdownMenuGroup className="px-1">
                  {filteredUpcoming.map((event) => (
                    <button
                      key={event.id}
                      onClick={() => handleSelectEvent(event)}
                      className="w-full flex items-center justify-between px-2 py-2 text-sm hover:bg-accent rounded cursor-pointer"
                    >
                      <div className="text-left flex-1">
                        <p className="font-medium text-foreground">{event.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.startDate || event.date || '').toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </p>
                      </div>
                      {selectedEvent?.id === event.id && (
                        <Check className="w-4 h-4 text-primary flex-shrink-0 ml-2" />
                      )}
                    </button>
                  ))}
                </DropdownMenuGroup>
                {filteredPast.length > 0 && <DropdownMenuSeparator />}
              </>
            )}

            {/* Past Events */}
            {filteredPast.length > 0 && (
              <>
                <div className="px-2 py-1">
                  <DropdownMenuLabel className="text-xs font-bold uppercase text-muted-foreground">
                    Past
                  </DropdownMenuLabel>
                </div>
                <DropdownMenuGroup className="px-1">
                  {filteredPast.map((event) => (
                    <button
                      key={event.id}
                      onClick={() => handleSelectEvent(event)}
                      className="w-full flex items-center justify-between px-2 py-2 text-sm hover:bg-accent rounded cursor-pointer opacity-60"
                    >
                      <div className="text-left flex-1">
                        <p className="font-medium text-foreground">{event.name}</p>
                        <p className="text-xs text-muted-foreground">Completed</p>
                      </div>
                      {selectedEvent?.id === event.id && (
                        <Check className="w-4 h-4 text-primary flex-shrink-0 ml-2" />
                      )}
                    </button>
                  ))}
                </DropdownMenuGroup>
              </>
            )}

            {/* No Results */}
            {filteredActive.length === 0 &&
              filteredUpcoming.length === 0 &&
              filteredPast.length === 0 && (
                <div className="px-2 py-4 text-center text-sm text-muted-foreground">
                  No events found
                </div>
              )}
          </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
