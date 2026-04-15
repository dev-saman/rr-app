import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, TrendingUp } from 'lucide-react';
import { dummyEvents } from '@/lib/dummyData';

export default function PastEvents() {
  const [, navigate] = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  const pastEvents = dummyEvents.filter((e) => e.status === 'completed');
  const filteredEvents = pastEvents.filter((event) =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculateCompletion = (event: typeof dummyEvents[0]) => {
    if (event.totalRegistered === 0) return 0;
    return Math.round((event.checkedIn / event.totalRegistered) * 100);
  };

  return (
    <ClubLayout>
      <Header title="Past Events" />

      <div className="px-4 py-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search past events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Events List */}
        <div className="space-y-3">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => {
              const completion = calculateCompletion(event);
              return (
                <div key={event.id} className="card-base space-y-3">
                  {/* Event Header */}
                  <div>
                    <h3 className="text-heading text-base font-semibold text-foreground">
                      {event.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(event.startDate || event.date || '').toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-2 bg-secondary p-3 rounded">
                    <div className="text-center">
                      <p className="text-sm font-bold text-primary">
                        {event.totalRegistered}
                      </p>
                      <p className="text-xs text-muted-foreground">Registered</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold text-green-600">
                        {event.checkedIn}
                      </p>
                      <p className="text-xs text-muted-foreground">Checked-in</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold text-blue-600">
                        {completion}%
                      </p>
                      <p className="text-xs text-muted-foreground">Completion</p>
                    </div>
                  </div>

                  {/* Completion Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${completion}%` }}
                    ></div>
                  </div>

                  {/* View Details Button */}
                  <Button
                    onClick={() => navigate(`/club/events/${event.id}`)}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Performance
                  </Button>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No past events yet</p>
            </div>
          )}
        </div>
      </div>
    </ClubLayout>
  );
}
