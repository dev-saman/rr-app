import { Calendar, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Event } from '@/../../shared/types';

interface EventCardProps {
  event: Event;
  onJoin?: (eventId: string) => void;
  onView?: (eventId: string) => void;
  showStats?: boolean;
}

export function EventCard({
  event,
  onJoin,
  onView,
  showStats = false,
}: EventCardProps) {
  return (
    <div
      onClick={() => onView?.(event.id)}
      className="card-hover mb-3 overflow-hidden cursor-pointer"
    >
      {/* Event info */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-heading text-base font-semibold text-foreground flex-1">
            {event.name}
          </h3>
          <div className="flex gap-1 flex-shrink-0">
            {event.createdByUs && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                Riders Rally
              </span>
            )}
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
              event.eventType === 'paid'
                ? 'bg-orange-100 text-orange-700'
                : 'bg-green-100 text-green-700'
            }`}>
              {event.eventType === 'paid' ? 'Paid' : 'Free'}
            </span>
          </div>
        </div>

        <div className="space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <span>
              {event.startDate === event.endDate
                ? new Date(event.startDate || event.date || '2026-04-15').toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })
                : `${new Date(event.startDate || '2026-04-15').toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                  })} - ${new Date(event.endDate || '2026-04-15').toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}`}{' '}
              at {event.venueStartTime || event.time}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span>{event.venue}, {event.city}</span>
          </div>
        </div>

        {/* Stats */}
        {showStats && (
          <div className="grid grid-cols-3 gap-2 pt-2 mt-3 border-t border-border">
            <div className="text-center">
              <div className="text-sm font-semibold text-primary">
                {event.totalRegistered}
              </div>
              <div className="text-xs text-muted-foreground">Registered</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-green-600">
                {event.checkedIn}
              </div>
              <div className="text-xs text-muted-foreground">Checked-in</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-yellow-600">
                {event.pending}
              </div>
              <div className="text-xs text-muted-foreground">Pending</div>
            </div>
          </div>
        )}

        {/* CTA */}
        {onJoin && event.status === 'upcoming' && (
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onJoin(event.id);
            }}
            className="w-full mt-3"
            size="sm"
          >
            Join Event
          </Button>
        )}
      </div>
    </div>
  );
}
