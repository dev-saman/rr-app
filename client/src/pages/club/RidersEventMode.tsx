import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useEventContext } from '@/contexts/EventContext';
import { dummyRiders } from '@/lib/dummyData';
import { Search, QrCode, Send, Edit2, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';

export default function RidersEventMode() {
  const [location, navigate] = useLocation();
  const { selectedEvent } = useEventContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all'); // all, riders, pillion, checked-in, pending
  const [selectedRiders, setSelectedRiders] = useState<Set<string>>(new Set());
  const [riders, setRiders] = useState(dummyRiders);
  const [editingRiderId, setEditingRiderId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState({ name: '', email: '', phone: '' });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  // Get filter from URL params if present
  const params = new URLSearchParams(location.split('?')[1] || '');
  const urlFilter = params.get('filter');
  if (urlFilter && urlFilter !== filterType) {
    setFilterType(urlFilter);
  }

  if (!selectedEvent) {
    return (
      <ClubLayout>
        <Header title="Riders" showScanQR={true} />
        <div className="px-4 py-8 text-center">
          <p className="text-muted-foreground">No event selected</p>
        </div>
      </ClubLayout>
    );
  }

  const eventRiders = riders.filter((r) => r.eventId === selectedEvent.id);

  let filteredRiders = eventRiders.filter((rider) => {
    const matchesSearch =
      rider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rider.qrId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rider.phone.includes(searchTerm);

    if (!matchesSearch) return false;

    // Filter by type
    if (filterType === 'riders') return !rider.isPillion;
    if (filterType === 'pillion') return rider.isPillion;
    if (filterType === 'checked-in') return rider.status === 'checked_in';
    if (filterType === 'pending') return rider.status === 'pending';

    return true; // 'all'
  });

  const toggleRider = (riderId: string) => {
    const newSelected = new Set(selectedRiders);
    if (newSelected.has(riderId)) {
      newSelected.delete(riderId);
    } else {
      newSelected.add(riderId);
    }
    setSelectedRiders(newSelected);
  };

  const toggleAllRiders = () => {
    if (selectedRiders.size === filteredRiders.length) {
      setSelectedRiders(new Set());
    } else {
      setSelectedRiders(new Set(filteredRiders.map((r) => r.id)));
    }
  };

  const handleEditClick = (riderId: string) => {
    const rider = riders.find((r) => r.id === riderId);
    if (rider) {
      setEditingRiderId(riderId);
      setEditFormData({ name: rider.name, email: rider.email, phone: rider.phone });
    }
  };

  const handleSaveEdit = () => {
    if (!editingRiderId) return;
    
    if (!editFormData.name.trim() || !editFormData.email.trim() || !editFormData.phone.trim()) {
      toast.error('All fields are required');
      return;
    }

    setRiders((prev) =>
      prev.map((rider) =>
        rider.id === editingRiderId
          ? { ...rider, name: editFormData.name, email: editFormData.email, phone: editFormData.phone }
          : rider
      )
    );

    setEditingRiderId(null);
    toast.success('Rider updated successfully');
  };

  const handleDeleteClick = (riderId: string) => {
    setShowDeleteConfirm(riderId);
  };

  const handleConfirmDelete = (riderId: string) => {
    setRiders((prev) => prev.filter((rider) => rider.id !== riderId));
    setShowDeleteConfirm(null);
    toast.success('Rider deleted successfully');
  };

  const getFilterLabel = () => {
    switch (filterType) {
      case 'riders':
        return 'Total Riders';
      case 'pillion':
        return 'Total Pillion';
      case 'checked-in':
        return 'Checked-in';
      case 'pending':
        return 'Pending';
      default:
        return 'All Riders';
    }
  };

  return (
    <ClubLayout>
      <Header title="Riders" showScanQR={true} />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Mode Badge */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-foreground">
              {getFilterLabel()}
            </p>
            <p className="text-xs text-muted-foreground">Event: {selectedEvent.name}</p>
          </div>
          <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded">
            {filteredRiders.length} riders
          </span>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, QR ID, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { value: 'all', label: 'All' },
            { value: 'riders', label: 'Riders' },
            { value: 'pillion', label: 'Pillion' },
            { value: 'checked-in', label: 'Checked-in' },
            { value: 'pending', label: 'Pending' },
          ].map((filter) => (
            <Button
              key={filter.value}
              variant={filterType === filter.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterType(filter.value)}
              className="whitespace-nowrap"
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Select All */}
        {filteredRiders.length > 0 && (
          <div className="flex items-center gap-2 p-2 bg-secondary rounded">
            <Checkbox
              checked={selectedRiders.size === filteredRiders.length && filteredRiders.length > 0}
              onCheckedChange={toggleAllRiders}
            />
            <span className="text-sm font-medium text-foreground">
              Select All ({filteredRiders.length})
            </span>
          </div>
        )}

        {/* Riders List */}
        {filteredRiders.length > 0 ? (
          <div className="space-y-2">
            {filteredRiders.map((rider) => (
              <div
                key={rider.id}
                className="card-base flex items-start gap-3 p-3 hover:bg-secondary transition-colors relative"
              >
                <Checkbox
                  checked={selectedRiders.has(rider.id)}
                  onCheckedChange={() => toggleRider(rider.id)}
                  className="mt-1"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground">{rider.name}</p>
                    {rider.isPillion && (
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">
                        Pillion
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">📞 {rider.phone}</p>
                  <p className="text-xs text-muted-foreground">✉️ {rider.email}</p>
                  <p className="text-xs text-muted-foreground mt-1">ID: {rider.qrId}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(`/club/rider-profile/${rider.id}`)}
                    className="p-2 h-auto"
                    title="View QR"
                  >
                    <QrCode className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditClick(rider.id)}
                    className="p-2 h-auto"
                    title="Edit rider"
                  >
                    <Edit2 className="w-4 h-4 text-muted-foreground" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteClick(rider.id)}
                    className="p-2 h-auto hover:bg-red-50"
                    title="Delete rider"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No riders found</p>
          </div>
        )}

        {/* Bulk Actions */}
        {selectedRiders.size > 0 && (
          <div className="fixed bottom-20 left-0 right-0 px-4 py-3 bg-white border-t border-border">
            <Button
              onClick={() => navigate(`/club/bulk-invite-step1?riders=${Array.from(selectedRiders).join(',')}`)}
              className="w-full flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send Invite ({selectedRiders.size})
            </Button>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingRiderId && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50">
          <div className="bg-white w-full rounded-t-lg p-4 space-y-4 animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Edit Rider</h3>
              <button
                onClick={() => setEditingRiderId(null)}
                className="p-1 hover:bg-secondary rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-foreground">Name</label>
                <Input
                  type="text"
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  placeholder="Rider name"
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input
                  type="email"
                  value={editFormData.email}
                  onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                  placeholder="Email address"
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Phone</label>
                <Input
                  type="tel"
                  value={editFormData.phone}
                  onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                  placeholder="Phone number"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                onClick={() => setEditingRiderId(null)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveEdit}
                className="flex-1"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50">
          <div className="bg-white w-full rounded-t-lg p-4 space-y-4 animate-in slide-in-from-bottom">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Delete Rider?</h3>
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="p-1 hover:bg-secondary rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-muted-foreground">
              Are you sure you want to delete this rider from your contacts? This action cannot be undone.
            </p>

            <div className="flex gap-2 pt-2">
              <Button
                onClick={() => setShowDeleteConfirm(null)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleConfirmDelete(showDeleteConfirm)}
                variant="destructive"
                className="flex-1"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </ClubLayout>
  );
}
