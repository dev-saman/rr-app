import { useLocation, useRoute } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { dummyEvents, dummyRiders, dummyClub } from '@/lib/dummyData';
import {
  Share2,
  Copy,
  QrCode,
  Users,
  Send,
  MessageSquare,
  Activity,
} from 'lucide-react';
import { toast } from 'sonner';

export default function EventDetailsCommandCenter() {
  const [, navigate] = useLocation();
  const [, params] = useRoute('/club/events/:eventId');
  const { selectedEvent } = useEventContext();

  const eventId = params?.eventId || selectedEvent?.id;
  const event = dummyEvents.find((e) => e.id === eventId) || selectedEvent;

  if (!event) {
    return (
      <ClubLayout>
        <Header title="Event Details" />
        <div className="px-4 py-8 text-center">
          <p className="text-muted-foreground">Event not found</p>
        </div>
      </ClubLayout>
    );
  }

  const eventRiders = dummyRiders.filter((r) => r.eventId === event.id);
  const handleCopyLink = () => {
    navigator.clipboard.writeText(event.registrationLink);
    toast.success('Link copied to clipboard!');
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Event Registration',
        text: `Register for ${event.name}`,
        url: event.registrationLink,
      });
    } else {
      handleCopyLink();
    }
  };

  return (
    <ClubLayout>
      <Header title="Event Details" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* SECTION 1: EVENT HEADER (STRONG) */}
        <div className="card-base border-2 border-primary bg-gradient-to-r from-blue-50 to-blue-100 space-y-3">
          {/* Banner placeholder */}
          <div className="w-full h-32 bg-blue-200 rounded flex items-center justify-center text-sm text-muted-foreground">
            Event Banner
          </div>

          {/* Event Title & Meta */}
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-foreground">{event.name}</h2>
            <p className="text-xs text-muted-foreground">
              {new Date(event.startDate || event.date || '').toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
              })}{' '}
              • {event.city}
            </p>
          </div>

          {/* Status & Riders */}
          <div className="flex items-center justify-between py-2 border-t border-blue-200">
            <div>
              <p className="text-xs font-semibold text-blue-700">
                Status: {event.status === 'active' ? '🔴 Active' : 'Upcoming'}
              </p>
              <p className="text-xs text-muted-foreground">
                {event.totalRegistered} Riders • {event.checkedIn} Checked-in
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              onClick={handleShareLink}
              size="sm"
              className="flex-1"
            >
              <Share2 className="w-3 h-3 mr-1" />
              Share Link
            </Button>
            <Button
              onClick={() => navigate('/club/send-invite')}
              size="sm"
              className="flex-1"
            >
              <Send className="w-3 h-3 mr-1" />
              Invite Riders
            </Button>
          </div>
        </div>

        {/* SECTION 2: LIVE PERFORMANCE */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-foreground uppercase">Today</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="card-base bg-green-50 border-green-200 text-center space-y-1">
              <p className="text-lg font-bold text-green-600">+34</p>
              <p className="text-xs text-muted-foreground">Registrations</p>
            </div>
            <div className="card-base bg-blue-50 border-blue-200 text-center space-y-1">
              <p className="text-lg font-bold text-blue-600">72%</p>
              <p className="text-xs text-muted-foreground">Conversion</p>
            </div>
          </div>

          <p className="text-xs font-bold text-foreground uppercase pt-2">Live Status</p>
          <div className="grid grid-cols-3 gap-2">
            <div className="card-base text-center space-y-1">
              <p className="text-lg font-bold text-primary">{event.totalRegistered}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
            <div className="card-base text-center space-y-1">
              <p className="text-lg font-bold text-green-600">{event.checkedIn}</p>
              <p className="text-xs text-muted-foreground">Checked-in</p>
            </div>
            <div className="card-base text-center space-y-1">
              <p className="text-lg font-bold text-yellow-600">{event.pending}</p>
              <p className="text-xs text-muted-foreground">Pending</p>
            </div>
          </div>
        </div>

        {/* SECTION 3: YOUR CLUB LINK */}
        <div className="card-base border-2 border-primary space-y-2 bg-blue-50">
          <p className="text-xs font-bold text-foreground">Your Club Link</p>
          <div className="bg-white p-2 rounded border border-border">
            <p className="text-xs font-mono text-primary truncate">
              {event.registrationLink}
            </p>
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
              onClick={handleShareLink}
              size="sm"
              variant="outline"
              className="flex-1"
            >
              <Share2 className="w-3 h-3 mr-1" />
              Share
            </Button>
            <Button
              onClick={() => navigate('/club/send-invite')}
              size="sm"
              className="flex-1"
            >
              <Send className="w-3 h-3 mr-1" />
              Invite
            </Button>
          </div>
        </div>

        {/* SECTION 4: LINK PERFORMANCE */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-foreground uppercase">Link Performance</p>
          <div className="grid grid-cols-3 gap-2">
            <div className="card-base text-center space-y-1">
              <p className="text-lg font-bold text-primary">142</p>
              <p className="text-xs text-muted-foreground">Clicks</p>
            </div>
            <div className="card-base text-center space-y-1">
              <p className="text-lg font-bold text-green-600">941</p>
              <p className="text-xs text-muted-foreground">Registrations</p>
            </div>
            <div className="card-base text-center space-y-1">
              <p className="text-lg font-bold text-blue-600">66%</p>
              <p className="text-xs text-muted-foreground">Conv. Rate</p>
            </div>
          </div>
        </div>

        {/* SECTION 5: QUICK ACTIONS (POWERFUL) */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-foreground uppercase">Quick Actions</p>
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={() => navigate('/club/scanner')}
              variant="outline"
              className="flex flex-col items-center gap-1 h-auto py-3"
            >
              <QrCode className="w-5 h-5" />
              <span className="text-xs">Scan QR</span>
            </Button>
            <Button
              onClick={() => navigate('/club/riders')}
              variant="outline"
              className="flex flex-col items-center gap-1 h-auto py-3"
            >
              <Users className="w-5 h-5" />
              <span className="text-xs">View Riders</span>
            </Button>
            <Button
              onClick={() => navigate('/club/send-invite')}
              variant="outline"
              className="flex flex-col items-center gap-1 h-auto py-3"
            >
              <Send className="w-5 h-5" />
              <span className="text-xs">Send Invite</span>
            </Button>
            <Button
              onClick={() => navigate('/club/templates')}
              variant="outline"
              className="flex flex-col items-center gap-1 h-auto py-3"
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-xs">Templates</span>
            </Button>
          </div>
        </div>

        {/* SECTION 6: RECENT ACTIVITY (MIXED) */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            <p className="text-xs font-bold text-foreground">Recent Activity</p>
          </div>
          <div className="space-y-2">
            <div className="card-base p-2 text-xs space-y-0.5">
              <p className="font-medium text-foreground">Dev checked-in</p>
              <p className="text-muted-foreground">2 mins ago</p>
            </div>
            <div className="card-base p-2 text-xs space-y-0.5">
              <p className="font-medium text-foreground">Harshita registered</p>
              <p className="text-muted-foreground">5 mins ago</p>
            </div>
            <div className="card-base p-2 text-xs space-y-0.5">
              <p className="font-medium text-foreground">Nilesh pending</p>
              <p className="text-muted-foreground">10 mins ago</p>
            </div>
          </div>
        </div>

        {/* SECTION 7: COMMUNICATION SUMMARY (NEW) */}
        <div className="card-base border-2 border-purple-200 bg-purple-50 space-y-2">
          <p className="text-xs font-bold text-foreground">Messages Sent</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="text-center">
              <p className="text-lg font-bold text-purple-600">350</p>
              <p className="text-xs text-muted-foreground">WhatsApp</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-purple-600">120</p>
              <p className="text-xs text-muted-foreground">Email</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Last sent: 10 mins ago</p>
        </div>

        {/* CTA: View All Riders */}
        <Button
          onClick={() => navigate('/club/riders')}
          className="w-full"
          variant="outline"
        >
          <Users className="w-4 h-4 mr-2" />
          View All Riders ({eventRiders.length})
        </Button>
      </div>
    </ClubLayout>
  );
}
