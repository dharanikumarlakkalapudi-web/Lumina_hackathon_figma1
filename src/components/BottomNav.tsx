import React from 'react';
import { Home, Map, AlertTriangle, Users, User } from 'lucide-react';

export type NavTab = 'home' | 'routes' | 'sos' | 'community' | 'profile';

interface BottomNavProps {
  active: NavTab;
  onChange: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ active, onChange }) => {
  const items: { id: NavTab; label: string; Icon: React.FC<{ size?: number }> }[] = [
    { id: 'home', label: 'Home', Icon: Home },
    { id: 'routes', label: 'Routes', Icon: Map },
    { id: 'sos', label: 'SOS', Icon: AlertTriangle },
    { id: 'community', label: 'Community', Icon: Users },
    { id: 'profile', label: 'Profile', Icon: User },
  ];

  return (
    <nav className="bottom-nav" aria-label="Main Navigation">
      {items.map(({ id, label, Icon }) => {
        const isAct = active === id;
        const cls = isAct ? (id === 'sos' ? 'nav-item active-sos' : 'nav-item active') : 'nav-item';
        return (
          <button key={id} className={cls} onClick={() => onChange(id)}>
            <Icon size={21} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
};
