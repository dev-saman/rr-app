import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { useCreateEventContext } from '@/contexts/CreateEventContext';

export default function CreateEventStep1() {
  const [, navigate] = useLocation();
  const { formData, updateFormData } = useCreateEventContext();
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateFormData({ [name]: value } as any);
  };

  const handleEventTypeChange = (type: 'single' | 'multi') => {
    updateFormData({ isSingleDay: type === 'single' });
  };

  const handleNext = async () => {
    // Validation
    const dateField = formData.isSingleDay ? formData.eventDate : formData.startDate;
    if (!formData.eventName || !dateField || !formData.eventStartTime || !formData.eventVenue || !formData.city) {
      alert('Please fill in all required fields');
      return;
    }

    if (!formData.isSingleDay && !formData.endDate) {
      alert('Please fill in end date for multi-day event');
      return;
    }

    setLoading(true);
    // Ensure startDate is set for multi-day events
    if (!formData.isSingleDay && formData.startDate && !formData.startDate) {
      updateFormData({ startDate: formData.eventDate || formData.startDate });
    }
    setTimeout(() => {
      setLoading(false);
      navigate('/club/create-event-step2');
    }, 500);
  };

  return (
    <ClubLayout>
      <Header title="Create Event" subtitle="Step 1: Basic Details" showBack />

      <div className="px-4 py-4 space-y-6 pb-24">
        {/* Progress */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              className={`flex-1 h-1 rounded-full ${
                step === 1 ? 'bg-primary' : 'bg-secondary'
              }`}
            ></div>
          ))}
        </div>

        {/* SECTION 1: EVENT BASICS */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Event Basics</h3>
          <div className="border-b border-border pb-4">
            <label className="block text-sm font-medium text-foreground mb-2">
              Event Name *
            </label>
            <Input
              type="text"
              name="eventName"
              placeholder="e.g., Spirit of Unity 3.0"
              value={formData.eventName}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
        </div>

        {/* SECTION 2: EVENT TYPE (IMPORTANT) */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Event Type</h3>
          <div className="border-b border-border pb-4 space-y-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="eventType"
                value="single"
                checked={formData.isSingleDay}
                onChange={() => handleEventTypeChange('single')}
                disabled={loading}
                className="w-4 h-4"
              />
              <span className="text-sm text-foreground">Single Day Event</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="eventType"
                value="multi"
                checked={!formData.isSingleDay}
                onChange={() => handleEventTypeChange('multi')}
                disabled={loading}
                className="w-4 h-4"
              />
              <span className="text-sm text-foreground">Multi-Day Event</span>
            </label>
          </div>
        </div>

        {/* SECTION 3: DATE & TIME (SMART UI) */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Date & Time</h3>
          <div className="border-b border-border pb-4 space-y-3">
            {formData.isSingleDay ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Event Date *
                  </label>
                  <Input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Start Date *
                  </label>
                  <Input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    End Date *
                  </label>
                  <Input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Meetup Time (Optional)
              </label>
              <Input
                type="time"
                name="meetupTime"
                value={formData.meetupTime}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Event Start Time *
              </label>
              <Input
                type="time"
                name="eventStartTime"
                value={formData.eventStartTime}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: LOCATION */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Location</h3>
          <div className="border-b border-border pb-4 space-y-3">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Meetup Location (Optional)
              </label>
              <Input
                type="text"
                name="meetupLocation"
                placeholder="e.g., Bandra Reclamation"
                value={formData.meetupLocation}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Event Venue *
              </label>
              <Input
                type="text"
                name="eventVenue"
                placeholder="e.g., Mahalaxmi Racecourse"
                value={formData.eventVenue}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                City *
              </label>
              <Input
                type="text"
                name="city"
                placeholder="e.g., Mumbai"
                value={formData.city}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3 pb-8">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => navigate('/club/dashboard')}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            className="flex-1"
            onClick={handleNext}
            disabled={loading}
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
