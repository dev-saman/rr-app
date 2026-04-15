import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { dummyClub } from '@/lib/dummyData';
import {
  MessageCircle,
  Mail,
  AlertCircle,
  CheckCircle,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';

const TEMPLATES = [
  {
    id: 'event-invite',
    name: 'Event Invite',
    preview: 'Hi {{name}}, You are invited to {{event_name}}...',
  },
  {
    id: 'reminder',
    name: 'Event Reminder',
    preview: 'Don\'t forget! {{event_name}} is coming up on {{date}}...',
  },
  {
    id: 'last-chance',
    name: 'Last Chance',
    preview: 'Last chance to register for {{event_name}}...',
  },
];

export default function SendInvite() {
  const [, navigate] = useLocation();
  const [method, setMethod] = useState<'whatsapp' | 'email'>('whatsapp');
  const [selectedTemplate, setSelectedTemplate] = useState('event-invite');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const riderCount = 5; // From previous selection
  const costPerRider = method === 'whatsapp' ? 1 : 0.5;
  const totalCost = riderCount * costPerRider;
  const walletBalance = dummyClub.walletBalance;
  const canSend = walletBalance >= totalCost;

  const handleSend = async () => {
    if (!canSend) {
      toast.error('Insufficient wallet balance');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      toast.success(`Sent ${riderCount} invites via ${method.toUpperCase()}`);
    }, 1500);
  };

  if (sent) {
    return (
      <ClubLayout>
        <Header title="Invites Sent" />

        <div className="px-4 py-8 space-y-6 flex flex-col items-center justify-center min-h-[60vh]">
          {/* Success Icon */}
          <CheckCircle className="w-16 h-16 text-green-600" />

          {/* Message */}
          <div className="text-center space-y-2">
            <h2 className="text-heading text-2xl font-bold text-foreground">
              Invites Sent!
            </h2>
            <p className="text-muted-foreground">
              {riderCount} riders will receive your message
            </p>
          </div>

          {/* Summary */}
          <div className="card-base w-full space-y-2">
            <div className="flex justify-between">
              <p className="text-sm text-muted-foreground">Method</p>
              <p className="text-sm font-semibold text-foreground">
                {method.toUpperCase()}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm text-muted-foreground">Riders</p>
              <p className="text-sm font-semibold text-foreground">{riderCount}</p>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <p className="text-sm text-muted-foreground">Cost</p>
              <p className="text-sm font-semibold text-foreground">
                ₹{totalCost}
              </p>
            </div>
            <div className="flex justify-between">
              <p className="text-sm text-muted-foreground">New Balance</p>
              <p className="text-sm font-semibold text-green-600">
                ₹{walletBalance - totalCost}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="w-full space-y-2">
            <Button
              onClick={() => navigate('/club/riders')}
              className="w-full"
            >
              Back to Riders
            </Button>
            <Button
              onClick={() => navigate('/club/dashboard')}
              variant="outline"
              className="w-full"
            >
              Go to Dashboard
            </Button>
          </div>
        </div>
      </ClubLayout>
    );
  }

  return (
    <ClubLayout>
      <Header title="Send Invites" showBack />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Summary */}
        <div className="card-base bg-blue-50 border-blue-200 space-y-2">
          <p className="text-xs text-muted-foreground">Sending to</p>
          <p className="text-lg font-bold text-foreground">{riderCount} Riders</p>
        </div>

        {/* Method Selection */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Choose Method
          </p>

          <RadioGroup value={method} onValueChange={(val) => setMethod(val as 'whatsapp' | 'email')}>
            {/* WhatsApp */}
            <div className="card-base flex items-center gap-3 cursor-pointer hover:bg-secondary transition-colors">
              <RadioGroupItem value="whatsapp" id="whatsapp" />
              <Label htmlFor="whatsapp" className="flex-1 cursor-pointer">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-foreground">WhatsApp</p>
                    <p className="text-xs text-muted-foreground">₹1 per rider</p>
                  </div>
                </div>
              </Label>
              <p className="text-sm font-bold text-foreground">₹{riderCount * 1}</p>
            </div>

            {/* Email */}
            <div className="card-base flex items-center gap-3 cursor-pointer hover:bg-secondary transition-colors">
              <RadioGroupItem value="email" id="email" />
              <Label htmlFor="email" className="flex-1 cursor-pointer">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Email</p>
                    <p className="text-xs text-muted-foreground">₹0.50 per rider</p>
                  </div>
                </div>
              </Label>
              <p className="text-sm font-bold text-foreground">₹{riderCount * 0.5}</p>
            </div>
          </RadioGroup>
        </div>

        {/* Template Selection */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Message Template
          </p>

          <RadioGroup value={selectedTemplate} onValueChange={setSelectedTemplate}>
            {TEMPLATES.map((template) => (
              <div key={template.id} className="card-base flex items-start gap-3 cursor-pointer hover:bg-secondary transition-colors">
                <RadioGroupItem value={template.id} id={template.id} className="mt-1" />
                <Label htmlFor={template.id} className="flex-1 cursor-pointer">
                  <p className="text-sm font-medium text-foreground">{template.name}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {template.preview}
                  </p>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Cost Summary */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Cost Summary
          </p>

          <div className="card-base space-y-2">
            <div className="flex justify-between">
              <p className="text-sm text-muted-foreground">{riderCount} riders × ₹{costPerRider}</p>
              <p className="text-sm font-semibold text-foreground">₹{totalCost}</p>
            </div>
            <div className="border-t border-border pt-2 flex justify-between">
              <p className="text-sm font-medium text-foreground">Current Balance</p>
              <p className={`text-sm font-bold ${walletBalance >= totalCost ? 'text-green-600' : 'text-red-600'}`}>
                ₹{walletBalance}
              </p>
            </div>
            <div className="flex justify-between bg-secondary p-2 rounded">
              <p className="text-sm font-medium text-foreground">After Deduction</p>
              <p className={`text-sm font-bold ${walletBalance - totalCost >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ₹{walletBalance - totalCost}
              </p>
            </div>
          </div>
        </div>

        {/* Warning */}
        {!canSend && (
          <div className="card-base bg-red-50 border-red-200 flex gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-900">Insufficient Balance</p>
              <p className="text-xs text-red-700">
                You need ₹{totalCost - walletBalance} more to send these invites.
              </p>
            </div>
          </div>
        )}

        {/* Send Button */}
        <div className="space-y-2 pt-4">
          <Button
            onClick={handleSend}
            disabled={loading || !canSend}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <MessageCircle className="w-4 h-4 mr-2" />
                Send {riderCount} Invites
              </>
            )}
          </Button>
          <Button
            onClick={() => navigate('/club/riders')}
            variant="outline"
            className="w-full"
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
