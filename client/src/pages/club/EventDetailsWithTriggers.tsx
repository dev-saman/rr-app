import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { Copy, Share2, QrCode, Users, MessageSquare, BarChart3, Send, Download, MessageCircle, CreditCard, Info, X, Search } from 'lucide-react';
import { dummyRiders } from '@/lib/dummyData';
import { toast } from 'sonner';
import { dummyEvents } from '@/lib/dummyData';

export default function EventDetailsWithTriggers() {
  const [location, navigate] = useLocation();
  const { selectedEvent: contextEvent } = useEventContext();
  // Extract eventId from URL path
  const eventId = location.split('/').pop();
  const selectedEvent = eventId ? dummyEvents.find((e) => e.id === eventId) : contextEvent;
  const [whatsappEnabled, setWhatsappEnabled] = useState(selectedEvent?.whatsappEnabled || false);
  const [showEventInfo, setShowEventInfo] = useState(false);
  const [paymentFilter, setPaymentFilter] = useState<'all' | 'paid' | 'partial' | 'pending'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  if (!selectedEvent) return null;

  // Check if event is created by Riders Rally
  const isRidersRallyEvent = selectedEvent?.createdByUs === true;

  // Calculate rider/pillion metrics for Riders Rally events
  const riderMetrics = useMemo(() => {
    const eventRiders = dummyRiders.filter((r) => r.eventId === selectedEvent?.id);
    const totalRiders = eventRiders.length;
    const totalPillion = eventRiders.filter((r) => r.isPillion).length;
    const totalRidersOnly = totalRiders - totalPillion;
    const checkedInCount = eventRiders.filter((r) => r.status === 'checked_in').length;
    const pendingCount = eventRiders.filter((r) => r.status === 'pending').length;
    return { totalRiders, totalPillion, totalRidersOnly, checkedInCount, pendingCount };
  }, [selectedEvent?.id]);

  // Sample data
  const registeredCount = selectedEvent?.totalRegistered || 941;
  const checkedInCount = isRidersRallyEvent ? riderMetrics.checkedInCount : (selectedEvent?.checkedIn || 0);
  const pendingCount = isRidersRallyEvent ? riderMetrics.pendingCount : (selectedEvent?.pending || 450);
  const clicksOnLink = 1200;
  const registrationsFromLink = 380;

  const handleCopyLink = () => {
    const link = selectedEvent?.registrationLink || 'https://riders-rally.com/event';
    navigator.clipboard.writeText(link);
    toast.success('Link copied to clipboard');
  };

  const handleSendInvite = () => {
    navigate(`/club/bulk-invite-step1-rider-selection/${selectedEvent?.id}`);
  };

  const handleSendReminder = () => {
    navigate('/club/bulk-invite-step2-template');
  };

  // Calculate payment status counts for paid events
  const paymentStats = useMemo(() => {
    if (selectedEvent?.eventType !== 'paid') {
      return { paid: 0, partial: 0, pending: 0, total: 0 };
    }

    const eventRiders = dummyRiders.filter((r) => r.eventId === selectedEvent.id);
    const paid = eventRiders.filter((r) => r.paymentRecord?.paymentStatus === 'paid').length;
    const partial = eventRiders.filter((r) => r.paymentRecord?.paymentStatus === 'partial').length;
    const pending = eventRiders.filter((r) => r.paymentRecord?.paymentStatus === 'pending').length;

    return { paid, partial, pending, total: eventRiders.length };
  }, [selectedEvent]);

  const handlePaymentFilterClick = (status: 'paid' | 'partial' | 'pending') => {
    setPaymentFilter(status);
    navigate(`/club/event-payments/${selectedEvent?.id}?paymentFilter=${status}`);
  };

  // Get latest riders for Riders Rally events
  const latestRiders = useMemo(() => {
    const eventRiders = dummyRiders.filter((r) => r.eventId === selectedEvent?.id);
    // Sort by registeredAt date (newest first)
    return eventRiders.sort((a, b) => {
      const dateA = new Date(a.registeredAt).getTime();
      const dateB = new Date(b.registeredAt).getTime();
      return dateB - dateA;
    });
  }, [selectedEvent?.id]);

  // Filter riders based on search term
  const filteredRiders = useMemo(() => {
    if (!searchTerm) return latestRiders.slice(0, 5); // Show top 5 latest by default
    return latestRiders.filter((r) =>
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.phone.includes(searchTerm) ||
      r.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [latestRiders, searchTerm]);

  // Helper function to format time ago
  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <ClubLayout>
      {/* Custom Header with Event Name, Info Icon and Scan QR */}
      <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-background">
        <h1 className="text-lg font-semibold text-foreground">{selectedEvent?.name}</h1>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => setShowEventInfo(!showEventInfo)}
            variant="ghost"
            size="sm"
            className="p-2 h-auto"
            title="Event Information"
          >
            <Info className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button
            onClick={() => toast.success('QR code scanner opened')}
            size="sm"
            className="gap-2"
          >
            <QrCode className="w-4 h-4" />
            Scan QR
          </Button>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Event Info Slider Modal */}
        {showEventInfo && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
            <div className="bg-background w-full rounded-t-lg p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Event Information</h2>
                <Button
                  onClick={() => setShowEventInfo(false)}
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground p-1 h-auto"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Date & Time</p>
                  <p className="text-foreground">{selectedEvent?.date} at {selectedEvent?.time}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Venue</p>
                  <p className="text-foreground">{selectedEvent?.venue}, {selectedEvent?.city}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">Description</p>
                  <p className="text-foreground">{selectedEvent?.description}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QR Distribution Section - Only for Club Events */}
        {!isRidersRallyEvent && (
          <div className="card-base space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-heading text-sm font-semibold text-foreground">
                QR Distribution
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Send via WhatsApp</span>
                <button
                  onClick={() => setWhatsappEnabled(!whatsappEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    whatsappEnabled ? 'bg-primary' : 'bg-secondary'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      whatsappEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* QR Stats Card */}
            <div className="card-base bg-blue-50 border-blue-200 space-y-3">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">
                  {registeredCount} registered
                </p>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>QR sent to</span>
                    <span className="font-semibold text-green-600">{selectedEvent?.qrSentCount || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>QR not sent to</span>
                    <span className="font-semibold text-yellow-600">{selectedEvent?.qrNotSentCount || 0}</span>
                  </div>
                </div>
              </div>

              {whatsappEnabled && (
                <>
                  <Button
                    onClick={() => toast.success('Sending QR codes via WhatsApp...')}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    size="sm"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send QR Now
                  </Button>

                  {selectedEvent?.whatsappFailedCount && selectedEvent?.whatsappFailedCount > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded p-2 space-y-2">
                      <p className="text-xs text-red-700 font-semibold">
                        WhatsApp failed for {selectedEvent?.whatsappFailedCount}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => navigate(`/club/failed-qr/${selectedEvent?.id}`)}
                          variant="outline"
                          size="sm"
                          className="text-xs flex-1"
                        >
                          View Failed List
                        </Button>
                        <Button
                          onClick={() => toast.success('Retrying failed WhatsApp messages...')}
                          variant="outline"
                          size="sm"
                          className="text-xs flex-1"
                        >
                          Retry
                        </Button>
                      </div>
                    </div>
                  )}


                </>
              )}
            </div>
          </div>
        )}

        {/* Event Metrics for Riders Rally Events */}
        {isRidersRallyEvent && (
          <div className="space-y-3">
            <p className="text-xs font-bold text-foreground uppercase">Event Metrics</p>
            <div className="grid grid-cols-4 gap-2">
              <div className="card-base text-center space-y-1">
                <p className="text-2xl font-bold text-primary">{riderMetrics.totalRidersOnly}</p>
                <p className="text-xs text-muted-foreground">Riders</p>
              </div>
              <div className="card-base text-center space-y-1">
                <p className="text-2xl font-bold text-blue-600">{riderMetrics.totalPillion}</p>
                <p className="text-xs text-muted-foreground">Pillion</p>
              </div>
              <div className="card-base text-center space-y-1">
                <p className="text-2xl font-bold text-green-600">{riderMetrics.checkedInCount}</p>
                <p className="text-xs text-muted-foreground">Checked</p>
              </div>
              <div className="card-base text-center space-y-1">
                <p className="text-2xl font-bold text-orange-600">{riderMetrics.pendingCount}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>

            {/* Total Riders + Pillion Card */}
            <div className="card-base bg-blue-50 border-blue-200 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase">Total Riders + Pillion</p>
              <div className="flex items-center justify-between">
                <p className="text-3xl font-bold text-primary">{riderMetrics.totalRiders}</p>
                <Button
                  onClick={() => navigate('/club/riders')}
                  variant="ghost"
                  size="sm"
                  className="text-xs text-primary h-auto p-0"
                >
                  View All
                </Button>
              </div>
            </div>

            {/* Latest Riders Section */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-foreground uppercase">Latest Riders</p>

              {/* Search Box */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search riders by name, phone, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Riders List */}
              <div className="space-y-2">
                {filteredRiders.length > 0 ? (
                  filteredRiders.map((rider) => {
                    const registeredDate = new Date(rider.registeredAt);
                    const timeAgo = getTimeAgo(registeredDate);
                    const statusColor = rider.status === 'checked_in' ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200';
                    const statusLabel = rider.status === 'checked_in' ? 'Checked In' : 'Pending';

                    return (
                      <div key={rider.id} className={`card-base border ${statusColor} space-y-1`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-foreground">{rider.name}</p>
                            <p className="text-xs text-muted-foreground">{rider.isPillion ? 'Pillion' : 'Rider'}</p>
                          </div>
                          <span className="text-xs font-semibold px-2 py-1 rounded bg-background text-foreground">
                            {statusLabel}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">{rider.phone} • {timeAgo}</p>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground">No riders found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Payment Status Widget - Only for Paid Events (Club Events) */}
        {selectedEvent?.eventType === 'paid' && !isRidersRallyEvent && (
          <div className="space-y-2">
            <p className="text-xs font-bold text-foreground uppercase">Payment Status</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handlePaymentFilterClick('paid')}
                className="card-base text-center space-y-1 hover:bg-green-50 transition-colors cursor-pointer"
              >
                <p className="text-2xl font-bold text-green-600">{paymentStats.paid}</p>
                <p className="text-xs text-muted-foreground">Paid</p>
              </button>
              <button
                onClick={() => handlePaymentFilterClick('partial')}
                className="card-base text-center space-y-1 hover:bg-yellow-50 transition-colors cursor-pointer"
              >
                <p className="text-2xl font-bold text-yellow-600">{paymentStats.partial}</p>
                <p className="text-xs text-muted-foreground">Partial</p>
              </button>
              <button
                onClick={() => handlePaymentFilterClick('pending')}
                className="card-base text-center space-y-1 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <p className="text-2xl font-bold text-red-600">{paymentStats.pending}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </button>
            </div>
            <Button
              onClick={() => navigate(`/club/event-payments/${selectedEvent?.id}`)}
              variant="outline"
              className="w-full"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              View All Payments
            </Button>
          </div>
        )}

        {/* Event Metrics - Only for Club Events */}
        {!isRidersRallyEvent && (
          <div className="space-y-3">
            <p className="text-xs font-bold text-foreground uppercase">Event Metrics</p>
            <div className="grid grid-cols-4 gap-2">
              <div className="card-base text-center space-y-1">
                <p className="text-2xl font-bold text-primary">{registeredCount}</p>
                <p className="text-xs text-muted-foreground">Riders</p>
              </div>
              <div className="card-base text-center space-y-1">
                <p className="text-2xl font-bold text-blue-600">0</p>
                <p className="text-xs text-muted-foreground">Pillion</p>
              </div>
              <div className="card-base text-center space-y-1">
                <p className="text-2xl font-bold text-green-600">{checkedInCount}</p>
                <p className="text-xs text-muted-foreground">Checked</p>
              </div>
              <div className="card-base text-center space-y-1">
                <p className="text-2xl font-bold text-orange-600">{pendingCount}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>

            {/* Total Riders + Pillion Card */}
            <div className="card-base border-2 border-primary/20 space-y-2">
              <p className="text-xs font-bold text-muted-foreground uppercase">Total Riders + Pillion</p>
              <div className="flex items-center justify-between">
                <p className="text-3xl font-bold text-primary">{registeredCount}</p>
              </div>
            </div>
          </div>
        )}

        {/* Your Club Link Section - Only for Club Events */}
        {!isRidersRallyEvent && (
          <>
            <div className="card-base border-2 border-primary space-y-2">
              <p className="text-xs font-bold text-foreground">Your Club Link</p>
              <div className="bg-gray-50 p-2 rounded text-xs font-mono text-muted-foreground truncate">
                {selectedEvent?.registrationLink || 'https://riders-rally.com/event'}
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleCopyLink}
                  size="sm"
                  variant="outline"
                  className="flex-1"
                >
                  <Copy className="w-3 h-3 mr-1" />
                  Copy
                </Button>
                <Button
                  onClick={() => toast.success('Link shared')}
                  size="sm"
                  variant="outline"
                  className="flex-1"
                >
                  <Share2 className="w-3 h-3 mr-1" />
                  Share
                </Button>
              </div>
            </div>

            {/* Send Invite Button */}
            <Button
              onClick={handleSendInvite}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Send Invite
            </Button>
          </>
        )}

        {/* Latest Riders Section - Only for Club Events */}
        {!isRidersRallyEvent && (
          <div className="space-y-3">
            <p className="text-xs font-bold text-foreground uppercase">Latest Riders</p>

            {/* Search Box */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search riders by name, phone, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Riders List */}
            <div className="space-y-2">
              {filteredRiders.length > 0 ? (
                filteredRiders.map((rider) => {
                  const registeredDate = new Date(rider.registeredAt);
                  const timeAgo = getTimeAgo(registeredDate);
                  const statusColor = rider.status === 'checked_in' ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200';
                  const statusLabel = rider.status === 'checked_in' ? 'Checked In' : 'Pending';
                  
                  // Get payment status for paid events
                  const paymentStatus = selectedEvent?.eventType === 'paid' ? rider.paymentRecord?.paymentStatus : null;
                  const paymentLabel = paymentStatus === 'paid' ? 'Paid' : paymentStatus === 'partial' ? 'Partial Paid' : paymentStatus === 'pending' ? 'Pending' : null;
                  const paymentColor = paymentStatus === 'paid' ? 'text-green-600' : paymentStatus === 'partial' ? 'text-yellow-600' : paymentStatus === 'pending' ? 'text-red-600' : '';

                  return (
                    <div key={rider.id} className={`card-base border ${statusColor} space-y-1`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{rider.name}</p>
                          <p className="text-xs text-muted-foreground">{rider.isPillion ? 'Pillion' : 'Rider'}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-xs font-semibold px-2 py-1 rounded bg-background text-foreground">
                            {statusLabel}
                          </span>
                          {paymentLabel && (
                            <span className={`text-xs font-semibold ${paymentColor}`}>
                              {paymentLabel}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{rider.phone} • {timeAgo}</p>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-4">
                  <p className="text-sm text-muted-foreground">No riders found</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </ClubLayout>
  );
}
