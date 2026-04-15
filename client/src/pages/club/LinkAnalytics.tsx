import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { dummyEvents } from '@/lib/dummyData';
import { Copy, Share2, TrendingUp, Eye, Users, Target } from 'lucide-react';
import { toast } from 'sonner';

export default function LinkAnalytics() {
  const [, navigate] = useLocation();
  const activeEvent = dummyEvents[0];

  const linkClicks = activeEvent.linkClicks || 142;
  const registrations = activeEvent.totalRegistered;
  const conversionRate = activeEvent.conversionRate || 72;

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
      <Header title="Link Analytics" showBack />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Event Context */}
        <div className="card-base bg-blue-50 border-blue-200 space-y-1">
          <p className="text-xs text-muted-foreground">Active Event</p>
          <p className="text-sm font-semibold text-foreground">{activeEvent.name}</p>
        </div>

        {/* Your Link Section */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Your Club Link
          </p>
          <div className="card-base border-2 border-primary space-y-2 bg-blue-50">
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
        </div>

        {/* Key Metrics */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Performance Metrics
          </p>

          {/* Clicks */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-blue-600" />
                <p className="text-sm font-medium text-foreground">Link Clicks</p>
              </div>
              <p className="text-2xl font-bold text-blue-600">{linkClicks}</p>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600"
                style={{ width: '100%' }}
              ></div>
            </div>
          </div>

          {/* Registrations */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-green-600" />
                <p className="text-sm font-medium text-foreground">Registrations</p>
              </div>
              <p className="text-2xl font-bold text-green-600">{registrations}</p>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-600"
                style={{ width: `${(registrations / linkClicks) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Conversion Rate */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-600" />
                <p className="text-sm font-medium text-foreground">Conversion Rate</p>
              </div>
              <p className="text-2xl font-bold text-purple-600">{conversionRate}%</p>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-600"
                style={{ width: `${conversionRate}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Insights
          </p>

          <div className="card-base bg-green-50 border-green-200 space-y-1">
            <p className="text-sm font-medium text-foreground">
              🎯 Strong Conversion
            </p>
            <p className="text-xs text-muted-foreground">
              Your {conversionRate}% conversion rate is excellent. Keep sharing the link!
            </p>
          </div>

          <div className="card-base bg-blue-50 border-blue-200 space-y-1">
            <p className="text-sm font-medium text-foreground">
              📊 More Clicks Needed
            </p>
            <p className="text-xs text-muted-foreground">
              You have {linkClicks} clicks. Share more to reach {Math.ceil(linkClicks * 1.5)} clicks for 100+ more registrations.
            </p>
          </div>

          <div className="card-base bg-purple-50 border-purple-200 space-y-1">
            <p className="text-sm font-medium text-foreground">
              💡 Tip: Bulk Invite
            </p>
            <p className="text-xs text-muted-foreground">
              Use bulk invite to send personalized messages to riders. This typically increases conversion by 15-25%.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="space-y-2 pt-4">
          <Button
            onClick={() => navigate('/club/riders')}
            className="w-full"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Send Bulk Invite
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
