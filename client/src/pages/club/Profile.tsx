import { useState } from 'react';
import { useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { dummyClub, dummyClubUser } from '@/lib/dummyData';

export default function ClubProfile() {
  const [, navigate] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    clubName: dummyClub.name,
    city: dummyClub.city,
    contactPerson: dummyClub.contactPerson,
    phone: dummyClub.phone,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    }, 1000);
  };

  const handleLogout = () => {
    navigate('/club/login');
    toast.success('Logged out successfully!');
  };

  return (
    <ClubLayout>
      <Header title="Profile" />

      <div className="px-4 py-4 space-y-6">
        {/* Club Info */}
        <div className="card-base space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Club Name</p>
            <p className="text-base font-semibold text-foreground">
              {dummyClub.name}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">City</p>
            <p className="text-base font-semibold text-foreground">
              {dummyClub.city}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Contact Person</p>
            <p className="text-base font-semibold text-foreground">
              {dummyClub.contactPerson}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Phone</p>
            <p className="text-base font-semibold text-foreground">
              {dummyClub.phone}
            </p>
          </div>
        </div>

        {/* User Info */}
        <div className="space-y-2">
          <h3 className="text-heading text-sm font-semibold text-foreground">
            Logged In As
          </h3>
          <div className="card-base space-y-2">
            <div>
              <p className="text-xs text-muted-foreground">Name</p>
              <p className="text-sm font-medium text-foreground">
                {dummyClubUser.name}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm font-medium text-foreground">
                {dummyClubUser.email}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Phone</p>
              <p className="text-sm font-medium text-foreground">
                {dummyClubUser.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        {isEditing && (
          <div className="card-base space-y-4">
            <h3 className="text-heading text-base font-semibold text-foreground">
              Edit Club Info
            </h3>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Club Name
                </label>
                <Input
                  type="text"
                  name="clubName"
                  value={formData.clubName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  City
                </label>
                <Input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Contact Person
                </label>
                <Input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Phone
                </label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                    }))
                  }
                  disabled={loading}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {!isEditing && (
          <Button
            onClick={() => setIsEditing(true)}
            variant="outline"
            className="w-full"
          >
            Edit Profile
          </Button>
        )}

        {/* Logout */}
        <Button
          onClick={handleLogout}
          variant="destructive"
          className="w-full"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>

        {/* Help & Support */}
        <div className="card-base bg-blue-50 border border-blue-200 space-y-2">
          <p className="text-xs font-semibold text-blue-900">Need Help?</p>
          <p className="text-xs text-blue-800">
            Contact our support team at support@ridersrally.com or call +91-XXXX-XXXX
          </p>
        </div>
      </div>
    </ClubLayout>
  );
}
