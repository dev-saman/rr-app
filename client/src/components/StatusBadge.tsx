import type { RiderStatus } from '@/../../shared/types';
import { Check, Clock, AlertCircle, X } from 'lucide-react';

interface StatusBadgeProps {
  status: RiderStatus;
  size?: 'sm' | 'md';
}

const statusConfig = {
  checked_in: {
    label: 'Checked In',
    className: 'bg-green-100 text-green-700',
    icon: Check,
  },
  pending: {
    label: 'Pending',
    className: 'bg-yellow-100 text-yellow-700',
    icon: Clock,
  },
  completed: {
    label: 'Completed',
    className: 'bg-green-100 text-green-700',
    icon: Check,
  },
  failed: {
    label: 'Failed',
    className: 'bg-red-100 text-red-700',
    icon: X,
  },
};

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${config.className} ${size === 'md' ? 'px-3 py-1.5 text-sm' : ''}`}>
      <Icon className={size === 'md' ? 'w-4 h-4' : 'w-3 h-3'} />
      <span>{config.label}</span>
    </div>
  );
}
