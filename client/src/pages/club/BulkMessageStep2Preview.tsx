import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function BulkMessageStep2Preview() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext();

  // Sample rider for preview
  const previewRider = {
    name: 'Dev',
    email: 'dev@example.com',
  };

  // Sample message with replaced variables
  const messagePreview = `Hi ${previewRider.name},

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
        {/* Info */}
        <div className="card-base bg-blue-50 border-blue-200 space-y-1">
          <p className="text-xs font-bold text-foreground">Message Preview</p>
          <p className="text-xs text-muted-foreground">
            This is how the message will look for riders
          </p>
        </div>

        {/* Preview Card */}
        <div className="card-base border-2 border-primary bg-gradient-to-b from-blue-50 to-white space-y-3">
          {/* Rider Info */}
          <div className="space-y-1">
            <p className="text-xs font-semibold text-muted-foreground">Preview for:</p>
            <p className="text-sm font-bold text-foreground">{previewRider.name}</p>
            <p className="text-xs text-muted-foreground">{previewRider.email}</p>
          </div>

          {/* Message Content */}
          <div className="bg-white p-3 rounded border border-border space-y-2">
            <p className="text-sm whitespace-pre-wrap text-foreground leading-relaxed">
              {messagePreview}
            </p>
          </div>

          {/* Variable Info */}
          <div className="bg-yellow-50 p-2 rounded border border-yellow-200 text-xs space-y-1">
            <p className="font-semibold text-yellow-900">Variables replaced:</p>
            <p className="text-yellow-800">
              • {'{'}name{'}'} → {previewRider.name}
            </p>
            <p className="text-yellow-800">
              • {'{'}event_name{'}'} → {selectedEvent?.name}
            </p>
            <p className="text-yellow-800">
              • {'{'}location{'}'} → {selectedEvent?.city}
            </p>
            <p className="text-yellow-800">
              • {'{'}date{'}'} →{' '}
              {new Date(selectedEvent?.date || '').toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
              })}
            </p>
          </div>
        </div>

        {/* Edit Template Option */}
        <Button
          onClick={() => navigate('/club/bulk-message-step1-templates')}
          variant="outline"
          className="w-full"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Template
        </Button>

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 max-w-md mx-auto">
          <Button onClick={() => navigate('/club/bulk-message-step3-cost')} className="w-full">
            Next: Confirm Cost
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
