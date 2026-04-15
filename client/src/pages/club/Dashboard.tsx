import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { KPICard } from '@/components/KPICard';
import { StatusBadge } from '@/components/StatusBadge';
import { dummyClub, dummyEvents, dummyRiders } from '@/lib/dummyData';
import {
  Share2,
  Copy,
  QrCode,
  Users,
  Zap,
  Activity,
} from 'lucide-react';
import { toast } from 'sonner';

export default function ClubDashboard() {
  const [, navigate] = useLocation();
  const activeEvent = dummyEvents[0]; // Spirit of Unity 3.0
  const eventRiders = dummyRiders.filter((r) => r.eventId === activeEvent.id);

  const conversionRate = activeEvent.conversionRate || 72;
  const todayRegistrations = activeEvent.todayRegistrations || 34;
  const linkClicks = activeEvent.linkClicks || 142;
  const lastActivity = activeEvent.lastActivity || 'Dev checked-in 2 mins ago';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(activeEvent.registrationLink);
    toast.success('Link copied to clipboard!');
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Event Registration',
        text: `Register for ${activeEvent.name}`,
        url: activeEvent.registrationLink,
      });
    } else {
      handleCopyLink();
    }
  };

  return (
    <ClubLayout>
      <Header
        title="Admin Dashboard"
        rightAction={
          <div className="text-right">
            <div className="text-sm font-semibold text-primary">
              ₹{dummyClub.walletBalance}
            </div>
            <div className="text-xs text-muted-foreground">Wallet</div>
          </div>
        }
      />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Active Event Header */}
        <div className="card-base bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200 space-y-2">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-heading text-lg font-bold text-foreground">
                {activeEvent.name}
              </h2>
              <p className="text-xs text-muted-foreground">
                {new Date(activeEvent.startDate || activeEvent.date || '2026-04-15').toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
            </div>
            <StatusBadge status="checked_in" />
          </div>
        </div>

        {/* TODAY'S PERFORMANCE - Event Ownership Feel */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Today's Performance
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div className="card-base space-y-1 bg-green-50 border-green-200">
              <p className="text-2xl font-bold text-green-600">
                +{todayRegistrations}
              </p>
              <p className="text-xs text-muted-foreground">New Registrations</p>
            </div>
            <div className="card-base space-y-1 bg-blue-50 border-blue-200">
              <p className="text-2xl font-bold text-blue-600">
                {conversionRate}%
              </p>
              <p className="text-xs text-muted-foreground">Conversion Rate</p>
            </div>
          </div>
        </div>

        {/* REGISTRATION LINK SECTION - PROMINENT */}
        <div className="card-base border-2 border-primary space-y-2 bg-blue-50">
          <div className="flex items-center gap-2">
            <QrCode className="w-4 h-4 text-primary" />
            <p className="text-xs font-semibold text-foreground">Your Club Link</p>
          </div>
          <div className="bg-white p-2 rounded border border-border">
            <p className="text-xs font-mono text-primary truncate">
              {activeEvent.registrationLink}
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
              className="flex-1"
            >
              <Share2 className="w-3 h-3 mr-1" />
              Share
            </Button>
          </div>
        </div>

        {/* LINK ANALYTICS */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Link Performance
          </p>
          <div className="grid grid-cols-3 gap-2">
            <div className="card-base text-center space-y-1">
              <p className="text-lg font-bold text-primary">{linkClicks}</p>
              <p className="text-xs text-muted-foreground">Clicks</p>
            </div>
            <div className="card-base text-center space-y-1">
              <p className="text-lg font-bold text-green-600">
                {activeEvent.totalRegistered}
              </p>
              <p className="text-xs text-muted-foreground">Registrations</p>
            </div>
            <div className="card-base text-center space-y-1">
              <p className="text-lg font-bold text-blue-600">
                {linkClicks > 0
                  ? Math.round((activeEvent.totalRegistered / linkClicks) * 100)
                  : 0}
                %
              </p>
              <p className="text-xs text-muted-foreground">Conv. Rate</p>
            </div>
          </div>
        </div>

        {/* MAIN KPI CARDS */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Event Metrics
          </p>
          <div className="grid grid-cols-3 gap-2">
            <KPICard
              value={activeEvent.totalRegistered}
              label="Total Riders"
              color="blue"
            />
            <KPICard
              value={activeEvent.checkedIn}
              label="Checked-in"
              color="green"
            />
            <KPICard
              value={activeEvent.pending}
              label="Pending"
              color="yellow"
            />
          </div>
        </div>

        {/* LIVE ACTIVITY FEED */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            <p className="text-xs font-semibold text-foreground">Last Activity</p>
          </div>
          <div className="card-base bg-green-50 border-green-200 space-y-1">
            <p className="text-sm font-medium text-foreground">{lastActivity}</p>
            <p className="text-xs text-muted-foreground">
              {new Date().toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Quick Actions
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={() => navigate('/club/riders')}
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
              <span className="text-xs">Riders List</span>
            </Button>
            <Button
              onClick={() => navigate('/club/create-event-step1')}
              variant="outline"
              className="flex flex-col items-center gap-1 h-auto py-3"
            >
              <Zap className="w-5 h-5" />
              <span className="text-xs">New Event</span>
            </Button>
            <Button
              onClick={() => navigate('/club/wallet')}
              variant="outline"
              className="flex flex-col items-center gap-1 h-auto py-3"
            >
              <Share2 className="w-5 h-5" />
              <span className="text-xs">Wallet</span>
            </Button>
          </div>
        </div>

        {/* RECENT RIDERS */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Recent Check-ins
          </p>
          <div className="space-y-2">
            {eventRiders.slice(0, 3).map((rider) => (
              <div key={rider.id} className="card-base flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">{rider.name}</p>
                  <p className="text-xs text-muted-foreground">{rider.qrId}</p>
                </div>
                <StatusBadge status={rider.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </ClubLayout>
  );
}
