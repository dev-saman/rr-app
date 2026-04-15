import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { KPICard } from '@/components/KPICard';
import { Button } from '@/components/ui/button';
import { Share2, Users, Copy, Send, Download, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { dummyEvents } from '@/lib/dummyData';

export default function ClubEventDetails() {
  const [location, navigate] = useLocation();
  const eventId = location.split('/').pop();
  const event = dummyEvents.find((e) => e.id === eventId);

  if (!event) {
    return (
      <ClubLayout>
        <Header title="Event Not Found" showBack />
        <div className="px-4 py-8 text-center">
          <p className="text-muted-foreground">This event could not be found.</p>
          <Button onClick={() => navigate('/club/events')} className="mt-4">
            Back to Events
          </Button>
        </div>
      </ClubLayout>
    );
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(event.registrationLink);
    toast.success('Registration link copied!');
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: event.name,
        text: `Join ${event.name}!`,
        url: event.registrationLink,
      });
    } else {
      toast.success('Share link copied to clipboard!');
    }
  };

  const [whatsappEnabled, setWhatsappEnabled] = useState(event.whatsappEnabled || false);

  const handleSendQRNow = () => {
    toast.success('Sending QR codes via WhatsApp...');
  };

  const handleRetryFailed = () => {
    toast.success('Retrying failed WhatsApp messages...');
  };

  return (
    <ClubLayout>
      <Header title={event.name} showBack />

      <div className="px-4 py-4 space-y-6">
        {/* Event Banner */}
        {event.banner && (
          <div className="w-full h-48 bg-secondary rounded-lg overflow-hidden">
            <img
              src={event.banner}
              alt={event.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Event Info */}
        <div className="card-base space-y-3">
          <div>
            <p className="text-xs text-muted-foreground">Event Date</p>
            <p className="text-sm font-semibold text-foreground">
              {event.startDate === event.endDate
                ? new Date(event.startDate || event.date || '2026-04-15').toLocaleDateString('en-IN', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })
                : `${new Date(event.startDate || '2026-04-15').toLocaleDateString('en-IN', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                  })} - ${new Date(event.endDate || '2026-04-15').toLocaleDateString('en-IN', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}`}{' '}
              at {event.venueStartTime || event.time}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Venue</p>
            <p className="text-sm font-semibold text-foreground">
              {event.venue}, {event.city}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Description</p>
            <p className="text-sm text-foreground">{event.description}</p>
          </div>
        </div>

        {/* QR Distribution Section - Only for Club-Created Events */}
        {event.createdBy === 'club' && (
          <div className="space-y-2">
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
                  {event.totalRegistered} registered
                </p>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>QR sent to</span>
                    <span className="font-semibold text-green-600">{event.qrSentCount || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>QR not sent to</span>
                    <span className="font-semibold text-yellow-600">{event.qrNotSentCount || 0}</span>
                  </div>
                </div>
              </div>

              {whatsappEnabled && (
                <>
                  <Button
                    onClick={handleSendQRNow}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    size="sm"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send QR Now
                  </Button>

                  {event.whatsappFailedCount && event.whatsappFailedCount > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded p-2 space-y-2">
                      <p className="text-xs text-red-700 font-semibold">
                        WhatsApp failed for {event.whatsappFailedCount}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => toast.success('Viewing failed list...')}
                          variant="outline"
                          size="sm"
                          className="text-xs flex-1"
                        >
                          View Failed List
                        </Button>
                        <Button
                          onClick={handleRetryFailed}
                          variant="outline"
                          size="sm"
                          className="text-xs flex-1"
                        >
                          Retry
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      onClick={() => toast.success('Downloading QR codes...')}
                      variant="outline"
                      size="sm"
                      className="text-xs"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                    <Button
                      onClick={() => toast.success('Sharing QR codes...')}
                      variant="outline"
                      size="sm"
                      className="text-xs"
                    >
                      <MessageCircle className="w-3 h-3 mr-1" />
                      Share
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="space-y-2">
          <h3 className="text-heading text-sm font-semibold text-foreground">
            Registration Stats
          </h3>
          <div className="grid grid-cols-3 gap-2">
            <KPICard
              label="Registered"
              value={event.totalRegistered}
              color="blue"
            />
            <KPICard
              label="Checked-in"
              value={event.checkedIn}
              color="green"
            />
            <KPICard
              label="Pending"
              value={event.pending}
              color="yellow"
            />
          </div>
        </div>

        {/* Registration Link */}
        <div className="space-y-2">
          <h3 className="text-heading text-sm font-semibold text-foreground">
            Registration Link
          </h3>
          <div className="card-base space-y-2">
            <div className="bg-secondary p-3 rounded border border-border">
              <p className="text-xs font-mono text-muted-foreground truncate">
                {event.registrationLink}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={handleCopyLink}
                variant="outline"
                size="sm"
                className="w-full"
              >
                <Copy className="w-4 h-4 mr-1" />
                Copy
              </Button>
              <Button
                onClick={handleShareLink}
                size="sm"
                className="w-full"
              >
                <Share2 className="w-4 h-4 mr-1" />
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Riders Button */}
        <Button
          onClick={() => navigate('/club/riders')}
          variant="outline"
          className="w-full justify-start"
        >
          <Users className="w-4 h-4 mr-2" />
          View All Riders
        </Button>
      </div>
    </ClubLayout>
  );
}
