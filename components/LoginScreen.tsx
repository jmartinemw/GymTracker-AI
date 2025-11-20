import React, { useState } from 'react';
import { Dumbbell, Loader2 } from 'lucide-react';
import { UserProfile } from '../types';
import { StorageService } from '../services/storage';

interface LoginScreenProps {
  onLogin: (user: UserProfile) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    
    // SIMULACIÓN DE LOGIN CON GOOGLE
    // En producción, aquí usarías firebase.auth().signInWithPopup(...)
    setTimeout(() => {
      const mockUser: UserProfile = {
        id: 'user_google_123',
        name: 'Usuario Demo',
        email: 'usuario@gmail.com',
        photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80'
      };
      
      StorageService.saveSession(mockUser);
      onLogin(mockUser);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&q=80" 
          className="w-full h-full object-cover opacity-20"
          alt="Gym Background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-10 animate-slide-up">
          <div className="w-20 h-20 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center shadow-xl shadow-blue-900/20 mb-6 transform rotate-3">
            <Dumbbell size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">GymTracker AI</h1>
          <p className="text-gray-400 text-lg">Tu entrenador personal inteligente.</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl animate-fade-in">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Bienvenido de nuevo</h2>
          
          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-sm hover:shadow group relative overflow-hidden"
          >
            {isLoading ? (
              <Loader2 className="animate-spin text-blue-600" />
            ) : (
              <>
                {/* Google Logo SVG */}
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                <span>Continuar con Google</span>
              </>
            )}
          </button>
          
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">
              Al continuar, tus datos se sincronizarán en la nube para que puedas acceder desde cualquier dispositivo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;