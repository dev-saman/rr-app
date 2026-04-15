import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function BulkMessageStep3Cost() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext();
  const [selectedMethod, setSelectedMethod] = useState<'whatsapp' | 'email'>(
    'whatsapp'
  );

  // Sample data
  const selectedRidersCount = 5;
  const costPerRider = selectedMethod === 'whatsapp' ? 1 : 0.5;
  const totalCost = selectedRidersCount * costPerRider;
  const walletBalance = 4500;
  const balanceAfter = walletBalance - totalCost;

  const handleSend = () => {
    if (balanceAfter < 0) {
      toast.error('Insufficient wallet balance');
      return;
    }
    navigate('/club/bulk-message-step4-success');
  };

  return (
    <ClubLayout>
      <Header title="Confirm Cost" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Method Selection */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-foreground uppercase">Select Method</p>

          {/* WhatsApp */}
          <button
            onClick={() => setSelectedMethod('whatsapp')}
            className={`card-base text-left border-2 transition-all ${
              selectedMethod === 'whatsapp'
                ? 'border-primary bg-blue-50'
                : 'border-border'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">WhatsApp</p>
                <p className="text-xs text-muted-foreground">₹1 per rider</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === 'whatsapp'
                    ? 'border-primary bg-primary'
                    : 'border-border'
                }`}
              >
                {selectedMethod === 'whatsapp' && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
            </div>
          </button>

          {/* Email */}
          <button
            onClick={() => setSelectedMethod('email')}
            className={`card-base text-left border-2 transition-all ${
              selectedMethod === 'email'
                ? 'border-primary bg-blue-50'
                : 'border-border'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">Email</p>
                <p className="text-xs text-muted-foreground">₹0.50 per rider</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === 'email'
                    ? 'border-primary bg-primary'
                    : 'border-border'
                }`}
              >
                {selectedMethod === 'email' && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
            </div>
          </button>
        </div>

        {/* Cost Breakdown */}
        <div className="card-base border-2 border-primary bg-blue-50 space-y-3">
          <p className="text-xs font-bold text-foreground">Cost Summary</p>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{selectedRidersCount} Riders</span>
              <span className="font-semibold text-foreground">
                × ₹{costPerRider}
              </span>
            </div>
            <div className="border-t border-blue-200 pt-2 flex items-center justify-between font-bold">
              <span className="text-foreground">Total Cost</span>
              <span className="text-primary text-lg">₹{totalCost}</span>
            </div>
          </div>
        </div>

        {/* Wallet Status */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-foreground uppercase">Wallet Balance</p>

          <div className="card-base space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Current Balance</span>
              <span className="text-sm font-bold text-foreground">₹{walletBalance}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Cost</span>
              <span className="text-sm font-bold text-red-600">-₹{totalCost}</span>
            </div>
            <div className="border-t border-border pt-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">After Sending</span>
              <span
                className={`text-sm font-bold ${
                  balanceAfter < 0 ? 'text-red-600' : 'text-green-600'
                }`}
              >
                ₹{balanceAfter}
              </span>
            </div>
          </div>

          {/* Warning */}
          {balanceAfter < 0 && (
            <div className="flex gap-2 p-2 bg-red-50 border border-red-200 rounded">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-red-700">Insufficient Balance</p>
                <p className="text-xs text-red-600">
                  Add ₹{Math.abs(balanceAfter)} to proceed
                </p>
              </div>
            </div>
          )}

          {/* Add Funds CTA */}
          {balanceAfter < 0 && (
            <Button
              onClick={() => navigate('/club/wallet')}
              variant="outline"
              className="w-full"
            >
              Add Funds to Wallet
            </Button>
          )}
        </div>

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 max-w-md mx-auto space-y-2">
          <Button
            onClick={handleSend}
            className="w-full"
            disabled={balanceAfter < 0}
          >
            Send Now
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            onClick={() => navigate('/club/bulk-message-step2-preview')}
            variant="outline"
            className="w-full"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
