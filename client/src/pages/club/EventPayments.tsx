import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useEventContext } from '@/contexts/EventContext';
import { dummyRiders } from '@/lib/dummyData';
import { Search, Download, Upload, Edit2, Check, X } from 'lucide-react';
import { toast } from 'sonner';

export default function EventPayments() {
  const [location, navigate] = useLocation();
  const { selectedEvent } = useEventContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRiders, setSelectedRiders] = useState<Set<string>>(new Set());
  const [bulkUpdateMode, setBulkUpdateMode] = useState(false);
  const [bulkAmount, setBulkAmount] = useState('');
  const [bulkCategory, setBulkCategory] = useState('');
  const [editingRiderId, setEditingRiderId] = useState<string | null>(null);
  const [editAmount, setEditAmount] = useState('');

  // Get payment filter from URL params
  const params = new URLSearchParams(location.split('?')[1] || '');
  const paymentFilter = params.get('paymentFilter') as 'paid' | 'partial' | 'pending' | null;

  if (!selectedEvent || selectedEvent.eventType !== 'paid') {
    return null;
  }

  const eventRiders = dummyRiders.filter((r) => r.eventId === selectedEvent.id);

  const filteredRiders = eventRiders.filter((rider) => {
    const matchesSearch =
      rider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rider.phone.includes(searchTerm) ||
      rider.qrId.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    // Apply payment status filter if present
    if (paymentFilter) {
      return rider.paymentRecord?.paymentStatus === paymentFilter;
    }

    return true;
  });

  const handleSelectRider = (riderId: string) => {
    const newSelected = new Set(selectedRiders);
    if (newSelected.has(riderId)) {
      newSelected.delete(riderId);
    } else {
      newSelected.add(riderId);
    }
    setSelectedRiders(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedRiders.size === filteredRiders.length) {
      setSelectedRiders(new Set());
    } else {
      setSelectedRiders(new Set(filteredRiders.map((r) => r.id)));
    }
  };

  const handleBulkUpdate = () => {
    if (selectedRiders.size === 0) {
      toast.error('Please select riders first');
      return;
    }
    if (!bulkAmount || !bulkCategory) {
      toast.error('Please enter amount and select category');
      return;
    }
    toast.success(`Updated payment for ${selectedRiders.size} riders`);
    setSelectedRiders(new Set());
    setBulkAmount('');
    setBulkCategory('');
    setBulkUpdateMode(false);
  };

  const handleSingleUpdate = (riderId: string) => {
    if (!editAmount) {
      toast.error('Please enter amount');
      return;
    }
    toast.success('Payment updated');
    setEditingRiderId(null);
    setEditAmount('');
  };

  const totalDue = eventRiders.reduce((sum, r) => sum + (r.paymentRecord?.amountDue || 0), 0);
  const totalPaid = eventRiders.reduce((sum, r) => sum + (r.paymentRecord?.amountPaid || 0), 0);
  const totalPending = totalDue - totalPaid;

  return (
    <ClubLayout>
      <Header title={`${selectedEvent.name} - Payments${paymentFilter ? ` (${paymentFilter.charAt(0).toUpperCase() + paymentFilter.slice(1)})` : ''}`} />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-2">
          <div className="card-base text-center space-y-1">
            <p className="text-lg font-bold text-primary">₹{totalDue}</p>
            <p className="text-xs text-muted-foreground">Total Due</p>
          </div>
          <div className="card-base text-center space-y-1">
            <p className="text-lg font-bold text-green-600">₹{totalPaid}</p>
            <p className="text-xs text-muted-foreground">Total Paid</p>
          </div>
          <div className="card-base text-center space-y-1">
            <p className="text-lg font-bold text-orange-600">₹{totalPending}</p>
            <p className="text-xs text-muted-foreground">Pending</p>
          </div>
        </div>

        {/* Payment Status Filter Indicator */}
        {paymentFilter && (
          <div className="flex gap-2 pb-2 items-center">
            <Button
              onClick={() => navigate(`/club/event-payments/${selectedEvent.id}`)}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              Clear Filter
            </Button>
            <span className="text-xs text-muted-foreground">
              Showing {paymentFilter} payments only ({filteredRiders.length} riders)
            </span>
          </div>
        )}

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, phone, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Bulk Update Section */}
        {bulkUpdateMode && (
          <div className="card-base bg-blue-50 border-blue-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm">Bulk Update Payment</h3>
              <button
                onClick={() => setBulkUpdateMode(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <div>
                <label className="text-xs font-medium text-foreground">Category</label>
                <select
                  value={bulkCategory}
                  onChange={(e) => setBulkCategory(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-border rounded text-sm"
                >
                  <option value="">Select category...</option>
                  {selectedEvent.priceCategories?.map((cat) => (
                    <option key={cat.id} value={cat.label}>
                      {cat.label} (₹{cat.amount})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-foreground">Payment Amount</label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={bulkAmount}
                  onChange={(e) => setBulkAmount(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleBulkUpdate}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  Update {selectedRiders.size} Riders
                </Button>
                <Button
                  onClick={() => setBulkUpdateMode(false)}
                  variant="outline"
                  size="sm"
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={() => setBulkUpdateMode(true)}
            variant={selectedRiders.size > 0 ? 'default' : 'outline'}
            size="sm"
            disabled={selectedRiders.size === 0}
            className="flex-1"
          >
            Bulk Update ({selectedRiders.size})
          </Button>
          <Button
            onClick={() => toast.success('Downloading payment report...')}
            variant="outline"
            size="sm"
            className="flex-1"
          >
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
        </div>

        {/* Select All */}
        <div className="flex items-center gap-2">
          <Checkbox
            checked={selectedRiders.size === filteredRiders.length && filteredRiders.length > 0}
            onCheckedChange={handleSelectAll}
          />
          <span className="text-sm text-muted-foreground">
            Select All ({filteredRiders.length})
          </span>
        </div>

        {/* Riders List */}
        <div className="space-y-2">
          {filteredRiders.map((rider) => (
            <div key={rider.id} className="card-base space-y-2">
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={selectedRiders.has(rider.id)}
                  onCheckedChange={() => handleSelectRider(rider.id)}
                  className="mt-1"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">{rider.name}</h4>
                      <p className="text-xs text-muted-foreground">{rider.phone}</p>
                    </div>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      rider.paymentRecord?.paymentStatus === 'paid'
                        ? 'bg-green-100 text-green-700'
                        : rider.paymentRecord?.paymentStatus === 'partial'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {rider.paymentRecord?.paymentStatus === 'paid' ? 'Paid' : rider.paymentRecord?.paymentStatus === 'partial' ? 'Partial' : 'Pending'}
                    </span>
                  </div>

                  {/* Payment Details */}
                  <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-muted-foreground">Category</span>
                      <p className="font-medium text-foreground">{rider.priceCategory}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Due</span>
                      <p className="font-medium text-foreground">₹{rider.paymentRecord?.amountDue}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Paid</span>
                      <p className="font-medium text-foreground">₹{rider.paymentRecord?.amountPaid}</p>
                    </div>
                  </div>

                  {/* Pending Amount */}
                  {rider.paymentRecord && rider.paymentRecord.amountDue > rider.paymentRecord.amountPaid && (
                    <div className="mt-2 p-2 bg-yellow-50 rounded text-xs">
                      <span className="text-muted-foreground">Pending: </span>
                      <span className="font-semibold text-yellow-700">
                        ₹{rider.paymentRecord.amountDue - rider.paymentRecord.amountPaid}
                      </span>
                    </div>
                  )}

                  {/* Edit Mode */}
                  {editingRiderId === rider.id ? (
                    <div className="mt-2 flex gap-2">
                      <Input
                        type="number"
                        placeholder="Enter payment amount"
                        value={editAmount}
                        onChange={(e) => setEditAmount(e.target.value)}
                        className="flex-1 h-8 text-xs"
                      />
                      <Button
                        onClick={() => handleSingleUpdate(rider.id)}
                        size="sm"
                        className="h-8 px-2"
                      >
                        <Check className="w-3 h-3" />
                      </Button>
                      <Button
                        onClick={() => setEditingRiderId(null)}
                        variant="outline"
                        size="sm"
                        className="h-8 px-2"
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ) : (
                    <Button
                      onClick={() => {
                        setEditingRiderId(rider.id);
                        setEditAmount('');
                      }}
                      variant="outline"
                      size="sm"
                      className="mt-2 w-full h-8 text-xs"
                    >
                      <Edit2 className="w-3 h-3 mr-1" />
                      Update Payment
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ClubLayout>
  );
}
