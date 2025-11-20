import { Workout, UserProfile } from "../types";
import { STORAGE_KEY } from "../constants";

// Simula una base de datos en la nube prefijando las claves con el ID del usuario
// En una app real, aquí conectarías con Firebase/Supabase

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const StorageService = {
  // Guardar sesión del usuario
  saveSession: (user: UserProfile) => {
    localStorage.setItem('gym_tracker_user_session', JSON.stringify(user));
  },

  // Obtener sesión del usuario
  getSession: (): UserProfile | null => {
    const session = localStorage.getItem('gym_tracker_user_session');
    return session ? JSON.parse(session) : null;
  },

  // Cerrar sesión
  clearSession: () => {
    localStorage.removeItem('gym_tracker_user_session');
  },

  // Cargar entrenamientos específicos del usuario
  loadUserWorkouts: async (userId: string): Promise<Workout[]> => {
    await delay(600); // Simular latencia de red
    const key = `${STORAGE_KEY}_${userId}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  },

  // Guardar entrenamientos específicos del usuario
  saveUserWorkouts: async (userId: string, workouts: Workout[]): Promise<boolean> => {
    try {
      await delay(400); // Simular latencia de red
      const key = `${STORAGE_KEY}_${userId}`;
      localStorage.setItem(key, JSON.stringify(workouts));
      return true;
    } catch (e) {
      console.error("Error saving to 'cloud'", e);
      return false;
    }
  }
};