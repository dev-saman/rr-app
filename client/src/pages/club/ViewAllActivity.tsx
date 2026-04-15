import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { ClubLayout } from '@/components/ClubLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, X } from 'lucide-react';
import { toast } from 'sonner';

interface Activity {
  id: number;
  type: 'registered' | 'checked_in' | 'food' | 'goodies';
  rider: string;
  time: string;
  date: 'today' | 'yesterday' | '7days' | '30days';
}

export default function ViewAllActivity() {
  const [location, navigate] = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'today' | 'yesterday' | '7days' | '30days'>('all');
  const [selectedType, setSelectedType] = useState<'all' | 'registered' | 'checked_in' | 'food' | 'goodies'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Extended activity data
  const allActivity: Activity[] = [
    { id: 1, type: 'registered', rider: 'Ansh Mishra', time: '2 mins ago', date: 'today' },
    { id: 2, type: 'checked_in', rider: 'Dev', time: '5 mins ago', date: 'today' },
    { id: 3, type: 'registered', rider: 'Harshita Singh', time: '10 mins ago', date: 'today' },
    { id: 4, type: 'food', rider: 'Rahul Patel', time: '15 mins ago', date: 'today' },
    { id: 5, type: 'registered', rider: 'Sandesh Rane', time: '20 mins ago', date: 'yesterday' },
    { id: 6, type: 'food', rider: 'Vikram Singh', time: '2 hours ago', date: 'yesterday' },
    { id: 7, type: 'goodies', rider: 'Priya Sharma', time: '1 day ago', date: '7days' },
    { id: 8, type: 'checked_in', rider: 'Arjun Kumar', time: '3 days ago', date: '30days' },
    { id: 9, type: 'registered', rider: 'Neha Verma', time: '4 days ago', date: '30days' },
    { id: 10, type: 'goodies', rider: 'Karan Singh', time: '5 days ago', date: '30days' },
    { id: 11, type: 'food', rider: 'Meera Nair', time: '1 week ago', date: '30days' },
    { id: 12, type: 'checked_in', rider: 'Rohan Desai', time: '1 week ago', date: '30days' },
    { id: 13, type: 'registered', rider: 'Anjali Gupta', time: '8 days ago', date: '30days' },
    { id: 14, type: 'food', rider: 'Aditya Kumar', time: '9 days ago', date: '30days' },
    { id: 15, type: 'goodies', rider: 'Sanjana Roy', time: '10 days ago', date: '30days' },
  ];

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'registered':
        return 'bg-blue-50 border-blue-200';
      case 'checked_in':
        return 'bg-green-50 border-green-200';
      case 'food':
        return 'bg-orange-50 border-orange-200';
      case 'goodies':
        return 'bg-purple-50 border-purple-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getActivityLabel = (type: string) => {
    switch (type) {
      case 'registered':
        return 'Registered';
      case 'checked_in':
        return 'Checked In';
      case 'food':
        return 'Food Collected';
      case 'goodies':
        return 'Goodies Collected';
      default:
        return 'Activity';
    }
  };

  const getDateLabel = (date: string) => {
    switch (date) {
      case 'today':
        return 'Today';
      case 'yesterday':
        return 'Yesterday';
      case '7days':
        return 'Last 7 Days';
      case '30days':
        return 'Last 30 Days';
      default:
        return date;
    }
  };

  // Filter and search logic
  const filteredActivity = useMemo(() => {
    return allActivity.filter((activity) => {
      const matchesSearch = activity.rider.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDate = selectedFilter === 'all' || activity.date === selectedFilter;
      const matchesType = selectedType === 'all' || activity.type === selectedType;
      return matchesSearch && matchesDate && matchesType;
    });
  }, [searchTerm, selectedFilter, selectedType]);

  // Pagination
  const totalPages = Math.ceil(filteredActivity.length / itemsPerPage);
  const paginatedActivity = filteredActivity.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ClubLayout>
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center gap-3 bg-background sticky top-0 z-10">
        <Button
          onClick={() => window.history.back()}
          variant="ghost"
          size="sm"
          className="p-1.5 h-auto"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold text-foreground">All Activity</h1>
      </div>

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search rider name..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="pl-10 pr-8"
          />
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm('');
                setCurrentPage(1);
              }}
              className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Date Filter */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase">Date</p>
          <div className="flex gap-2 flex-wrap">
            {['all', 'today', 'yesterday', '7days', '30days'].map((filter) => (
              <Button
                key={filter}
                onClick={() => {
                  setSelectedFilter(filter as any);
                  setCurrentPage(1);
                }}
                variant={selectedFilter === filter ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
              >
                {filter === 'all' ? 'All' : getDateLabel(filter)}
              </Button>
            ))}
          </div>
        </div>

        {/* Activity Type Filter */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase">Activity Type</p>
          <div className="flex gap-2 flex-wrap">
            {['all', 'registered', 'checked_in', 'food', 'goodies'].map((type) => (
              <Button
                key={type}
                onClick={() => {
                  setSelectedType(type as any);
                  setCurrentPage(1);
                }}
                variant={selectedType === type ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
              >
                {type === 'all' ? 'All' : getActivityLabel(type)}
              </Button>
            ))}
          </div>
        </div>

        {/* Activity List */}
        <div className="space-y-2">
          {paginatedActivity.length > 0 ? (
            paginatedActivity.map((activity) => (
              <div
                key={activity.id}
                className={`card-base border ${getActivityColor(activity.type)}`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{activity.rider}</p>
                    <p className="text-sm text-muted-foreground">{getActivityLabel(activity.type)}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No activities found</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between gap-2 pt-4">
            <Button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              variant="outline"
              size="sm"
            >
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  variant={currentPage === page ? 'default' : 'outline'}
                  size="sm"
                  className="w-8 h-8 p-0"
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              variant="outline"
              size="sm"
            >
              Next
            </Button>
          </div>
        )}

        {/* Results Info */}
        <div className="text-center text-xs text-muted-foreground">
          Showing {paginatedActivity.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{' '}
          {Math.min(currentPage * itemsPerPage, filteredActivity.length)} of {filteredActivity.length} activities
        </div>
      </div>
    </ClubLayout>
  );
}
