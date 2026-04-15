import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { useEventContext } from '@/contexts/EventContext';
import { Eye, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

const TEMPLATES = [
  {
    id: 'event-invite',
    name: 'Event Invite',
    description: 'Invite riders to the event',
    content: `Hi {{name}},

You are invited to {{event_name}} 🏍️

📍 {{location}}
📅 {{date}}

Register here:
{{registration_link}}

– {{club_name}}`,
    isDefault: true,
  },
  {
    id: 'reminder',
    name: 'Reminder',
    description: 'Remind riders about the event',
    content: `Hi {{name}},

Quick reminder! {{event_name}} is coming up on {{date}}.

Don't miss out! 🏍️

{{registration_link}}

See you there!`,
    isDefault: false,
  },
  {
    id: 'followup',
    name: 'Follow-up',
    description: 'Follow-up after event',
    content: `Hi {{name}},

Thanks for joining {{event_name}}!

We hope you had a great time. See you at the next one! 🏍️

{{club_name}}`,
    isDefault: false,
  },
];

export default function BulkMessageStep1Templates() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(
    'event-invite'
  );

  const handlePreview = (templateId: string) => {
    const template = TEMPLATES.find((t) => t.id === templateId);
    if (template) {
      toast.success(`Preview: ${template.name}`);
    }
  };

  const handleNext = () => {
    if (!selectedTemplate) {
      toast.error('Please select a template');
      return;
    }
    navigate('/club/bulk-message-step2-preview');
  };

  return (
    <ClubLayout>
      <Header title="Select Template" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Info */}
        <div className="card-base bg-blue-50 border-blue-200 space-y-1">
          <p className="text-xs font-bold text-foreground">Select Message Template</p>
          <p className="text-xs text-muted-foreground">
            Choose a template or create custom message
          </p>
        </div>

        {/* Templates */}
        <div className="space-y-2">
          {TEMPLATES.map((template) => (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              className={`card-base text-left space-y-2 border-2 transition-all ${
                selectedTemplate === template.id
                  ? 'border-primary bg-blue-50'
                  : 'border-border'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    {template.name}
                    {template.isDefault && (
                      <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                        Default
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {template.description}
                  </p>
                </div>
                {selectedTemplate === template.id && (
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                )}
              </div>

              {/* Preview */}
              <div className="bg-white p-2 rounded text-xs text-muted-foreground whitespace-pre-wrap line-clamp-3">
                {template.content}
              </div>

              {/* Action */}
              <Button
                size="sm"
                variant="outline"
                className="w-full text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePreview(template.id);
                }}
              >
                <Eye className="w-3 h-3 mr-1" />
                Preview
              </Button>
            </button>
          ))}
        </div>

        {/* Create Custom */}
        <button className="card-base text-left border-2 border-dashed border-border hover:border-primary transition-colors space-y-2">
          <p className="text-sm font-semibold text-primary">+ Create Custom Template</p>
          <p className="text-xs text-muted-foreground">
            Write your own message with dynamic variables
          </p>
        </button>

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 max-w-md mx-auto">
          <Button onClick={handleNext} className="w-full">
            Next: Preview Message
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
