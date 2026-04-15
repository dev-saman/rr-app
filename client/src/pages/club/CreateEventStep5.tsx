import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCreateEventContext } from '@/contexts/CreateEventContext';

export default function CreateEventStep5() {
  const [, navigate] = useLocation();
  const { formData, resetFormData } = useCreateEventContext();
  const [loading, setLoading] = useState(false);
  const [isCreated, setIsCreated] = useState(false);

  const handleCreateEvent = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsCreated(true);
      toast.success('Event created successfully!');
      // Reset form after creation
      setTimeout(() => {
        resetFormData();
      }, 2000);
    }, 1500);
  };

  const handleViewEvent = () => {
    navigate('/club/events');
  };

  const handleShareLink = () => {
    const registrationLink = 'https://riders-rally.com/spirit-of-unity-3';
    if (navigator.share) {
      navigator.share({
        title: 'Event Registration',
        text: 'Register for our event',
        url: registrationLink,
      });
    } else {
      navigator.clipboard.writeText(registrationLink);
      toast.success('Link copied to clipboard!');
    }
  };

  if (isCreated) {
    return (
      <ClubLayout>
        <Header title="Event Created" />

        <div className="px-4 py-8 space-y-6 flex flex-col items-center justify-center min-h-[60vh]">
          {/* Success Icon */}
          <CheckCircle className="w-16 h-16 text-green-600" />

          {/* Message */}
          <div className="text-center space-y-2">
            <h2 className="text-heading text-2xl font-bold text-foreground">
              Event Created!
            </h2>
            <p className="text-muted-foreground">
              Your event is now live and ready for registrations
            </p>
          </div>

          {/* Event Summary */}
          <div className="card-base w-full space-y-2">
            <div>
              <p className="text-xs text-muted-foreground">Event Name</p>
              <p className="text-sm font-semibold text-foreground">
                {formData.eventName || 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Registration Link</p>
              <p className="text-xs font-mono text-primary truncate">
                https://riders-rally.com/{formData.eventName?.toLowerCase().replace(/\s+/g, '-') || 'event-slug'}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="w-full space-y-2">
            <Button
              onClick={handleShareLink}
              className="w-full"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Registration Link
            </Button>
            <Button
              onClick={handleViewEvent}
              variant="outline"
              className="w-full"
            >
              View All Events
            </Button>
          </div>
        </div>
      </ClubLayout>
    );
  }

  return (
    <ClubLayout>
      <Header title="Create Event" subtitle="Step 5: Confirmation" showBack />

      <div className="px-4 py-4 space-y-4">
        {/* Progress */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              className={`flex-1 h-1 rounded-full ${
                step <= 5 ? 'bg-primary' : 'bg-secondary'
              }`}
            ></div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-3">
          <h3 className="text-heading text-base font-semibold text-foreground">
            Review Your Event
          </h3>

          <div className="card-base space-y-3">
            <div>
              <p className="text-xs text-muted-foreground">Event Name</p>
              <p className="text-sm font-semibold text-foreground">
                {formData.eventName || 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Event Type</p>
              <p className="text-sm font-semibold text-foreground capitalize">
                {formData.eventType}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Date & Time</p>
              <p className="text-sm font-semibold text-foreground">
                {formData.isSingleDay ? formData.startDate : `${formData.startDate} - ${formData.endDate}`} at {formData.eventStartTime}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Venue</p>
              <p className="text-sm font-semibold text-foreground">
                {formData.eventVenue}, {formData.city}
              </p>
            </div>
            {formData.meetupLocation && (
              <div>
                <p className="text-xs text-muted-foreground">Meetup Point</p>
                <p className="text-sm font-semibold text-foreground">
                  {formData.meetupLocation}
                </p>
              </div>
            )}
            <div>
              <p className="text-xs text-muted-foreground">QR Actions</p>
              <p className="text-sm font-semibold text-foreground">
                {formData.qrActions?.map(a => a.label).join(', ') || 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button
            onClick={() => navigate('/club/create-event-step4')}
            variant="outline"
            className="flex-1"
            disabled={loading}
          >
            Back
          </Button>
          <Button
            onClick={handleCreateEvent}
            disabled={loading}
            className="flex-1"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Creating...
              </>
            ) : (
              'Create Event'
            )}
          </Button>
        </div>
      </div>
    </ClubLayout>
  );
}
