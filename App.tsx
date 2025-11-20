import React, { useState, useEffect } from 'react';
import { LayoutDashboard, PlusCircle, History, LogOut, Loader2, Cloud } from 'lucide-react';
import { Tab, Workout, UserProfile } from './types';
import { StorageService } from './services/storage';
import SummaryTab from './components/SummaryTab';
import LoggerTab from './components/LoggerTab';
import HistoryTab from './components/HistoryTab';
import LoginScreen from './components/LoginScreen';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  
  const [activeTab, setActiveTab] = useState<Tab>(Tab.SUMMARY);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // 1. Check Authentication on Mount
  useEffect(() => {
    const checkAuth = async () => {
      const session = StorageService.getSession();
      if (session) {
        setUser(session);
        await loadUserData(session.id);
      }
      setIsAuthChecking(false);
    };
    checkAuth();
  }, []);

  // Helper to load user data
  const loadUserData = async (userId: string) => {
    setIsLoadingData(true);
    try {
      const data = await StorageService.loadUserWorkouts(userId);
      setWorkouts(data);
    } catch (error) {
      console.error("Error loading data", error);
    } finally {
      setIsLoadingData(false);
    }
  };

  // 2. Handle Login
  const handleLogin = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    loadUserData(loggedInUser.id);
  };

  // 3. Handle Logout
  const handleLogout = () => {
    StorageService.clearSession();
    setUser(null);
    setWorkouts([]); // Clear data from memory
    setActiveTab(Tab.SUMMARY);
  };

  // 4. Save data when workouts change
  // We use a different strategy here: we save explicitly on changes
  const handleSaveWorkout = async (newWorkout: Workout) => {
    if (!user) return;
    
    const updatedWorkouts = [...workouts, newWorkout];
    setWorkouts(updatedWorkouts);
    setActiveTab(Tab.SUMMARY);

    // Cloud Sync
    setIsSyncing(true);
    await StorageService.saveUserWorkouts(user.id, updatedWorkouts);
    setIsSyncing(false);
  };

  const handleUpdateWorkout = async (updatedWorkout: Workout) => {
    if (!user) return;

    let updatedWorkouts;
    if (updatedWorkout.exercises.length === 0) {
      updatedWorkouts = workouts.filter(w => w.id !== updatedWorkout.id);
    } else {
      updatedWorkouts = workouts.map(w => w.id === updatedWorkout.id ? updatedWorkout : w);
    }
    
    setWorkouts(updatedWorkouts);

    // Cloud Sync
    setIsSyncing(true);
    await StorageService.saveUserWorkouts(user.id, updatedWorkouts);
    setIsSyncing(false);
  };

  // Render Loading Screen for Auth Check
  if (isAuthChecking) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-50">
        <Loader2 className="animate-spin text-blue-500" size={40} />
      </div>
    );
  }

  // Render Login Screen if not authenticated
  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* User Header Bar */}
      <header className="bg-white px-6 py-3 flex justify-between items-center border-b border-gray-100 z-10 sticky top-0">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border border-gray-100">
             {user.photoUrl ? (
               <img src={user.photoUrl} alt={user.name} className="w-full h-full object-cover" />
             ) : (
               <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs">
                 {user.name.charAt(0)}
               </div>
             )}
           </div>
           <div>
             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Hola,</p>
             <p className="text-sm font-bold text-gray-900 leading-none">{user.name.split(' ')[0]}</p>
           </div>
        </div>
        
        <div className="flex items-center gap-3">
           {isSyncing && (
             <div className="flex items-center gap-1 text-xs text-blue-500 font-medium animate-pulse">
               <Cloud size={14} />
               <span>Sync...</span>
             </div>
           )}
           <button 
             onClick={handleLogout}
             className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
             title="Cerrar Sesión"
           >
             <LogOut size={18} />
           </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 scrollbar-hide bg-gray-50">
        {isLoadingData ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <Loader2 className="animate-spin mb-2" size={32} />
            <p className="text-sm">Cargando tus datos de la nube...</p>
          </div>
        ) : (
          <>
            {activeTab === Tab.SUMMARY && <SummaryTab workouts={workouts} />}
            {activeTab === Tab.LOGGER && <LoggerTab onSaveWorkout={handleSaveWorkout} history={workouts} />}
            {activeTab === Tab.HISTORY && <HistoryTab workouts={workouts} onUpdateWorkout={handleUpdateWorkout} />}
          </>
        )}
      </main>

      {/* Bottom Navigation Bar - Sticky */}
      <nav className="bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center sticky bottom-0 z-50 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => setActiveTab(Tab.SUMMARY)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === Tab.SUMMARY ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <LayoutDashboard size={24} strokeWidth={activeTab === Tab.SUMMARY ? 2.5 : 2} />
          <span className="text-[10px] font-bold tracking-wide">Resumen</span>
        </button>

        {/* Floating Action Button style for the center add button */}
        <button 
          onClick={() => setActiveTab(Tab.LOGGER)}
          className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg -mt-8 border-4 border-gray-50 transition-transform active:scale-95 ${
            activeTab === Tab.LOGGER 
            ? 'bg-primary text-white' 
            : 'bg-white text-primary hover:bg-gray-100'
          }`}
        >
          <PlusCircle size={28} fill={activeTab === Tab.LOGGER ? "white" : "transparent"} />
        </button>

        <button 
          onClick={() => setActiveTab(Tab.HISTORY)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === Tab.HISTORY ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <History size={24} strokeWidth={activeTab === Tab.HISTORY ? 2.5 : 2} />
          <span className="text-[10px] font-bold tracking-wide">Historial</span>
        </button>
      </nav>
    </div>
  );
};

export default App;