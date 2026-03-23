import React from 'react';
import { Home, Search, Calendar, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'home' | 'search' | 'requests' | 'profile';
  onTabChange: (tab: 'home' | 'search' | 'requests' | 'profile') => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'search' as const, label: 'Search', icon: Search },
    { id: 'requests' as const, label: 'Requests', icon: Calendar },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pb-safe">
      null
    </div>
  );
}