import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { RiderCard } from '@/components/RiderCard';
import { StatusBadge } from '@/components/StatusBadge';
import { dummyRiders, dummyEvents } from '@/lib/dummyData';
import { useEventContext } from '@/contexts/EventContext';
import {
  Search,
  Send,
  QrCode,
  Filter,
  CheckCircle,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

export default function RidersEnhanced() {
  const [, navigate] = useLocation();
  const { selectedEvent } = useEventContext() || { selectedEvent: null };
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRiders, setSelectedRiders] = useState<Set<string>>(new Set());
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'checked_in'>('all');
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedRiderForPayment, setSelectedRiderForPayment] = useState<string | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');

  const isPaidEvent = selectedEvent?.eventType === 'paid';

  const filteredRiders = dummyRiders.filter((rider) => {
    const matchesSearch = rider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rider.qrId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || rider.status === filterStatus;
    return matchesSearch && matchesStatus;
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

  const handleClearSelection = () => {
    setSelectedRiders(new Set());
  };

  const handleSendInvite = () => {
    if (selectedRiders.size === 0) {
      toast.error('Please select riders first');
      return;
    }
    toast.success(`Sending invites to ${selectedRiders.size} riders...`);
    navigate('/club/send-invite');
  };

  const handleUpdatePayment = (riderId: string) => {
    setSelectedRiderForPayment(riderId);
    setPaymentModalOpen(true);
  };

  const handleSavePayment = () => {
    if (!paymentAmount || isNaN(Number(paymentAmount))) {
      toast.error('Please enter a valid amount');
      return;
    }
    toast.success(`Payment updated for rider`);
    setPaymentModalOpen(false);
    setPaymentAmount('');
    setSelectedRiderForPayment(null);
  };

  const isAllSelected = selectedRiders.size === filteredRiders.length && filteredRiders.length > 0;
  const selectedRiderData = dummyRiders.find(r => r.id === selectedRiderForPayment);

  return (
    <ClubLayout>
      <Header title="Riders List" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <Button
            onClick={() => setFilterStatus('all')}
            variant={filterStatus === 'all' ? 'default' : 'outline'}
            size="sm"
          >
            All ({dummyRiders.length})
          </Button>
          <Button
            onClick={() => setFilterStatus('pending')}
            variant={filterStatus === 'pending' ? 'default' : 'outline'}
            size="sm"
          >
            Pending ({dummyRiders.filter((r) => r.status === 'pending').length})
          </Button>
          <Button
            onClick={() => setFilterStatus('checked_in')}
            variant={filterStatus === 'checked_in' ? 'default' : 'outline'}
            size="sm"
          >
            Checked-in ({dummyRiders.filter((r) => r.status === 'checked_in').length})
          </Button>
        </div>

        {/* Bulk Selection Toolbar */}
        {selectedRiders.size > 0 && (
          <div className="card-base bg-blue-50 border-blue-200 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">
                {selectedRiders.size} selected
              </p>
              <button
                onClick={handleClearSelection}
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                Clear
              </button>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleSendInvite}
                className="flex-1"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Invite ({selectedRiders.size})
              </Button>
            </div>
          </div>
        )}

        {/* Riders List */}
        <div className="space-y-2">
          {filteredRiders.length > 0 ? (
            filteredRiders.map((rider) => (
              <RiderCard
                key={rider.id}
                rider={rider}
                onViewQR={() => navigate(`/club/riders`)}
                onSelect={() => handleSelectRider(rider.id)}
                onUpdatePayment={handleUpdatePayment}
                isPaidEvent={isPaidEvent}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No riders found</p>
            </div>
          )}
        </div>
      </div>

      {/* Payment Update Modal */}
      <Dialog open={paymentModalOpen} onOpenChange={setPaymentModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Payment</DialogTitle>
          </DialogHeader>
          
          {selectedRiderData && (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-foreground">{selectedRiderData.name}</p>
                <p className="text-xs text-muted-foreground">{selectedRiderData.phone}</p>
              </div>

              {selectedRiderData.paymentRecord && (
                <div className="bg-secondary p-3 rounded-lg space-y-2">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Due</p>
                      <p className="font-semibold">₹{selectedRiderData.paymentRecord.amountDue}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Paid</p>
                      <p className="font-semibold">₹{selectedRiderData.paymentRecord.amountPaid}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Pending</p>
                      <p className="font-semibold">₹{selectedRiderData.paymentRecord.amountDue - selectedRiderData.paymentRecord.amountPaid}</p>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Amount Received (₹)
                </label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setPaymentModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSavePayment}>
              Save Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ClubLayout>
  );
}
