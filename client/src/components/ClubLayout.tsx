import { BottomNav } from './BottomNav';

interface ClubLayoutProps {
  children: React.ReactNode;
}

export function ClubLayout({ children }: ClubLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Main content - with padding for bottom nav */}
      <main className="flex-1 pb-20 max-w-md mx-auto w-full">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
