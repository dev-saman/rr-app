import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Copy, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCreateEventContext } from '@/contexts/CreateEventContext';

export default function CreateEventStep4() {
  const [, navigate] = useLocation();
  const { formData, updateFormData } = useCreateEventContext();
  const [loading, setLoading] = useState(false);
  const [slug, setSlug] = useState(formData.eventName?.toLowerCase().replace(/\s+/g, '-') || 'event-slug');
  const registrationLink = `https://riders-rally.com/${slug}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(registrationLink);
    toast.success('Link copied to clipboard!');
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Event Registration',
        text: 'Register for our event',
        url: registrationLink,
      });
    } else {
      toast.success('Share link copied!');
    }
  };

  const handleNext = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/club/create-event-step5');
    }, 500);
  };

  return (
    <ClubLayout>
      <Header title="Create Event" subtitle="Step 4: Registration Link" showBack />

      <div className="px-4 py-4 space-y-4">
        {/* Progress */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              className={`flex-1 h-1 rounded-full ${
                step <= 4 ? 'bg-primary' : 'bg-secondary'
              }`}
            ></div>
          ))}
        </div>

        {/* Info */}
        <p className="text-sm text-muted-foreground">
          Create a custom URL slug for your registration link
        </p>

        {/* Slug Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            URL Slug
          </label>
          <div className="flex gap-2">
            <span className="flex items-center px-3 bg-secondary rounded text-sm text-muted-foreground">
              riders-rally.com/
            </span>
            <Input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
              placeholder="event-slug"
            />
          </div>
        </div>

        {/* Link Preview */}
        <div className="card-base space-y-3">
          <p className="text-xs text-muted-foreground font-semibold">
            Registration Link Preview
          </p>
          <div className="bg-secondary p-3 rounded border border-border">
            <p className="text-xs font-mono text-muted-foreground truncate">
              {registrationLink}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={handleCopyLink}
              variant="outline"
              size="sm"
              className="w-full"
            >
              <Copy className="w-4 h-4 mr-1" />
              Copy
            </Button>
            <Button
              onClick={handleShareLink}
              size="sm"
              className="w-full"
            >
              <Share2 className="w-4 h-4 mr-1" />
              Share
            </Button>
          </div>
        </div>

        {/* Info */}
        <div className="card-base bg-blue-50 border border-blue-200">
          <p className="text-xs text-blue-900">
            <strong>ℹ️ Tip:</strong> Share this link with riders to register for your event. They can register directly from their phone.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button
            onClick={() => navigate('/club/create-event-step3')}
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
              'Next'
            )}
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
