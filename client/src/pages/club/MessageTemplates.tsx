import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';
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
    usageCount: 350,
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
    usageCount: 120,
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
    usageCount: 45,
  },
];

export default function MessageTemplates() {
  const [, navigate] = useLocation();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const handlePreview = (templateId: string) => {
    setSelectedTemplate(templateId);
    toast.success('Preview opened');
  };



  return (
    <ClubLayout>
      <Header title="Message Templates" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Templates List */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-foreground uppercase">Your Templates</p>

          {TEMPLATES.map((template) => (
            <div
              key={template.id}
              className="card-base space-y-2"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {template.name}
                    </p>
                    {template.isDefault && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {template.description}
                  </p>
                </div>
              </div>

              {/* Preview */}
              <div className="bg-gray-50 p-2 rounded text-xs text-muted-foreground whitespace-pre-wrap line-clamp-3">
                {template.content}
              </div>

              {/* Usage Stats */}
              <div className="text-xs text-muted-foreground">
                Used {template.usageCount} times
              </div>

              {/* Actions */}
              <Button
                onClick={() => handlePreview(template.id)}
                size="sm"
                variant="outline"
                className="w-full"
              >
                <Eye className="w-3 h-3 mr-1" />
                Preview
              </Button>
            </div>
          ))}
        </div>

        {/* Available Variables */}
        <div className="card-base border-2 border-blue-200 bg-blue-50 space-y-2">
          <p className="text-xs font-bold text-foreground">Available Variables</p>
          <p className="text-xs text-muted-foreground">
            Use these in your templates (they'll be replaced with actual values):
          </p>
          <div className="flex flex-wrap gap-1">
            {[
              'name',
              'event_name',
              'date',
              'location',
              'registration_link',
              'club_name',
            ].map((variable) => (
              <span
                key={variable}
                className="inline-block px-2 py-1 bg-white border border-blue-200 rounded text-xs font-mono text-primary"
              >
                {'{'}
                {variable}
                {'}'}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ClubLayout>
  );
}
