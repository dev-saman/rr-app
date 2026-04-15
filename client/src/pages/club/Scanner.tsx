import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { toast } from 'sonner';
import { dummyRiders } from '@/lib/dummyData';

export default function Scanner() {
  const [, navigate] = useLocation();
  const [scannedRider, setScannedRider] = useState<typeof dummyRiders[0] | null>(null);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Simulate QR scan - in real app, this would use camera API
  const handleSimulateScan = () => {
    const randomRider = dummyRiders[Math.floor(Math.random() * dummyRiders.length)];
    setScannedRider(randomRider);
    setSelectedAction(null);
    toast.success('QR scanned successfully!');
  };

  const handleAction = async (actionType: string) => {
    if (!scannedRider) return;
    setLoading(true);
    setSelectedAction(actionType);
    
    setTimeout(() => {
      setLoading(false);
      toast.success(`${actionType} completed for ${scannedRider.name}`);
      // Reset for next scan
      setTimeout(() => {
        setScannedRider(null);
        setSelectedAction(null);
      }, 1500);
    }, 800);
  };

  const handleScanNext = () => {
    setScannedRider(null);
    setSelectedAction(null);
  };

  return (
    <ClubLayout>
      <Header title="QR Scanner" showBack />

      <div className="px-4 py-4 space-y-4">
        {!scannedRider ? (
          <>
            {/* Camera Preview Area */}
            <div className="w-full aspect-square bg-gradient-to-br from-gray-900 to-black rounded-lg flex items-center justify-center border-2 border-dashed border-primary relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 border-2 border-primary rounded-lg opacity-50"></div>
              </div>
              <div className="text-center z-10">
                <div className="text-white text-sm font-medium mb-4">
                  Point camera at QR code
                </div>
                <div className="animate-pulse text-primary text-2xl">📷</div>
              </div>
            </div>

            {/* Simulate Scan Button */}
            <Button
              onClick={handleSimulateScan}
              className="w-full"
              size="lg"
            >
              Simulate QR Scan (Demo)
            </Button>

            {/* Info */}
            <div className="card-base bg-blue-50 border border-blue-200">
              <p className="text-xs text-blue-900">
                <strong>💡 Tip:</strong> In production, this will use your device's camera to scan QR codes. For demo purposes, click the button above to simulate a scan.
              </p>
            </div>
          </>
        ) : (
          <>
            {/* Scanned Rider Info */}
            <div className="card-base border-2 border-green-500 bg-green-50">
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-xs text-green-700 font-semibold">QR Scanned</p>
                  <h3 className="text-heading text-lg font-bold text-foreground mt-1">
                    {scannedRider.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    ID: {scannedRider.qrId}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {scannedRider.clubName}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">Quick Actions</p>
              <div className="grid grid-cols-2 gap-2">
                {scannedRider.actions.map((action) => (
                  <Button
                    key={action.id}
                    onClick={() => handleAction(action.label)}
                    disabled={loading}
                    variant={selectedAction === action.label ? 'default' : 'outline'}
                    className="text-xs"
                  >
                    {loading && selectedAction === action.label ? (
                      <span className="animate-spin">⏳</span>
                    ) : selectedAction === action.label ? (
                      <Check className="w-3 h-3 mr-1" />
                    ) : null}
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Rider Details */}
            <div className="card-base space-y-2">
              <p className="text-xs font-semibold text-muted-foreground">Contact Info</p>
              <div className="text-sm space-y-1">
                <p>
                  <span className="text-muted-foreground">Phone:</span>{' '}
                  <a href={`tel:${scannedRider.phone}`} className="text-primary font-medium">
                    {scannedRider.phone}
                  </a>
                </p>
                <p>
                  <span className="text-muted-foreground">Email:</span>{' '}
                  <a href={`mailto:${scannedRider.email}`} className="text-primary font-medium truncate">
                    {scannedRider.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Scan Next Button */}
            <Button
              onClick={handleScanNext}
              variant="outline"
              className="w-full"
              disabled={loading}
            >
              Scan Next Rider
            </Button>
          </>
        )}
      </div>
    </ClubLayout>
  );
}
