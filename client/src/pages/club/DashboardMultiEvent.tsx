import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { KPICard } from '@/components/KPICard';
import { StatusBadge } from '@/components/StatusBadge';
import { EventSwitcher } from '@/components/EventSwitcher';
import { useEventContext } from '@/contexts/EventContext';
import { dummyRiders } from '@/lib/dummyData';
import { Share2, Copy, MapPin, X, Info, QrCode } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { toast } from 'sonner';

export default function DashboardMultiEvent() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext();
  const [showEventInfo, setShowEventInfo] = useState(false);
  const [activityFilter, setActivityFilter] = useState('today');
  const [performanceFilter, setPerformanceFilter] = useState('today');

  if (!selectedEvent) {
    return (
      <ClubLayout>
        <Header title="" showScanQR={true} />
        <div className="px-4 py-8 text-center">
          <p className="text-muted-foreground">No active events</p>
        </div>
      </ClubLayout>
    );
  }

  const eventRiders = dummyRiders.filter((r) => r.eventId === selectedEvent.id);
  const totalRiders = eventRiders.length;
  const totalPillion = eventRiders.filter((r) => r.isPillion).length;
  const totalRidersOnly = totalRiders - totalPillion;
  const checkedIn = eventRiders.filter((r) => r.status === 'checked_in').length;
  const pending = eventRiders.filter((r) => r.status === 'pending').length;
  const conversionRate = selectedEvent.conversionRate || 72;
  const todayRegistrations = selectedEvent.todayRegistrations || 34;
  const linkClicks = selectedEvent.linkClicks || 142;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(selectedEvent.registrationLink);
    toast.success('Link copied to clipboard!');
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Event Registration',
        text: `Register for ${selectedEvent.name}`,
        url: selectedEvent.registrationLink,
      });
    } else {
      handleCopyLink();
    }
  };

  // Dummy activity data
  const allActivity = [
    { id: 1, type: 'registered', rider: 'Ansh Mishra', time: '2 mins ago', date: 'today' },
    { id: 2, type: 'checked_in', rider: 'Dev', time: '5 mins ago', date: 'today' },
    { id: 3, type: 'registered', rider: 'Harshita Singh', time: '10 mins ago', date: 'today' },
    { id: 4, type: 'checked_in', rider: 'Nilesh Prajapati', time: '15 mins ago', date: 'yesterday' },
    { id: 5, type: 'registered', rider: 'Sandesh Rane', time: '20 mins ago', date: 'yesterday' },
    { id: 6, type: 'food', rider: 'Vikram Singh', time: '2 hours ago', date: '7days' },
    { id: 7, type: 'goodies', rider: 'Priya Sharma', time: '1 day ago', date: '7days' },
    { id: 8, type: 'checked_in', rider: 'Arjun Kumar', time: '3 days ago', date: '30days' },
  ];

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'registered':
        return 'bg-blue-50 border-blue-200';
      case 'checked_in':
        return 'bg-green-50 border-green-200';
      case 'food':
        return 'bg-orange-50 border-orange-200';
      case 'goodies':
        return 'bg-purple-50 border-purple-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getActivityLabel = (type: string) => {
    switch (type) {
      case 'registered':
        return 'Registered';
      case 'checked_in':
        return 'Checked In';
      case 'food':
        return 'Food Collected';
      case 'goodies':
        return 'Goodies Collected';
      default:
        return 'Activity';
    }
  };

  const filterActivity = () => {
    if (activityFilter === 'all') return allActivity;
    return allActivity.filter((a) => a.date === activityFilter);
  };

  const filteredActivity = filterActivity();

  return (
    <ClubLayout>
      {/* Custom Header with Event Dropdown, Info Icon, and Scan QR - Compact Layout */}
      <div className="px-4 py-2 border-b border-border flex items-center justify-between gap-2 bg-background">
        <div className="flex items-center gap-1 flex-1 min-w-0">
          <div className="flex-1 min-w-0">
            <EventSwitcher />
          </div>
          <Button
            onClick={() => setShowEventInfo(true)}
            variant="ghost"
            size="sm"
            className="p-1.5 h-auto flex-shrink-0"
            title="Event Information"
          >
            <Info className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>
        <Button
          onClick={() => toast.success('QR code scanner opened')}
          size="sm"
          className="gap-2 flex-shrink-0"
        >
          <QrCode className="w-4 h-4" />
          Scan QR
        </Button>
      </div>

      <div className="px-4 py-4 space-y-4 pb-24">

        {/* Today's Performance with Date Filter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-muted-foreground uppercase">
              Today's Performance
            </p>
          </div>

          {/* Date Filter Tabs for Performance */}
          <div className="flex gap-1 overflow-x-auto pb-2">
            {[
              { value: 'today', label: 'Today' },
              { value: 'yesterday', label: 'Yesterday' },
              { value: '7days', label: 'Last 7d' },
              { value: '30days', label: 'Last 30d' },
            ].map((filter) => (
              <Button
                key={filter.value}
                variant={performanceFilter === filter.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setPerformanceFilter(filter.value)}
                className="whitespace-nowrap text-xs"
              >
                {filter.label}
              </Button>
            ))}
          </div>

          {/* Performance Stats Card */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-primary">+{todayRegistrations}</p>
                <p className="text-xs text-muted-foreground">New Registrations</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">{conversionRate}%</p>
                <p className="text-xs text-muted-foreground">Conversion Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Event Metrics - 4 Boxes in 1 Row (Compact) */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase">
            Event Metrics
          </p>
          <div className="grid grid-cols-4 gap-1">
            <KPICard
              label="Riders"
              value={totalRidersOnly}
              color="blue"
              onClick={() => navigate(`/club/riders?filter=riders`)}
            />
            <KPICard
              label="Pillion"
              value={totalPillion}
              color="red"
              onClick={() => navigate(`/club/riders?filter=pillion`)}
            />
            <KPICard
              label="Checked"
              value={checkedIn}
              color="green"
              onClick={() => navigate(`/club/riders?filter=checked-in`)}
            />
            <KPICard
              label="Pending"
              value={pending}
              color="yellow"
              onClick={() => navigate(`/club/riders?filter=pending`)}
            />
          </div>
        </div>

        {/* Combined Total */}
        <div className="card-base bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Total Riders + Pillion
              </p>
              <p className="text-2xl font-bold text-primary mt-1">{totalRiders}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(`/club/riders?filter=all`)}
              className="cursor-pointer"
            >
              View All
            </Button>
          </div>
        </div>

        {/* Your Club Link */}
        <div className="card-base space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase">
            Your Club Link
          </p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={selectedEvent.registrationLink}
              readOnly
              className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded-lg"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyLink}
              className="flex items-center gap-1"
            >
              <Copy className="w-4 h-4" />
              Copy
            </Button>
            <Button
              size="sm"
              onClick={handleShareLink}
              className="flex items-center gap-1"
            >
              <Share2 className="w-4 h-4" />
              Share
            </Button>
          </div>
        </div>

        {/* Link Performance */}
        <div className="card-base space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase">
            Link Performance
          </p>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-lg font-bold text-blue-600">{linkClicks}</p>
              <p className="text-xs text-muted-foreground">Clicks</p>
            </div>
            <div>
              <p className="text-lg font-bold text-green-600">{selectedEvent.totalRegistered}</p>
              <p className="text-xs text-muted-foreground">Registrations</p>
            </div>
            <div>
              <p className="text-lg font-bold text-purple-600">{conversionRate}%</p>
              <p className="text-xs text-muted-foreground">Conv. Rate</p>
            </div>
          </div>
        </div>

        {/* Last Activity with Date Filter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-muted-foreground uppercase">
              Last Activity
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(`/club/view-all-activity`)}
              className="text-xs text-primary h-auto p-0"
            >
              View All
            </Button>
          </div>

          {/* Date Filter Tabs */}
          <div className="flex gap-1 overflow-x-auto pb-2">
            {[
              { value: 'today', label: 'Today' },
              { value: 'yesterday', label: 'Yesterday' },
              { value: '7days', label: 'Last 7d' },
              { value: '30days', label: 'Last 30d' },
            ].map((filter) => (
              <Button
                key={filter.value}
                variant={activityFilter === filter.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActivityFilter(filter.value)}
                className="whitespace-nowrap text-xs"
              >
                {filter.label}
              </Button>
            ))}
          </div>

          {/* Activity List */}
          <div className="space-y-2">
            {filteredActivity.slice(0, 5).map((activity) => (
              <div
                key={activity.id}
                className={`card-base border ${getActivityColor(activity.type)} p-3`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      {activity.rider}{' '}
                      <span className="text-xs text-muted-foreground">
                        {getActivityLabel(activity.type)}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Event Info Slider Modal */}
      <Sheet open={showEventInfo} onOpenChange={setShowEventInfo}>
        <SheetContent side="bottom" className="rounded-t-2xl">
          <SheetHeader className="mb-4">
            <div className="flex items-center justify-between">
              <SheetTitle>Event Details</SheetTitle>
              <button
                onClick={() => setShowEventInfo(false)}
                className="p-1 hover:bg-secondary rounded transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </SheetHeader>

          <div className="space-y-4">
            {/* Event Name */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Event Name
              </p>
              <p className="text-lg font-bold text-foreground mt-1">{selectedEvent.name}</p>
            </div>

            {/* Venue */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Venue
              </p>
              <p className="text-sm text-foreground mt-1">
                {selectedEvent.venue || 'Mumbai Racecourse, Mumbai'}
              </p>
            </div>

            {/* Meetup Point */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Meetup Point
              </p>
              <p className="text-sm text-foreground mt-1">
                {selectedEvent.meetupPoint || 'Bandra Bandstand, Mumbai'}
              </p>
            </div>

            {/* Meetup Time */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Meetup Time
              </p>
              <p className="text-sm text-foreground mt-1">
                {selectedEvent.meetupTime ? new Date(`2026-01-01T${selectedEvent.meetupTime}`).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : '07:00 AM'}
              </p>
            </div>

            {/* Event Date */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Event Date
              </p>
              <p className="text-sm text-foreground mt-1">
                {selectedEvent.startDate === selectedEvent.endDate
                  ? new Date(selectedEvent.startDate || '2026-04-15').toLocaleDateString('en-IN', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })
                  : `${new Date(selectedEvent.startDate || '2026-04-15').toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })} - ${new Date(selectedEvent.endDate || '2026-04-15').toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}`}
              </p>
            </div>

            {/* Venue Start Time */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Venue Start Time
              </p>
              <p className="text-sm text-foreground mt-1">
                {selectedEvent.venueStartTime ? new Date(`2026-01-01T${selectedEvent.venueStartTime}`).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : '08:00 AM'}
              </p>
            </div>

            {/* Event Description */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                About This Event
              </p>
              <p className="text-sm text-foreground mt-1 leading-relaxed">
                {selectedEvent.description ||
                  'Join us for an exciting motorcycle rally featuring thrilling rides, food stalls, live music, and amazing prizes. This is a perfect opportunity to connect with fellow motorcycle enthusiasts and celebrate the passion for riding.'}
              </p>
            </div>

            {/* Important Notes */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-yellow-900 uppercase">
                Important Notes
              </p>
              <ul className="text-xs text-yellow-800 mt-2 space-y-1 list-disc list-inside">
                <li>Helmets are mandatory</li>
                <li>Valid driving license required</li>
                <li>Arrive 30 minutes before rally start</li>
                <li>Bring your registration confirmation</li>
              </ul>
            </div>

            <Button
              onClick={() => setShowEventInfo(false)}
              className="w-full mt-4"
            >
              Close
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </ClubLayout>
  );
}
