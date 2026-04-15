import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function BulkInviteStep4Cost() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext();

  // Sample data
  const selectedRidersCount = 5;
  const costPerRider = 1; // WhatsApp ₹1
  const totalCost = selectedRidersCount * costPerRider;
  const walletBalance = 4500;
  const balanceAfter = walletBalance - totalCost;

  const handleSend = () => {
    if (balanceAfter < 0) {
      toast.error('Insufficient wallet balance');
      return;
    }
    navigate('/club/bulk-invite-step5-success');
  };

  return (
    <ClubLayout>
      <Header title="Confirm & Send" />

      <div className="px-4 py-4 space-y-6 pb-24">
        {/* Main Cost Section - CLEAN & SERIOUS */}
        <div className="space-y-6 text-center">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Sending to</p>
            <p className="text-2xl font-bold text-foreground">{selectedRidersCount} riders</p>
          </div>

          <div className="card-base border-2 border-primary bg-blue-50 space-y-3">
            <p className="text-sm font-semibold text-foreground">Cost</p>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-primary">
                ₹{totalCost}
              </p>
              <p className="text-xs text-muted-foreground">
                ₹{costPerRider} × {selectedRidersCount} riders
              </p>
            </div>
          </div>

          <div className="card-base space-y-2">
            <p className="text-sm text-muted-foreground">Wallet Balance</p>
            <p className="text-2xl font-bold text-foreground">₹{walletBalance}</p>
          </div>

          <div className="card-base border-2 border-green-200 bg-green-50 space-y-2">
            <p className="text-sm text-muted-foreground">After sending</p>
            <p className="text-2xl font-bold text-green-600">₹{balanceAfter}</p>
          </div>
        </div>

        {/* Warning if low balance */}
        {balanceAfter < 100 && balanceAfter >= 0 && (
          <div className="flex gap-2 p-3 bg-yellow-50 border-2 border-yellow-200 rounded">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-yellow-700">Low Balance</p>
              <p className="text-xs text-yellow-600">
                Consider adding funds for future invites
              </p>
            </div>
          </div>
        )}

        {/* Error if insufficient balance */}
        {balanceAfter < 0 && (
          <div className="flex gap-2 p-3 bg-red-50 border-2 border-red-200 rounded">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-red-700">Insufficient Balance</p>
              <p className="text-xs text-red-600">
                Required: ₹{totalCost} | Available: ₹{walletBalance}
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 max-w-md mx-auto space-y-2">
          <Button
            onClick={handleSend}
            className="w-full"
            disabled={balanceAfter < 0}
            size="lg"
          >
            Send Now
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            onClick={() => window.history.back()}
            variant="outline"
            className="w-full"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Cancel
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
