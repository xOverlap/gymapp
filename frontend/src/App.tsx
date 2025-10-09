import { useState, useEffect, useCallback } from 'react';
import { Dashboard } from './components/Dashboard';
import { Workouts } from './components/Workouts';
import { Nutrition } from './components/Nutrition';
import { Progress } from './components/Progress';
import { Profile } from './components/Profile';
import { Chatbot } from './components/Chatbot';
import { Auth } from './components/Auth';
import { Onboarding } from './components/Onboarding';
import { Home, Dumbbell, Apple, TrendingUp, User, LogOut, MessageCircle } from 'lucide-react';
import { api } from './utils/api';
import logoImage from 'figma:asset/68cf0a1ab689a31ac684ae56a30db21d3313e184.png';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');

  const checkAuth = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('access_token');

      if (!token) {
        setIsAuthenticated(false);
        setNeedsOnboarding(false);
        setUserName('');
        return;
      }

      const profileData = await api.getProfile();
      setIsAuthenticated(true);
      setUserName(profileData.profile?.name || profileData.profile?.email || 'Usuario');

      if (!profileData.stats || !profileData.stats.weight || profileData.stats.weight === 70) {
        setNeedsOnboarding(true);
      } else {
        setNeedsOnboarding(false);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setIsAuthenticated(false);
      setNeedsOnboarding(false);
      setUserName('');
      localStorage.removeItem('access_token');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
      }
    };

    window.addEventListener('gymapp:navigate', handler as EventListener);
    return () => {
      window.removeEventListener('gymapp:navigate', handler as EventListener);
    };
  }, []);

  const handleOnboardingComplete = () => {
    setNeedsOnboarding(false);
    checkAuth();
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    setIsAuthenticated(false);
    setNeedsOnboarding(false);
    setUserName('');
    setActiveTab('dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <img src={logoImage} alt="GymApp Logo" className="w-24 h-24 object-contain animate-pulse" />
          <div className="text-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            GymApp
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Auth onAuthSuccess={checkAuth} />;
  }

  if (needsOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'workouts':
        return <Workouts />;
      case 'nutrition':
        return <Nutrition />;
      case 'progress':
        return <Progress />;
      case 'profile':
        return <Profile />;
      case 'chatbot':
        return <Chatbot />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <img src={logoImage} alt="GymApp Logo" className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
              <h1 className="text-xl sm:text-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                GymApp
              </h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden sm:inline text-sm text-slate-600">{userName}</span>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                title="Cerrar sesión"
              >
                <LogOut className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 overflow-y-auto max-w-7xl mx-auto w-full ${activeTab === 'chatbot' ? 'px-2 sm:px-4 py-2' : 'px-4 sm:px-6 lg:px-8 py-4 sm:py-8'}`}>
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-slate-200 shadow-lg flex-shrink-0">
        <div className="max-w-7xl mx-auto px-1 sm:px-4">
          <div className="flex justify-around items-center h-16 sm:h-20">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex flex-col items-center gap-1 px-2 sm:px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'dashboard'
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Home className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-xs">Inicio</span>
            </button>
            <button
              onClick={() => setActiveTab('workouts')}
              className={`flex flex-col items-center gap-1 px-2 sm:px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'workouts'
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-xs hidden xs:inline">Ejercicios</span>
              <span className="text-xs xs:hidden">Gym</span>
            </button>
            <button
              onClick={() => setActiveTab('nutrition')}
              className={`flex flex-col items-center gap-1 px-2 sm:px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'nutrition'
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Apple className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-xs">Comida</span>
            </button>
            <button
              onClick={() => setActiveTab('chatbot')}
              className={`flex flex-col items-center gap-1 px-2 sm:px-4 py-2 rounded-lg transition-all ${
                activeTab === 'chatbot'
                  ? 'text-white bg-gradient-to-r from-blue-500 to-purple-600 scale-110'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-xs">IA</span>
            </button>
            <button
              onClick={() => setActiveTab('progress')}
              className={`flex flex-col items-center gap-1 px-2 sm:px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'progress'
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-xs hidden xs:inline">Progreso</span>
              <span className="text-xs xs:hidden">Stats</span>
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center gap-1 px-2 sm:px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'profile'
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-xs">Perfil</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}