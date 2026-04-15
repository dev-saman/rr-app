import { QrCode, Phone, Mail, Edit2, Trash2 } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { Button } from './ui/button';
import type { Rider } from '@/../../shared/types';

interface RiderCardProps {
  rider: Rider;
  onViewQR?: (riderId: string) => void;
  onSelect?: (riderId: string) => void;
  onUpdatePayment?: (riderId: string) => void;
  onEdit?: (riderId: string) => void;
  onDelete?: (riderId: string) => void;
  isPaidEvent?: boolean;
}

export function RiderCard({ rider, onViewQR, onSelect, onUpdatePayment, onEdit, onDelete, isPaidEvent }: RiderCardProps) {
  return (
    <div
      onClick={() => onSelect?.(rider.id)}
      className="card-hover mb-3 relative"
    >
      {/* Header with name and status */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-heading text-base font-semibold text-foreground">
            {rider.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {rider.phone}
          </p>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <StatusBadge status={rider.status} />
          {rider.paymentRecord && (
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
              rider.paymentRecord.paymentStatus === 'paid'
                ? 'bg-green-100 text-green-700'
                : rider.paymentRecord.paymentStatus === 'partial'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {rider.paymentRecord.paymentStatus === 'paid' ? 'Paid' : rider.paymentRecord.paymentStatus === 'partial' ? 'Partial' : 'Pending'}
            </span>
          )}
        </div>
      </div>

      {/* Contact info */}
      <div className="space-y-1.5 mb-3 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Mail className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{rider.email}</span>
        </div>
        {rider.priceCategory && (
          <div className="text-xs text-muted-foreground">
            <span className="font-medium">Category:</span> {rider.priceCategory}
          </div>
        )}
      </div>

      {/* Action badges */}
      {rider.actions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {rider.actions.map((action) => (
            <span
              key={action.id}
              className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                action.status === 'completed'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}
            >
              {action.label}
            </span>
          ))}
        </div>
      )}

      {/* Payment details for paid events */}
      {isPaidEvent && rider.paymentRecord && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3 space-y-2">
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <p className="text-muted-foreground font-medium">Due</p>
              <p className="font-semibold text-foreground">₹{rider.paymentRecord.amountDue}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Paid</p>
              <p className="font-semibold text-green-600">₹{rider.paymentRecord.amountPaid}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Pending</p>
              <p className="font-semibold text-red-600">₹{rider.paymentRecord.amountDue - rider.paymentRecord.amountPaid}</p>
            </div>
          </div>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onUpdatePayment?.(rider.id);
            }}
            size="sm"
            variant="outline"
            className="w-full"
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Update Payment
          </Button>
        </div>
      )}

      {/* Action buttons - top right */}
      <div className="absolute top-4 right-4 flex gap-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewQR?.(rider.id);
          }}
          className="p-2 rounded border border-border hover:bg-secondary transition-colors"
          title="View QR Code"
        >
          <QrCode className="w-5 h-5 text-primary" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit?.(rider.id);
          }}
          className="p-2 rounded border border-border hover:bg-secondary transition-colors"
          title="Edit rider"
        >
          <Edit2 className="w-4 h-4 text-muted-foreground" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete?.(rider.id);
          }}
          className="p-2 rounded border border-border hover:bg-red-50 transition-colors"
          title="Delete rider"
        >
          <Trash2 className="w-4 h-4 text-red-600" />
        </button>
      </div>
    </div>
  );
}
