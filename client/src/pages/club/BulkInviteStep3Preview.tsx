import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { ChevronRight, ChevronLeft, ChevronDown } from 'lucide-react';

const SAMPLE_RIDERS = [
  { id: 1, name: 'Dev', email: 'dev@example.com' },
  { id: 2, name: 'Nilesh Prajapati', email: 'nilesh@example.com' },
  { id: 3, name: 'Harshita Singh', email: 'harshita@example.com' },
  { id: 4, name: 'Anson Dsouza', email: 'anson@example.com' },
  { id: 5, name: 'Sandesh Rane', email: 'sandesh@example.com' },
];

export default function BulkInviteStep3Preview() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext();
  const [selectedRider, setSelectedRider] = useState(SAMPLE_RIDERS[0]);
  const [showDropdown, setShowDropdown] = useState(false);

  const messagePreview = `Hi ${selectedRider.name},

You are invited to ${selectedEvent?.name} 🏍️

📍 ${selectedEvent?.city}
📅 ${new Date(selectedEvent?.date || '').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })}

Register here:
${selectedEvent?.registrationLink}

– Bikers Brotherhood Club`;

  return (
    <ClubLayout>
      <Header title="Preview Message" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Preview For Selector */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-foreground">Preview for:</p>
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="card-base w-full flex items-center justify-between border-2 border-primary bg-blue-50"
            >
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">{selectedRider.name}</p>
                <p className="text-xs text-muted-foreground">{selectedRider.email}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-primary flex-shrink-0" />
            </button>

            {/* Dropdown */}
            {showDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border-2 border-primary rounded shadow-lg z-10">
                {SAMPLE_RIDERS.map((rider) => (
                  <button
                    key={rider.id}
                    onClick={() => {
                      setSelectedRider(rider);
                      setShowDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-blue-50 border-b border-border last:border-b-0"
                  >
                    <p className="text-sm font-semibold text-foreground">{rider.name}</p>
                    <p className="text-xs text-muted-foreground">{rider.email}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Message Preview */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-foreground">Message</p>
          <div className="card-base bg-white border-2 border-border p-4 rounded">
            <p className="text-sm whitespace-pre-wrap text-foreground leading-relaxed">
              {messagePreview}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 max-w-md mx-auto space-y-2">
          <Button onClick={() => navigate('/club/bulk-invite-step4-cost')} className="w-full">
            Continue
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            onClick={() => window.history.back()}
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
