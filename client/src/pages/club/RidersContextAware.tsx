import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEventContext } from '@/contexts/EventContext';
import { dummyRiders } from '@/lib/dummyData';
import {
  Search,
  QrCode,
  Filter,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';

export default function RidersContextAware() {
  const [, navigate] = useLocation();
  const { selectedEvent, activeEvents } = useEventContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEvent, setFilterEvent] = useState<string | null>(selectedEvent?.id || null);

  // Determine viewing mode
  const isEventContext = activeEvents.length === 1;
  const viewingMode = isEventContext ? 'event' : 'global';

  // Filter riders based on context
  let filteredRiders = dummyRiders.filter((rider) => {
    const matchesSearch = rider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rider.qrId.toLowerCase().includes(searchTerm.toLowerCase());

    if (viewingMode === 'event' && selectedEvent) {
      return matchesSearch && rider.eventId === selectedEvent.id;
    } else if (filterEvent) {
      return matchesSearch && rider.eventId === filterEvent;
    }
    return matchesSearch;
  });

  return (
    <ClubLayout>
      <Header title="Riders List" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Viewing Mode Label */}
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          {viewingMode === 'event' ? (
            <span>Viewing: {selectedEvent?.name}</span>
          ) : (
            <span>Viewing: All Events</span>
          )}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Filter Tabs (Global View Only) */}
        {viewingMode === 'global' && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Button
              onClick={() => setFilterEvent(null)}
              variant={filterEvent === null ? 'default' : 'outline'}
              size="sm"
              className="flex-shrink-0"
            >
              All Events
            </Button>
            {activeEvents.map((event) => (
              <Button
                key={event.id}
                onClick={() => setFilterEvent(event.id)}
                variant={filterEvent === event.id ? 'default' : 'outline'}
                size="sm"
                className="flex-shrink-0"
              >
                {event.name}
              </Button>
            ))}
          </div>
        )}

        {/* Riders List */}
        <div className="space-y-2">
          {filteredRiders.length > 0 ? (
            filteredRiders.map((rider) => {
              const riderEvents = activeEvents.filter((e) => e.id === rider.eventId);
              const eventName = riderEvents[0]?.name || 'Unknown Event';

              return (
                <div
                  key={rider.id}
                  className="card-base space-y-2"
                >
                  {/* Rider Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{rider.name}</p>
                      <p className="text-xs text-muted-foreground">{rider.phone}</p>
                      <p className="text-xs text-muted-foreground">{rider.qrId}</p>
                    </div>
                    <button
                      onClick={() => navigate('/club/riders')}
                      className="p-2 hover:bg-secondary rounded transition-colors"
                    >
                      <QrCode className="w-4 h-4 text-primary" />
                    </button>
                  </div>

                  {/* EVENT CONTEXT: Show action buttons */}
                  {viewingMode === 'event' && (
                    <div className="flex gap-2 pt-2 border-t border-border">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 text-xs"
                        onClick={() => toast.success(`${rider.name} checked-in!`)}
                      >
                        Check-in
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 text-xs"
                        onClick={() => toast.success('Food collected!')}
                      >
                        Food
                      </Button>
                    </div>
                  )}

                  {/* GLOBAL CONTEXT: Show event tags */}
                  {viewingMode === 'global' && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                        {eventName}
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded font-medium ${
                        rider.status === 'checked_in'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {rider.status === 'checked_in' ? 'Checked-in' : 'Pending'}
                      </span>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No riders found</p>
            </div>
          )}
        </div>

        {/* CTA: Bulk Invite (Event Context Only) */}
        {viewingMode === 'event' && (
          <div className="pt-4">
            <Button
              onClick={() => navigate('/club/send-invite')}
              className="w-full"
            >
              <Send className="w-4 h-4 mr-2" />
              Send Bulk Invite
            </Button>
          </div>
        )}
      </div>
    </ClubLayout>
  );
}
