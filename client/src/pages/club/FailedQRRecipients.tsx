import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Search, Loader2, RotateCcw, MessageCircle } from 'lucide-react';
import { dummyEvents, dummyRiders } from '@/lib/dummyData';
import { toast } from 'sonner';

interface FailedRider {
  id: string;
  name: string;
  phone: string;
  email: string;
  failureReason: string;
  failureTime: string;
  retryCount: number;
}

export default function FailedQRRecipients() {
  const [location] = useLocation();
  const eventId = location.split('/').pop();
  const event = dummyEvents.find((e) => e.id === eventId);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRiders, setSelectedRiders] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [retrying, setRetrying] = useState(false);

  // Mock failed riders data
  const failedRiders: FailedRider[] = [
    {
      id: 'rider-1',
      name: 'Raj Kumar',
      phone: '9876543210',
      email: 'raj@example.com',
      failureReason: 'Invalid phone number',
      failureTime: '2026-04-03 09:15 AM',
      retryCount: 1,
    },
    {
      id: 'rider-2',
      name: 'Priya Singh',
      phone: '9876543211',
      email: 'priya@example.com',
      failureReason: 'WhatsApp not installed',
      failureTime: '2026-04-03 09:20 AM',
      retryCount: 0,
    },
    {
      id: 'rider-3',
      name: 'Amit Patel',
      phone: '9876543212',
      email: 'amit@example.com',
      failureReason: 'Network timeout',
      failureTime: '2026-04-03 09:25 AM',
      retryCount: 2,
    },
    {
      id: 'rider-4',
      name: 'Deepak Sharma',
      phone: '9876543213',
      email: 'deepak@example.com',
      failureReason: 'Phone number blocked',
      failureTime: '2026-04-03 09:30 AM',
      retryCount: 0,
    },
  ];

  const filteredRiders = failedRiders.filter((rider) =>
    rider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rider.phone.includes(searchTerm)
  );

  const handleSelectRider = (riderId: string) => {
    setSelectedRiders((prev) =>
      prev.includes(riderId) ? prev.filter((id) => id !== riderId) : [...prev, riderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedRiders.length === filteredRiders.length) {
      setSelectedRiders([]);
    } else {
      setSelectedRiders(filteredRiders.map((r) => r.id));
    }
  };

  const handleRetrySelected = async () => {
    if (selectedRiders.length === 0) {
      toast.error('Please select riders to retry');
      return;
    }

    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      toast.success(`Retrying QR delivery for ${selectedRiders.length} rider(s)`);
      setSelectedRiders([]);
    }, 1500);
  };

  const handleRetryAll = async () => {
    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      toast.success(`Retrying QR delivery for all ${failedRiders.length} rider(s)`);
    }, 1500);
  };

  if (!event) {
    return (
      <ClubLayout>
        <Header title="Failed QR Recipients" showBack />
        <div className="px-4 py-8 text-center">
          <p className="text-muted-foreground">Event not found</p>
        </div>
      </ClubLayout>
    );
  }

  return (
    <ClubLayout>
      <Header title="Failed QR Recipients" subtitle={event.name} showBack />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Summary */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground">
                {failedRiders.length} riders with failed deliveries
              </p>
              <p className="text-xs text-muted-foreground">
                WhatsApp QR codes could not be delivered to these riders
              </p>
            </div>
            <Button
              onClick={handleRetryAll}
              disabled={retrying}
              size="sm"
              variant="outline"
            >
              {retrying ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Retrying...
                </>
              ) : (
                <>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retry All
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Bulk Actions */}
        {selectedRiders.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              {selectedRiders.length} selected
            </span>
            <Button
              onClick={handleRetrySelected}
              disabled={retrying}
              size="sm"
            >
              {retrying ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Retrying...
                </>
              ) : (
                <>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retry Selected
                </>
              )}
            </Button>
          </div>
        )}

        {/* Select All */}
        <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg">
          <Checkbox
            checked={selectedRiders.length === filteredRiders.length && filteredRiders.length > 0}
            onChange={handleSelectAll}
          />
          <span className="text-sm font-medium text-foreground">Select all visible</span>
        </div>

        {/* Riders List */}
        <div className="space-y-2">
          {filteredRiders.length > 0 ? (
            filteredRiders.map((rider) => (
              <div
                key={rider.id}
                className="border border-border rounded-lg p-3 space-y-2 hover:bg-secondary transition-colors"
              >
                <div className="flex items-start gap-3">
                  <Checkbox
                    checked={selectedRiders.includes(rider.id)}
                    onChange={() => handleSelectRider(rider.id)}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="font-semibold text-foreground truncate">{rider.name}</p>
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded whitespace-nowrap">
                        Failed
                      </span>
                    </div>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>📱 {rider.phone}</p>
                      <p>✉️ {rider.email}</p>
                      <p className="text-red-600">Reason: {rider.failureReason}</p>
                      <p>Failed at: {rider.failureTime}</p>
                      <p>Retries: {rider.retryCount}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
              <p className="text-muted-foreground">No riders found</p>
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 space-y-2">
          <p className="text-xs font-semibold text-foreground">💡 Troubleshooting Tips</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Verify phone numbers are correct and in 10-digit format</li>
            <li>• Ensure riders have WhatsApp installed and active</li>
            <li>• Check network connectivity before retrying</li>
            <li>• Some numbers may be blocked - contact riders directly</li>
          </ul>
        </div>
      </div>
    </ClubLayout>
  );
}
