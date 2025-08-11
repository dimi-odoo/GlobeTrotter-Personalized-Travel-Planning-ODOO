import React, { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import MobileNav from './components/Layout/MobileNav';
import LoginForm from './components/Auth/LoginForm';
import SignupForm from './components/Auth/SignupForm';
import Dashboard from './components/Dashboard/Dashboard';
import TripsList from './components/Trips/TripsList';
import CreateTrip from './components/Trips/CreateTrip';
import ItineraryBuilder from './components/Trips/ItineraryBuilder';
import ItineraryView from './components/Trips/ItineraryView';
import SharedItineraryView from './components/Trips/SharedItineraryView';
import CitySearch from './components/Search/CitySearch';
import ActivitySearch from './components/Search/ActivitySearch';
import BudgetView from './components/Budget/BudgetView';
import UserProfile from './components/Profile/UserProfile';
import AdminDashboard from './components/Admin/AdminDashboard';
import { authUtils } from './utils/auth';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'budget' | 'profile' | 'admin';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'user' | 'admin'>('user');

  // Check for existing authentication on app startup
  useEffect(() => {
    const authData = authUtils.getAuth();
    if (authData) {
      setIsAuthenticated(true);
      setUserRole(authData.role);
      setCurrentScreen(authData.lastScreen as Screen);
    }
  }, []);

  const handleLogin = (role: 'user' | 'admin' = 'user') => {
    setIsAuthenticated(true);
    setUserRole(role);
    setCurrentScreen('dashboard');
    
    // Save authentication state using auth utility
    authUtils.saveAuth(role, 'dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('user');
    setCurrentScreen('login');
    
    // Clear authentication state using auth utility
    authUtils.clearAuth();
  };

  const handleNavigation = (screen: Screen) => {
    setCurrentScreen(screen);
    
    // Update last screen and refresh timestamp if user is authenticated
    if (isAuthenticated) {
      authUtils.updateAuth(screen);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
        {currentScreen === 'login' ? (
          <LoginForm 
            onLogin={handleLogin}
            onSwitchToSignup={() => setCurrentScreen('signup')}
          />
        ) : (
          <SignupForm 
            onSignup={handleLogin}
            onSwitchToLogin={() => setCurrentScreen('login')}
          />
        )}
      </div>
    );
  }

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigation} />;
      case 'trips':
        return <TripsList onNavigate={handleNavigation} />;
      case 'create-trip':
        return <CreateTrip onNavigate={handleNavigation} />;
      case 'itinerary-builder':
        return <ItineraryBuilder onNavigate={handleNavigation} />;
      case 'itinerary-view':
        return <ItineraryView onNavigate={handleNavigation} />;
      case 'shared-itinerary':
        return <SharedItineraryView onNavigate={handleNavigation} />;
      case 'city-search':
        return <CitySearch onNavigate={handleNavigation} />;
      case 'activity-search':
        return <ActivitySearch onNavigate={handleNavigation} />;
      case 'budget':
        return <BudgetView onNavigate={handleNavigation} />;
      case 'profile':
        return <UserProfile onNavigate={handleNavigation} />;
      case 'admin':
        return userRole === 'admin' ? <AdminDashboard onNavigate={handleNavigation} /> : <Dashboard onNavigate={handleNavigation} />;
      default:
        return <Dashboard onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentScreen={currentScreen}
        onNavigate={handleNavigation}
        onLogout={handleLogout}
        userRole={userRole}
      />
      
      <main className="pb-20 md:pb-0">
        {renderCurrentScreen()}
      </main>

      <MobileNav 
        currentScreen={currentScreen}
        onNavigate={handleNavigation}
        userRole={userRole}
      />
    </div>
  );
}

export default App;
