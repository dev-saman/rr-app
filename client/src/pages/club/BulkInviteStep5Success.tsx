import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { CheckCircle, AlertCircle } from 'lucide-react';

export default function BulkInviteStep5Success() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext();

  // Sample data
  const totalSent = 5;
  const successCount = 4;
  const failedCount = 1;
  const failedRiders = [
    { name: 'Anson Dsouza', reason: 'Opted out' },
  ];

  return (
    <ClubLayout>
      <Header title="Invites Sent" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Success Header */}
        <div className="card-base border-2 border-green-200 bg-green-50 space-y-3 text-center">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
          <div>
            <p className="text-lg font-bold text-green-700">
              ✅ Messages sent successfully
            </p>
            <p className="text-sm text-green-600 mt-1">
              Sent: {successCount} | Failed: {failedCount}
            </p>
          </div>
        </div>

        {/* Failed Riders */}
        {failedCount > 0 && (
          <div className="card-base border-2 border-red-200 bg-red-50 space-y-2">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <p className="text-xs font-bold text-red-700">Failed Deliveries</p>
            </div>

            <div className="space-y-2">
              {failedRiders.map((rider, idx) => (
                <div key={idx} className="bg-white p-2 rounded border border-red-200 text-xs">
                  <p className="font-semibold text-foreground">{rider.name}</p>
                  <p className="text-red-600">{rider.reason}</p>
                </div>
              ))}
            </div>

            {/* Retry Button */}
            <Button
              onClick={() => navigate('/club/bulk-invite-step1-rider-selection')}
              size="sm"
              variant="outline"
              className="w-full"
            >
              Retry Failed
            </Button>
          </div>
        )}

        {/* What's Next */}
        <div className="card-base border-2 border-primary bg-blue-50 space-y-2">
          <p className="text-xs font-bold text-foreground">What's Next?</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>✓ Riders will receive your invite shortly</li>
            <li>✓ Track registrations in real-time</li>
            <li>✓ Send reminders to pending riders</li>
          </ul>
        </div>

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 max-w-md mx-auto space-y-2">
          <Button
            onClick={() => navigate('/club/events')}
            className="w-full"
          >
            Back to Events
          </Button>
          <Button
            onClick={() => navigate('/club/riders')}
            variant="outline"
            className="w-full"
          >
            View Riders
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
