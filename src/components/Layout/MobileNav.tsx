import React from 'react';
import { Home, Map, Search, DollarSign, User, BarChart3 } from 'lucide-react';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'budget' | 'profile' | 'admin';

interface MobileNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  userRole: 'user' | 'admin';
}

const MobileNav: React.FC<MobileNavProps> = ({ currentScreen, onNavigate, userRole }) => {
  const navItems = [
    { key: 'dashboard', icon: Home, label: 'Home', show: true },
    { key: 'trips', icon: Map, label: 'Trips', show: true },
    { key: 'city-search', icon: Search, label: 'Explore', show: true },
    { key: 'budget', icon: DollarSign, label: 'Budget', show: true },
    { key: 'admin', icon: BarChart3, label: 'Analytics', show: userRole === 'admin' },
    { key: 'profile', icon: User, label: 'Profile', show: userRole === 'user' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex items-center justify-around py-2">
        {navItems
          .filter(item => item.show)
          .slice(0, 5)
          .map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.key;
            
            return (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key as Screen)}
                className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-colors ${
                  isActive
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-600'}`} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
      </div>
    </nav>
  );
};

export default MobileNav;
