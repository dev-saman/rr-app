import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { ChevronRight, ChevronLeft, Eye, Check } from 'lucide-react';

const TEMPLATES = [
  {
    id: 'event-invite',
    name: 'Event Invite',
    description: 'Simple invite with link',
    isRecommended: true,
    preview: 'Hi {{name}}, You are invited to {{event_name}} 🏍️ ...',
  },
  {
    id: 'reminder',
    name: 'Reminder Template',
    description: 'For pending users',
    isRecommended: false,
    preview: 'Hi {{name}}, Quick reminder! {{event_name}} is coming up on {{date}}...',
  },
];

export default function BulkInviteStep2Template() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext();
  const [selectedTemplate, setSelectedTemplate] = useState<string>('event-invite');
  const [previewTemplate, setPreviewTemplate] = useState<string | null>(null);

  const handleNext = () => {
    navigate('/club/bulk-invite-step3-preview');
  };

  return (
    <ClubLayout>
      <Header title="Choose Template" />

      <div className="px-4 py-4 space-y-3 pb-24">
        {/* Templates */}
        <div className="space-y-2">
          {TEMPLATES.map((template) => {
            const isSelected = selectedTemplate === template.id;
            return (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`w-full card-base text-left border-2 transition-all ${
                  isSelected
                    ? 'border-primary bg-blue-50'
                    : 'border-border hover:border-gray-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Checkbox */}
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      isSelected
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white" />}
                  </div>

                {/* Template Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{template.name}</p>
                    {template.isRecommended && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-semibold">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{template.description}</p>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{template.preview}</p>
                </div>

                {/* Preview Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreviewTemplate(template.id);
                  }}
                  className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-md transition-colors"
                  title="Preview message"
                >
                  <Eye className="w-4 h-4 text-muted-foreground" />
                </button>
                </div>
              </button>
            );
          })}
        </div>

        {/* Preview Modal */}
        {previewTemplate && (
          <div className="fixed inset-0 bg-black/50 flex items-end z-50">
            <div className="w-full bg-white rounded-t-lg p-4 space-y-3 max-w-md mx-auto">
              <div>
                <p className="text-xs font-bold text-foreground uppercase">Message Preview</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {TEMPLATES.find((t) => t.id === previewTemplate)?.name}
                </p>
              </div>
              <div className="bg-gray-50 p-3 rounded-md border border-border">
                <p className="text-sm text-foreground whitespace-pre-wrap">
                  {TEMPLATES.find((t) => t.id === previewTemplate)?.preview}
                </p>
              </div>
              <Button
                onClick={() => setPreviewTemplate(null)}
                className="w-full"
              >
                Close
              </Button>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-primary shadow-lg max-w-md mx-auto p-4 space-y-2">
          <Button onClick={handleNext} className="w-full">
            Next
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
