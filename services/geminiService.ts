import { GoogleGenAI } from "@google/genai";
import { Workout } from "../types";

export const generateWeeklyAnalysis = async (workouts: Workout[]): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "Clave de API no configurada. No se puede generar el análisis.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Prepare data for the prompt
    // We filter for the last 14 days to compare current week vs last week
    const now = new Date();
    const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    
    const recentWorkouts = workouts.filter(w => new Date(w.date) >= twoWeeksAgo);
    
    if (recentWorkouts.length === 0) {
      return "No hay suficientes datos recientes para generar un análisis semanal. ¡Entrena esta semana para ver tu progreso!";
    }

    const dataSummary = JSON.stringify(recentWorkouts, null, 2);

    const prompt = `
      Actúa como un entrenador personal experto y motivador.
      Analiza el siguiente historial de entrenamientos en formato JSON de las últimas 2 semanas.
      
      Datos: ${dataSummary}
      
      Instrucciones:
      1. Compara el volumen y la intensidad de esta semana con la semana anterior (si hay datos).
      2. Destaca 1 o 2 logros específicos (ej: aumento de peso en un ejercicio, consistencia).
      3. Dame un consejo breve para la próxima semana.
      4. Mantén el tono minimalista, directo pero alentador.
      5. Responde en Español.
      6. No uses markdown con negritas excesivas, usa texto limpio.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No se pudo generar el análisis en este momento.";
  } catch (error) {
    console.error("Error generating analysis:", error);
    return "Hubo un error al conectar con el entrenador virtual. Intenta más tarde.";
  }
};