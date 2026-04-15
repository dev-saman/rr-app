import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Plus, Trash2, GripVertical } from 'lucide-react';
import { useCreateEventContext } from '@/contexts/CreateEventContext';

const defaultButtons = [
  { id: '1', label: 'Check-in', color: 'bg-green-500' },
  { id: '2', label: 'Food Collected', color: 'bg-blue-500' },
  { id: '3', label: 'Goodies Collected', color: 'bg-purple-500' },
];

export default function CreateEventStep3() {
  const [, navigate] = useLocation();
  const { formData, updateFormData } = useCreateEventContext();
  const [loading, setLoading] = useState(false);
  const [buttons, setButtons] = useState(formData.qrActions || defaultButtons);
  const [newButtonLabel, setNewButtonLabel] = useState('');

  const handleAddButton = () => {
    if (!newButtonLabel.trim()) return;
    const colors = ['bg-red-500', 'bg-yellow-500', 'bg-indigo-500', 'bg-pink-500'];
    const newButton = {
      id: Date.now().toString(),
      label: newButtonLabel,
      color: colors[buttons.length % colors.length],
    };
    setButtons([...buttons, newButton]);
    setNewButtonLabel('');
  };

  const handleRemoveButton = (id: string) => {
    setButtons(buttons.filter((b) => b.id !== id));
  };

  const handleNext = async () => {
    if (buttons.length === 0) {
      alert('Please add at least one action button');
      return;
    }
    updateFormData({ qrActions: buttons });
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/club/create-event-step4');
    }, 500);
  };

  return (
    <ClubLayout>
      <Header title="Create Event" subtitle="Step 3: QR Actions" showBack />

      <div className="px-4 py-4 space-y-4">
        {/* Progress */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              className={`flex-1 h-1 rounded-full ${
                step <= 3 ? 'bg-primary' : 'bg-secondary'
              }`}
            ></div>
          ))}
        </div>

        {/* Info */}
        <p className="text-sm text-muted-foreground">
          Define action buttons that appear when scanning rider QR codes
        </p>

        {/* Current Buttons */}
        <div className="space-y-2">
          {buttons.map((btn) => (
            <div
              key={btn.id}
              className="card-base flex items-center gap-3"
            >
              <GripVertical className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <div className={`w-8 h-8 rounded ${btn.color}`}></div>
              <p className="text-sm font-medium text-foreground flex-1">
                {btn.label}
              </p>
              <button
                onClick={() => handleRemoveButton(btn.id)}
                className="p-1 hover:bg-secondary rounded transition-colors"
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </button>
            </div>
          ))}
        </div>

        {/* Add New Button */}
        <div className="card-base space-y-2">
          <p className="text-sm font-medium text-foreground">Add Custom Button</p>
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Button label"
              value={newButtonLabel}
              onChange={(e) => setNewButtonLabel(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleAddButton();
              }}
            />
            <Button
              onClick={handleAddButton}
              size="sm"
              variant="outline"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button
            onClick={() => navigate('/club/create-event-step2')}
            variant="outline"
            className="flex-1"
            disabled={loading}
          >
            Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={loading}
            className="flex-1"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Next
              </>
            ) : (
              'Next →'
            )}
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
