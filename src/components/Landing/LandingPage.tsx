import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users, Globe, ArrowRight, Sparkles, Star, Zap, Shield } from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../../utils/useScrollAnimation';
import { getHomepageStats } from '../../utils/api';

interface LandingPageProps {
  isAuthenticated?: boolean;
}

const LandingPage: React.FC<LandingPageProps> = ({ isAuthenticated = false }) => {
  const heroRef = useScrollAnimation();
  const featuresRef = useScrollAnimation();
  const ctaRef = useScrollAnimation();
  const animatedFeatures = useStaggeredAnimation(4, 200);
  
  const [stats, setStats] = useState({
    travelers: { count: 0, display: "50K+", label: "Happy Travelers" },
    countries: { count: 0, display: "150+", label: "Countries Covered" },
    trips: { count: 0, display: "1M+", label: "Trips Planned" }
  });
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const statsData = await getHomepageStats();
        setStats(statsData);
      } catch (error) {
        console.error('Failed to fetch statistics:', error);
        // Keep fallback values if API fails
      } finally {
        setIsLoadingStats(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-primary">
      {/* Hero Section */}
      <section 
        ref={heroRef.elementRef}
        className={`relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden ${heroRef.isVisible ? 'animate-fade-in' : ''}`}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-40 left-1/2 w-60 h-60 bg-primary-100 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-float" style={{ animationDelay: '3s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="mb-12">
            {/* Logo with floating animation */}
            <div className="w-24 h-24 mx-auto mb-8 animate-bounce-in">
              <div className="relative">
                <img 
                  src="/assests/logo.png" 
                  alt="GlobeTrotter" 
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent-500 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-primary-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>

            {/* Main Heading with gradient text */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="text-secondary-900">Plan Your Dream Trip with</span>
              <br />
              <span className="gradient-text animate-fade-in animate-delay-300">GlobeTrotter</span>
            </h1>

            {/* Subtitle with staggered animation */}
            <p className="text-xl sm:text-2xl text-secondary-600 mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in animate-delay-500">
              Create unforgettable travel experiences with our comprehensive trip planning platform. 
              Discover destinations, plan activities, and share adventures with fellow travelers.
            </p>

            {/* CTA Buttons with hover effects - Only show for non-authenticated users */}
            {!isAuthenticated && (
              <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in animate-delay-700">
                <Link
                  to="/signup"
                  className="btn-primary group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-accent-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </Link>
                
                <Link
                  to="/login"
                  className="btn-secondary group hover:shadow-glow"
                >
                  <span className="flex items-center">
                    Sign In
                    <Shield className="ml-2 h-5 w-5 text-primary-600" />
                  </span>
                </Link>
              </div>
            )}

            {/* Trust indicators */}
            <div className="mt-12 flex items-center justify-center space-x-8 text-secondary-500 animate-fade-in animate-delay-1000">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-warning-500 fill-current" />
                <span className="text-sm font-medium">
                  Trusted by {isLoadingStats ? "..." : stats.travelers.display} travelers
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-accent-500" />
                <span className="text-sm font-medium">Lightning fast planning</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-success-500" />
                <span className="text-sm font-medium">Secure & private</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        ref={featuresRef.elementRef}
        className={`py-24 px-4 sm:px-6 lg:px-8 bg-white relative ${featuresRef.isVisible ? 'animate-fade-in' : ''}`}
      >
        {/* Section Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary-50/30 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-bold text-secondary-900 mb-6">
              Everything You Need for{' '}
              <span className="gradient-text">Perfect Travel Planning</span>
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Our platform combines cutting-edge technology with intuitive design to make your travel dreams a reality.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: MapPin,
                title: "Smart Itinerary Builder",
                description: "Create detailed travel plans with our intuitive drag-and-drop interface",
                color: "primary",
                delay: 0
              },
              {
                icon: Calendar,
                title: "Activity Discovery",
                description: "Find the best activities and attractions in any destination",
                color: "success",
                delay: 1
              },
              {
                icon: Users,
                title: "Social Sharing",
                description: "Share your travel plans and get inspiration from other travelers",
                color: "accent",
                delay: 2
              },
              {
                icon: Globe,
                title: "Global Coverage",
                description: "Access information about cities and activities worldwide",
                color: "warning",
                delay: 3
              }
            ].map((feature, index) => (
              <div
                key={index}
                className={`card p-8 text-center transform transition-all duration-700 ${
                  animatedFeatures[index] 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-${feature.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`h-10 w-10 text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-4">{feature.title}</h3>
                <p className="text-secondary-600 leading-relaxed">{feature.description}</p>
                
                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-ocean relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { number: stats.travelers.display, label: stats.travelers.label, icon: Users },
              { number: stats.countries.display, label: stats.countries.label, icon: Globe },
              { number: stats.trips.display, label: stats.trips.label, icon: MapPin }
            ].map((stat, index) => (
              <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
                <div className="text-4xl font-bold text-white mb-2">
                  {isLoadingStats ? (
                    <div className="animate-pulse bg-white/20 h-12 w-24 mx-auto rounded"></div>
                  ) : (
                    stat.number
                  )}
                </div>
                <div className="text-primary-100 mb-4">{stat.label}</div>
                <stat.icon className="h-8 w-8 text-primary-200 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        ref={ctaRef.elementRef}
        className={`py-24 px-4 sm:px-6 lg:px-8 bg-gradient-sunset relative overflow-hidden ${ctaRef.isVisible ? 'animate-fade-in' : ''}`}
      >
        {/* Floating elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-white/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Sparkles className="h-16 w-16 text-white/80 mx-auto mb-6 animate-pulse-slow" />
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Join thousands of travelers who trust GlobeTrotter for their trip planning needs. 
              Your next unforgettable journey starts here.
            </p>
          </div>
          
                    {/* CTA Buttons - Only show for non-authenticated users */}
          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/signup"
                className="btn-primary bg-white text-primary-600 hover:bg-secondary-50 hover:shadow-strong transform hover:scale-105 transition-all duration-300"
              >
                <span className="flex items-center">
                  Create Your First Trip
                  <ArrowRight className="ml-2 h-5 w-5" />
                </span>
              </Link>

              <Link
                to="/login"
                className="btn-secondary border-2 border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
              >
                <span className="flex items-center">
                  Sign In to Continue
                  <Shield className="ml-2 h-5 w-5" />
                </span>
              </Link>
            </div>
          )}
          
          {/* Trust badges */}
          <div className="mt-12 flex items-center justify-center space-x-8 text-white/70">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success-400 rounded-full animate-pulse"></div>
              <span className="text-sm">SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <span className="text-sm">24/7 Support</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              <span className="text-sm">Free Forever</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
