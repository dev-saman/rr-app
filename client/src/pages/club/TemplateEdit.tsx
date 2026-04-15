import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Copy } from 'lucide-react';
import { toast } from 'sonner';

const VARIABLES = [
  { key: 'name', label: 'Rider Name' },
  { key: 'event_name', label: 'Event Name' },
  { key: 'date', label: 'Event Date' },
  { key: 'location', label: 'Event Location' },
  { key: 'registration_link', label: 'Registration Link' },
  { key: 'club_name', label: 'Club Name' },
];

export default function TemplateEdit() {
  const [, navigate] = useLocation();
  const [templateName, setTemplateName] = useState('Event Invite');
  const [messageContent, setMessageContent] = useState(
    `Hi {{name}},

You are invited to {{event_name}} 🏍️

📍 {{location}}
📅 {{date}}

Register here:
{{registration_link}}

– {{club_name}}`
  );

  const handleInsertVariable = (variable: string) => {
    const textarea = document.getElementById('message-textarea') as HTMLTextAreaElement;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newContent =
        messageContent.substring(0, start) +
        `{{${variable}}}` +
        messageContent.substring(end);
      setMessageContent(newContent);
      toast.success(`Inserted {{${variable}}}`);
    }
  };

  const handleSave = () => {
    toast.success('Template saved successfully');
    navigate('/club/templates');
  };

  return (
    <ClubLayout>
      <Header title="Edit Template" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Template Name */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-foreground">Template Name</label>
          <input
            type="text"
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
            className="w-full px-3 py-2 border-2 border-border rounded text-sm"
          />
        </div>

        {/* Message Content */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-foreground">Message</label>
          <textarea
            id="message-textarea"
            value={messageContent}
            onChange={(e) => setMessageContent(e.target.value)}
            className="w-full px-3 py-2 border-2 border-border rounded text-sm font-mono resize-none h-40"
          />
        </div>

        {/* Dynamic Field Picker */}
        <div className="card-base border-2 border-blue-200 bg-blue-50 space-y-2">
          <p className="text-xs font-bold text-foreground">Insert Variable</p>
          <p className="text-xs text-muted-foreground">
            Tap a variable to insert at cursor position
          </p>
          <div className="flex flex-wrap gap-2">
            {VARIABLES.map((variable) => (
              <button
                key={variable.key}
                onClick={() => handleInsertVariable(variable.key)}
                className="inline-flex items-center gap-1 px-2 py-1 bg-white border border-blue-300 rounded text-xs font-semibold text-primary hover:bg-blue-50 transition-colors"
              >
                <span>[{variable.key}]</span>
                <Copy className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="card-base space-y-2">
          <p className="text-xs font-bold text-foreground">Preview</p>
          <div className="bg-gray-50 p-3 rounded text-xs text-muted-foreground whitespace-pre-wrap">
            {messageContent}
          </div>
        </div>

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 max-w-md mx-auto space-y-2">
          <Button onClick={handleSave} className="w-full">
            Save Template
          </Button>
          <Button
            onClick={() => navigate('/club/templates')}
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
