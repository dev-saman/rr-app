import { Home, Calendar, Users, Plus, Menu } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Wallet, User, MessageSquare } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" />, path: '/club/dashboard' },
  { id: 'events', label: 'Events', icon: <Calendar className="w-5 h-5" />, path: '/club/events' },
  { id: 'riders', label: 'Riders', icon: <Users className="w-5 h-5" />, path: '/club/riders' },
  { id: 'create', label: 'Create', icon: <Plus className="w-5 h-5" />, path: '/club/create-event-step1' },
];

export function BottomNav() {
  const [location, navigate] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) => location === path || location.startsWith(path + '/');

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
              isActive(item.path)
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            title={item.label}
          >
            {item.icon}
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}

        {/* Hamburger Menu */}
        <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
          <DropdownMenuTrigger asChild>
            <button
              className="flex flex-col items-center justify-center w-full h-full gap-1 transition-colors text-muted-foreground hover:text-foreground"
              title="More"
            >
              <Menu className="w-5 h-5" />
              <span className="text-xs font-medium">More</span>
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => {
                  navigate('/club/wallet');
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Wallet className="w-4 h-4" />
                <span>Wallet</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  navigate('/club/profile');
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  navigate('/club/templates');
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message Templates</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
