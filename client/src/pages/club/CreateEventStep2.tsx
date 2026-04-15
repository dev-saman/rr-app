import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import { useCreateEventContext, type PriceCategory } from '@/contexts/CreateEventContext';

export default function CreateEventStep2() {
  const [, navigate] = useLocation();
  const { formData, updateFormData } = useCreateEventContext();
  const [loading, setLoading] = useState(false);
  const [eventType, setEventType] = useState<'free' | 'paid'>(formData.eventType);
  const [priceCategories, setPriceCategories] = useState<PriceCategory[]>(
    formData.priceCategories.length > 0
      ? formData.priceCategories
      : [{ id: '1', label: 'Rider', amount: 0, isDefault: true }]
  );

  const handleAddCategory = () => {
    if (priceCategories.length < 5) {
      const newId = Math.random().toString(36).substr(2, 9);
      setPriceCategories([
        ...priceCategories,
        { id: newId, label: '', amount: 0, isDefault: false },
      ]);
    }
  };

  const handleRemoveCategory = (id: string) => {
    if (priceCategories.length > 1) {
      const updated = priceCategories.filter((cat) => cat.id !== id);
      // If removed category was default, set first as default
      if (updated.length > 0 && !updated.some((cat) => cat.isDefault)) {
        updated[0].isDefault = true;
      }
      setPriceCategories(updated);
    }
  };

  const handleCategoryChange = (
    id: string,
    field: 'label' | 'amount' | 'isDefault',
    value: string | number | boolean
  ) => {
    setPriceCategories(
      priceCategories.map((cat) => {
        if (cat.id === id) {
          if (field === 'isDefault' && value === true) {
            // Unset other defaults
            return { ...cat, [field]: value };
          }
          return { ...cat, [field]: value };
        }
        if (field === 'isDefault' && value === true) {
          return { ...cat, isDefault: false };
        }
        return cat;
      })
    );
  };

  const handleNext = async () => {
    if (eventType === 'paid') {
      // Validate price categories
      if (priceCategories.length === 0) {
        alert('Please add at least one price category');
        return;
      }
      if (!priceCategories.some((cat) => cat.label.trim())) {
        alert('Please fill in all category labels');
        return;
      }
      if (!priceCategories.some((cat) => cat.amount > 0)) {
        alert('Please set prices for all categories');
        return;
      }
      if (!priceCategories.some((cat) => cat.isDefault)) {
        alert('Please set a default price category');
        return;
      }
    }

    // Save to context
    updateFormData({
      eventType: eventType,
      priceCategories: eventType === 'paid' ? priceCategories : [],
    });

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Navigate to step 3
      navigate('/club/create-event-step3');
    }, 500);
  };

  return (
    <ClubLayout>
      <Header title="Create Event" subtitle="Step 2: Event Type & Pricing" showBack />

      <div className="px-4 py-4 space-y-6 pb-24">
        {/* Progress */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              className={`flex-1 h-1 rounded-full ${
                step <= 2 ? 'bg-primary' : 'bg-secondary'
              }`}
            ></div>
          ))}
        </div>

        {/* Event Type Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Event Type</h3>
          <div className="border-b border-border pb-4 space-y-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="eventType"
                value="free"
                checked={eventType === 'free'}
                onChange={() => {
                  setEventType('free');
                  setPriceCategories([]);
                }}
                disabled={loading}
                className="w-4 h-4"
              />
              <span className="text-sm text-foreground">Free Event</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="eventType"
                value="paid"
                checked={eventType === 'paid'}
                onChange={() => {
                  setEventType('paid');
                  if (priceCategories.length === 0) {
                    setPriceCategories([{ id: '1', label: 'Rider', amount: 0, isDefault: true }]);
                  }
                }}
                disabled={loading}
                className="w-4 h-4"
              />
              <span className="text-sm text-foreground">Paid Event</span>
            </label>
          </div>
        </div>

        {/* Price Categories Section - Only for Paid Events */}
        {eventType === 'paid' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Price Categories</h3>
            <p className="text-xs text-muted-foreground">
              Add up to 5 categories (e.g., Rider, Pillion, Group). Set one as default.
            </p>

            <div className="space-y-3 border-b border-border pb-4">
              {priceCategories.map((category, index) => (
                <div key={category.id} className="space-y-2 p-3 bg-secondary rounded-lg">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      Category {index + 1}
                    </span>
                    {priceCategories.length > 1 && (
                      <button
                        onClick={() => handleRemoveCategory(category.id)}
                        className="text-red-600 hover:text-red-700"
                        disabled={loading}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">
                        Label *
                      </label>
                      <Input
                        type="text"
                        placeholder="e.g., Rider"
                        value={category.label}
                        onChange={(e) =>
                          handleCategoryChange(category.id, 'label', e.target.value)
                        }
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-foreground mb-1">
                        Price (₹) *
                      </label>
                      <Input
                        type="number"
                        placeholder="0"
                        value={category.amount}
                        onChange={(e) =>
                          handleCategoryChange(
                            category.id,
                            'amount',
                            parseInt(e.target.value) || 0
                          )
                        }
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="defaultCategory"
                      checked={category.isDefault}
                      onChange={() =>
                        handleCategoryChange(category.id, 'isDefault', true)
                      }
                      disabled={loading}
                      className="w-4 h-4"
                    />
                    <span className="text-xs text-foreground">Set as default</span>
                  </label>
                </div>
              ))}

              {priceCategories.length < 5 && (
                <Button
                  onClick={handleAddCategory}
                  variant="outline"
                  className="w-full"
                  disabled={loading}
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Category
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button
            onClick={() => navigate('/club/create-event-step1')}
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
