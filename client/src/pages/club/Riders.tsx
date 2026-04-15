import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { RiderCard } from '@/components/RiderCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, QrCode, X } from 'lucide-react';
import { dummyRiders } from '@/lib/dummyData';
import { toast } from 'sonner';

export default function ClubRiders() {
  const [, navigate] = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'checked_in'>('all');
  const [selectedRiderId, setSelectedRiderId] = useState<string | null>(null);
  const [riders, setRiders] = useState(dummyRiders);
  const [editingRiderId, setEditingRiderId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState({ name: '', email: '', phone: '' });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const filteredRiders = useMemo(() => {
    return riders.filter((rider) => {
      const matchesSearch =
        rider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rider.phone.includes(searchTerm) ||
        rider.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || rider.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [riders, searchTerm, filterStatus]);

  const handleViewQR = (riderId: string) => {
    setSelectedRiderId(riderId);
    // In a real app, this would open a QR scanner or display modal
  };

  const handleRiderSelect = (riderId: string) => {
    // Navigate to rider details
    console.log('View rider:', riderId);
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

  return (
    <ClubLayout>
      <Header title="Riders" subtitle={`${filteredRiders.length} riders`} />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, phone, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {(['all', 'pending', 'checked_in'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filterStatus === status
                  ? 'bg-primary text-white'
                  : 'bg-secondary text-foreground hover:bg-muted'
              }`}
            >
              {status === 'all'
                ? 'All'
                : status === 'pending'
                  ? 'Pending'
                  : 'Checked-in'}
            </button>
          ))}
        </div>

        {/* QR Scanner Button */}
        <Button
          onClick={() => navigate('/club/scanner')}
          className="w-full"
          variant="outline"
        >
          <QrCode className="w-4 h-4 mr-2" />
          Open QR Scanner
        </Button>

        {/* Riders List */}
        <div className="space-y-2">
          {filteredRiders.length > 0 ? (
            filteredRiders.map((rider) => (
              <RiderCard
                key={rider.id}
                rider={rider}
                onViewQR={handleViewQR}
                onSelect={handleRiderSelect}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No riders found</p>
            </div>
          )}
        </div>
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
