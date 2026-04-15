import { ArrowLeft, Menu, QrCode } from 'lucide-react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  showScanQR?: boolean;
}

export function Header({
  title,
  subtitle,
  showBack = false,
  onBack,
  rightAction,
  showScanQR = false,
}: HeaderProps) {
  const [, navigate] = useLocation();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1 as any);
    }
  };

  return (
    <div className="sticky top-0 z-40 bg-white border-b border-border">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3 flex-1">
          {showBack && (
            <button
              onClick={handleBack}
              className="p-1 hover:bg-secondary rounded transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h1 className="text-heading text-lg font-semibold text-foreground">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {showScanQR && (
            <Button
              onClick={() => navigate('/club/scanner')}
              className="flex items-center gap-2 text-sm font-medium"
            >
              <QrCode className="w-4 h-4" />
              Scan QR
            </Button>
          )}
          {rightAction && <div>{rightAction}</div>}
        </div>
      </div>
    </div>
  );
}
