import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { dummyEvents, dummyRiders } from '@/lib/dummyData';
import {
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertCircle,
  Share2,
} from 'lucide-react';

export default function EventInsights() {
  const [, navigate] = useLocation();
  const completedEvent = dummyEvents[2]; // Mountain Challenge (completed)
  const eventRiders = dummyRiders.filter((r) => r.eventId === completedEvent.id);

  // Calculate metrics
  const totalRegistered = completedEvent.totalRegistered;
  const checkedIn = completedEvent.checkedIn;
  const checkInRate = Math.round((checkedIn / totalRegistered) * 100);
  const noShow = totalRegistered - checkedIn;
  const noShowRate = Math.round((noShow / totalRegistered) * 100);

  // Action breakdown
  const actionStats = {
    checkIn: eventRiders.filter((r) => r.actions.some((a) => a.actionType === 'check_in' && a.status === 'completed')).length,
    food: eventRiders.filter((r) => r.actions.some((a) => a.actionType === 'food' && a.status === 'completed')).length,
    goodies: eventRiders.filter((r) => r.actions.some((a) => a.actionType === 'goodies' && a.status === 'completed')).length,
  };

  return (
    <ClubLayout>
      <Header title="Event Insights" showBack />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Event Context */}
        <div className="card-base bg-purple-50 border-purple-200 space-y-1">
          <p className="text-xs text-muted-foreground">Completed Event</p>
          <p className="text-sm font-semibold text-foreground">{completedEvent.name}</p>
          <p className="text-xs text-muted-foreground">
            {new Date(completedEvent.startDate || completedEvent.date || '2026-04-15').toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </p>
        </div>

        {/* Check-in Performance */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Check-in Performance
          </p>

          {/* Check-in Rate */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <p className="text-sm font-medium text-foreground">Check-in Rate</p>
              </div>
              <p className="text-2xl font-bold text-green-600">{checkInRate}%</p>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-600"
                style={{ width: `${checkInRate}%` }}
              ></div>
            </div>
            <p className="text-xs text-muted-foreground">
              {checkedIn} out of {totalRegistered} riders checked in
            </p>
          </div>

          {/* No-Show Rate */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600" />
                <p className="text-sm font-medium text-foreground">No-Show Rate</p>
              </div>
              <p className="text-2xl font-bold text-red-600">{noShowRate}%</p>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-red-600"
                style={{ width: `${noShowRate}%` }}
              ></div>
            </div>
            <p className="text-xs text-muted-foreground">
              {noShow} riders did not show up
            </p>
          </div>
        </div>

        {/* Action Breakdown */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Action Breakdown
          </p>

          {/* Check-in */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Check-in</p>
              <p className="text-lg font-bold text-blue-600">{actionStats.checkIn}</p>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600"
                style={{ width: `${(actionStats.checkIn / checkedIn) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Food */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Food Collected</p>
              <p className="text-lg font-bold text-orange-600">{actionStats.food}</p>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-orange-600"
                style={{ width: `${(actionStats.food / checkedIn) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Goodies */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Goodies Collected</p>
              <p className="text-lg font-bold text-purple-600">{actionStats.goodies}</p>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-600"
                style={{ width: `${(actionStats.goodies / checkedIn) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Drop-off Analysis */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Drop-off Analysis
          </p>

          {/* Registration to Check-in */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">
                Registration → Check-in
              </p>
              <p className="text-sm font-bold text-blue-600">
                {totalRegistered - checkedIn} dropped
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {noShowRate}% of registered riders didn't show up
            </p>
          </div>

          {/* Check-in to Food */}
          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">
                Check-in → Food Collection
              </p>
              <p className="text-sm font-bold text-orange-600">
                {checkedIn - actionStats.food} skipped
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round(((checkedIn - actionStats.food) / checkedIn) * 100)}% didn't collect food
            </p>
          </div>
        </div>

        {/* Insights */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Key Insights
          </p>

          {checkInRate >= 90 && (
            <div className="card-base bg-green-50 border-green-200 space-y-1">
              <p className="text-sm font-medium text-green-900">
                ✅ Excellent Check-in Rate
              </p>
              <p className="text-xs text-green-700">
                Your {checkInRate}% check-in rate is outstanding. Keep up the good work!
              </p>
            </div>
          )}

          {noShowRate > 10 && (
            <div className="card-base bg-yellow-50 border-yellow-200 space-y-1">
              <p className="text-sm font-medium text-yellow-900">
                ⚠️ High No-Show Rate
              </p>
              <p className="text-xs text-yellow-700">
                {noShowRate}% no-show rate. Consider sending reminders 24 hours before the event.
              </p>
            </div>
          )}

          <div className="card-base bg-blue-50 border-blue-200 space-y-1">
            <p className="text-sm font-medium text-blue-900">
              💡 Action Engagement
            </p>
            <p className="text-xs text-blue-700">
              {Math.round(((actionStats.food + actionStats.goodies) / (checkedIn * 2)) * 100)}% of riders completed secondary actions. Gamification could boost this.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="space-y-2 pt-4">
          <Button
            onClick={() => navigate('/club/dashboard')}
            className="w-full"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
