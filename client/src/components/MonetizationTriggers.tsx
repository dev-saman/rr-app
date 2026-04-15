import { AlertCircle, TrendingUp, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Monetization Trigger Components
 * These are psychological hooks that drive bulk invite usage
 */

// TRIGGER 1: Missed Opportunity (Event Page)
export function MissedOpportunityTrigger({
  registeredCount,
  messagesSent,
  onSendInvite,
}: {
  registeredCount: number;
  messagesSent: number;
  onSendInvite: () => void;
}) {
  if (messagesSent > 0) return null;

  return (
    <div className="card-base border-2 border-orange-200 bg-orange-50 space-y-2">
      <div className="flex items-start gap-2">
        <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-bold text-orange-700">
            {registeredCount} registered, 0 messages sent
          </p>
          <p className="text-xs text-orange-600 mt-1">
            You haven't invited your riders yet. Send invites to increase attendance.
          </p>
        </div>
      </div>
      <Button
        onClick={onSendInvite}
        className="w-full text-sm"
        size="sm"
      >
        Send Invite Now
      </Button>
    </div>
  );
}

// TRIGGER 2: Riders Not Converted (Riders Screen)
export function RidersNotConvertedTrigger({
  pendingCount,
  onSendInvite,
}: {
  pendingCount: number;
  onSendInvite: () => void;
}) {
  if (pendingCount === 0) return null;

  return (
    <div className="card-base border-2 border-yellow-200 bg-yellow-50 space-y-2">
      <div className="flex items-start gap-2">
        <TrendingUp className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-bold text-yellow-700">
            {pendingCount} Pending riders
          </p>
          <p className="text-xs text-yellow-600 mt-1">
            Invite them now to increase attendance.
          </p>
        </div>
      </div>
      <Button
        onClick={onSendInvite}
        className="w-full text-sm"
        size="sm"
      >
        Send Invite
      </Button>
    </div>
  );
}

// TRIGGER 3: After Link Copy
export function AfterLinkCopyTrigger({
  onSendViaWhatsApp,
}: {
  onSendViaWhatsApp: () => void;
}) {
  return (
    <div className="card-base border-2 border-green-200 bg-green-50 space-y-2">
      <div className="flex items-start gap-2">
        <Zap className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-bold text-green-700">Link copied!</p>
          <p className="text-xs text-green-600 mt-1">
            Want us to send this to your riders automatically?
          </p>
        </div>
      </div>
      <Button
        onClick={onSendViaWhatsApp}
        className="w-full text-sm"
        size="sm"
      >
        Send via WhatsApp
      </Button>
    </div>
  );
}

// TRIGGER 4: Low Conversion
export function LowConversionTrigger({
  conversionRate,
  onSendReminder,
}: {
  conversionRate: number;
  onSendReminder: () => void;
}) {
  if (conversionRate >= 50) return null;

  return (
    <div className="card-base border-2 border-red-200 bg-red-50 space-y-2">
      <div className="flex items-start gap-2">
        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-bold text-red-700">
            Low conversion: {conversionRate}% ⚠️
          </p>
          <p className="text-xs text-red-600 mt-1">
            Send reminder to pending riders to boost attendance.
          </p>
        </div>
      </div>
      <Button
        onClick={onSendReminder}
        className="w-full text-sm"
        size="sm"
      >
        Send Reminder
      </Button>
    </div>
  );
}

// TRIGGER 5: After Event Creation
export function AfterEventCreationTrigger({
  eventName,
  onSendInvite,
}: {
  eventName: string;
  onSendInvite: () => void;
}) {
  return (
    <div className="card-base border-2 border-blue-200 bg-blue-50 space-y-2">
      <div className="flex items-start gap-2">
        <Zap className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-bold text-blue-700">
            {eventName} created successfully!
          </p>
          <p className="text-xs text-blue-600 mt-1">
            Now invite riders to get registrations.
          </p>
        </div>
      </div>
      <Button
        onClick={onSendInvite}
        className="w-full text-sm"
        size="sm"
      >
        Send Invite
      </Button>
    </div>
  );
}

// TRIGGER 6: Wallet Usage Push
export function WalletUsagePushTrigger({
  balance,
}: {
  balance: number;
}) {
  return (
    <div className="card-base border-2 border-purple-200 bg-purple-50 space-y-2">
      <p className="text-sm font-bold text-purple-700">
        You have ₹{balance} balance
      </p>
      <p className="text-xs text-purple-600">
        Use it to send invites and increase turnout. Every message counts!
      </p>
    </div>
  );
}

// TRIGGER 7: After Check-in Day Starts
export function CheckInDayTrigger({
  checkedInCount,
  onSendReminder,
}: {
  checkedInCount: number;
  onSendReminder: () => void;
}) {
  return (
    <div className="card-base border-2 border-pink-200 bg-pink-50 space-y-2">
      <div className="flex items-start gap-2">
        <AlertCircle className="w-5 h-5 text-pink-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-bold text-pink-700">
            Event started! Only {checkedInCount} checked-in
          </p>
          <p className="text-xs text-pink-600 mt-1">
            Send reminder to pending riders to boost attendance.
          </p>
        </div>
      </div>
      <Button
        onClick={onSendReminder}
        className="w-full text-sm"
        size="sm"
      >
        Send Reminder
      </Button>
    </div>
  );
}
