import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { ChevronRight, Phone, Mail, Check } from 'lucide-react';
import { toast } from 'sonner';
import { dummyRiders, dummyEvents } from '@/lib/dummyData';

export default function BulkInviteStep1RiderSelection() {
  const [location, navigate] = useLocation();
  const { selectedEvent: contextEvent } = useEventContext();
  const eventId = location.split('/').pop();
  const selectedEvent = eventId ? dummyEvents.find((e) => e.id === eventId) : contextEvent;
  
  const [selectedRiders, setSelectedRiders] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'checked_in' | 'pending'>('all');

  // Get all riders for the selected event
  const allEventRiders = useMemo(() => {
    if (!selectedEvent) return [];
    return dummyRiders.filter((r) => r.eventId === selectedEvent.id);
  }, [selectedEvent]);

  // Get riders with status and search filters applied
  const riders = useMemo(() => {
    let filtered = allEventRiders;
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((r) => r.status === statusFilter);
    }
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(query) ||
          r.phone.includes(query) ||
          r.email.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  }, [allEventRiders, searchQuery, statusFilter]);

  const handleSelectRider = (riderId: string) => {
    setSelectedRiders((prev) =>
      prev.includes(riderId) ? prev.filter((id) => id !== riderId) : [...prev, riderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedRiders.length === riders.length) {
      setSelectedRiders([]);
    } else {
      setSelectedRiders(riders.map((r) => r.id));
    }
  };

  const handleSelectByStatus = (status: 'checked_in' | 'pending') => {
    const ridersByStatus = allEventRiders.filter((r) => r.status === status);
    const riderIds = ridersByStatus.map((r) => r.id);
    
    // Toggle: if all riders with this status are already selected, deselect them
    const allSelected = riderIds.every((id) => selectedRiders.includes(id));
    if (allSelected) {
      setSelectedRiders((prev) => prev.filter((id) => !riderIds.includes(id)));
    } else {
      // Add all riders with this status to selection
      setSelectedRiders((prev) => {
        const newSelection = new Set(prev);
        riderIds.forEach((id) => newSelection.add(id));
        return Array.from(newSelection);
      });
    }
  };

  const handleNext = () => {
    if (selectedRiders.length === 0) {
      toast.error('Please select at least one rider');
      return;
    }
    navigate('/club/bulk-invite-step2-template');
  };

  const getStatusColor = (status: string) => {
    if (status === 'checked_in') return 'bg-green-100 text-green-700';
    return 'bg-yellow-100 text-yellow-700';
  };

  // Count riders by status
  const checkedInCount = allEventRiders.filter((r) => r.status === 'checked_in').length;
  const pendingCount = allEventRiders.filter((r) => r.status === 'pending').length;

  if (!selectedEvent) {
    return (
      <ClubLayout>
        <Header title="Select Riders to Invite" />
        <div className="px-4 py-8 text-center">
          <p className="text-sm text-muted-foreground">No event selected</p>
        </div>
      </ClubLayout>
    );
  }

  return (
    <ClubLayout>
      <Header title={selectedEvent.name} />

      <div className="px-4 py-4 space-y-3 pb-40">
        {/* Quick Stats */}
        <div className="flex gap-2">
          <div className="flex-1 card-base text-center">
            <p className="text-lg font-bold text-foreground">{allEventRiders.length}</p>
            <p className="text-xs text-muted-foreground">Total Riders</p>
          </div>
          <div className="flex-1 card-base text-center bg-blue-50 border-blue-200">
            <p className="text-lg font-bold text-primary">{selectedRiders.length}</p>
            <p className="text-xs text-muted-foreground">Selected</p>
          </div>
        </div>

        {/* Status Filter Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setStatusFilter('all')}
            className={`flex-1 px-3 py-2 rounded-md text-xs font-semibold transition-all ${
              statusFilter === 'all'
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-foreground hover:bg-gray-200'
            }`}
          >
            All ({allEventRiders.length})
          </button>
          <button
            onClick={() => setStatusFilter('checked_in')}
            className={`flex-1 px-3 py-2 rounded-md text-xs font-semibold transition-all ${
              statusFilter === 'checked_in'
                ? 'bg-green-600 text-white'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            Checked In ({checkedInCount})
          </button>
          <button
            onClick={() => setStatusFilter('pending')}
            className={`flex-1 px-3 py-2 rounded-md text-xs font-semibold transition-all ${
              statusFilter === 'pending'
                ? 'bg-yellow-600 text-white'
                : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
            }`}
          >
            Pending ({pendingCount})
          </button>
        </div>

        {/* Quick Select by Status */}
        {riders.length > 0 && statusFilter !== 'all' && (
          <button
            onClick={() => handleSelectByStatus(statusFilter as 'checked_in' | 'pending')}
            className={`w-full card-base text-xs font-semibold transition-all ${
              statusFilter === 'checked_in'
                ? 'bg-green-50 border border-green-200 text-green-700 hover:bg-green-100'
                : 'bg-yellow-50 border border-yellow-200 text-yellow-700 hover:bg-yellow-100'
            }`}
          >
            Select All {statusFilter === 'checked_in' ? 'Checked In' : 'Pending'}
          </button>
        )}

        {/* Search Box */}
        <input
          type="text"
          placeholder="Search by name, phone, email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />

        {/* Select All Button - Only show when viewing all riders */}
        {riders.length > 0 && statusFilter === 'all' && (
          <button
            onClick={handleSelectAll}
            className={`w-full card-base flex items-center justify-between transition-all ${
              selectedRiders.length === riders.length
                ? 'border-primary bg-blue-50'
                : 'border-border hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                  selectedRiders.length === riders.length
                    ? 'border-primary bg-primary'
                    : 'border-border'
                }`}
              >
                {selectedRiders.length === riders.length && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">Select All</p>
                <p className="text-xs text-muted-foreground">{riders.length} riders</p>
              </div>
            </div>
          </button>
        )}

        {/* Riders List */}
        <div className="space-y-2">
          {riders.length > 0 ? (
            riders.map((rider) => {
              const isSelected = selectedRiders.includes(rider.id);
              return (
                <button
                  key={rider.id}
                  onClick={() => handleSelectRider(rider.id)}
                  className={`w-full card-base flex items-start gap-3 transition-all border-2 ${
                    isSelected
                      ? 'border-primary bg-blue-50'
                      : 'border-border hover:border-gray-300'
                  }`}
                >
                  {/* Checkbox */}
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      isSelected
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white" />}
                  </div>

                  {/* Rider Info */}
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-semibold text-foreground">{rider.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                      <Phone className="w-3 h-3 flex-shrink-0" />
                      <span>{rider.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Mail className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{rider.email}</span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div
                    className={`text-xs font-semibold px-2 py-1 rounded whitespace-nowrap flex-shrink-0 ${getStatusColor(
                      rider.status
                    )}`}
                  >
                    {rider.status === 'checked_in' ? 'Checked In' : 'Pending'}
                  </div>
                </button>
              );
            })
          ) : (
            <div className="card-base text-center py-8">
              <p className="text-sm text-muted-foreground">No riders found</p>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      {selectedRiders.length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 bg-white border-t-2 border-primary shadow-lg max-w-md mx-auto">
          <div className="px-4 py-3 space-y-3">
            <p className="text-sm font-bold text-foreground text-center">
              {selectedRiders.length} Rider{selectedRiders.length !== 1 ? 's' : ''} Selected
            </p>
            <div className="flex gap-2">
              <Button
                onClick={() => setSelectedRiders([])}
                variant="outline"
                className="flex-1"
              >
                Clear
              </Button>
              <Button onClick={handleNext} className="flex-1">
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </ClubLayout>
  );
}
