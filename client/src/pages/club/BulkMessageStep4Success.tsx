import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { CheckCircle, AlertCircle, RotateCcw } from 'lucide-react';

export default function BulkMessageStep4Success() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext();

  // Sample success/failure data
  const totalSent = 5;
  const successCount = 3;
  const failedCount = 2;
  const failedRiders = [
    { name: 'Harshita Singh', reason: 'Invalid phone number' },
    { name: 'Anson Dsouza', reason: 'Opted out' },
  ];

  return (
    <ClubLayout>
      <Header title="Messages Sent" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Success Header */}
        <div className="card-base border-2 border-green-200 bg-green-50 space-y-3 text-center">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
          <div>
            <p className="text-lg font-bold text-green-700">
              {successCount} Messages Sent!
            </p>
            <p className="text-xs text-green-600">
              Successfully delivered to riders
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="card-base space-y-2">
          <p className="text-xs font-bold text-foreground uppercase">Summary</p>
          <div className="space-y-1 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total Selected</span>
              <span className="font-semibold text-foreground">{totalSent}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Successfully Sent</span>
              <span className="font-semibold text-green-600">{successCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Failed</span>
              <span className="font-semibold text-red-600">{failedCount}</span>
            </div>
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
              onClick={() => {
                navigate('/club/bulk-message-step1-templates');
              }}
              size="sm"
              variant="outline"
              className="w-full"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Retry Failed
            </Button>
          </div>
        )}

        {/* Cost Deducted */}
        <div className="card-base bg-blue-50 border-blue-200 space-y-1">
          <p className="text-xs font-semibold text-foreground">Cost Deducted</p>
          <p className="text-sm font-bold text-primary">₹5 from wallet</p>
          <p className="text-xs text-muted-foreground">New balance: ₹4495</p>
        </div>

        {/* Next Steps */}
        <div className="card-base border-2 border-primary space-y-2">
          <p className="text-xs font-bold text-foreground">What's Next?</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>✓ Riders will receive your message shortly</li>
            <li>✓ Track message delivery in analytics</li>
            <li>✓ Send follow-up reminders later</li>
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
