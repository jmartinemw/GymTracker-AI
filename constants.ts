
import { ExerciseDefinition } from "./types";

// Imágenes genéricas por categoría (Estilo visual unificado)
const IMAGES = {
  PECHO: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
  ESPALDA: 'https://images.unsplash.com/photo-1603287681836-b174ce5074c2?w=800&q=80',
  HOMBROS: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80',
  BICEPS: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80',
  TRICEPS: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  ANTEBRAZOS: 'https://images.unsplash.com/photo-1591940742878-13aba4b7a34e?w=800&q=80',
  PIERNAS: 'https://images.unsplash.com/photo-1567598508481-65985588e295?w=800&q=80', // Sentadilla con barra
  ABDOMEN: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
  
  // Imágenes específicas de Cardio (Unificadas a la primera imagen solicitada)
  CINTA: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=800&q=80', // Corredor
  BICI: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=800&q=80',
  ELIPTICA: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=800&q=80',
  REMO: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=800&q=80'
};

export const PREDEFINED_EXERCISES: ExerciseDefinition[] = [
  // --- GRUPO 1: PECHO (Antes Pectorales) ---
  { name: 'Press de Banca con Barra', category: 'Pecho', type: 'fuerza', imageUrl: IMAGES.PECHO },
  { name: 'Press de Banca Inclinado', category: 'Pecho', type: 'fuerza', imageUrl: IMAGES.PECHO },
  { name: 'Press de Banca Declinado', category: 'Pecho', type: 'fuerza', imageUrl: IMAGES.PECHO },
  { name: 'Press con Mancuernas', category: 'Pecho', type: 'fuerza', imageUrl: IMAGES.PECHO },
  { name: 'Aperturas con Mancuernas', category: 'Pecho', type: 'fuerza', imageUrl: IMAGES.PECHO },
  { name: 'Fondos en Paralelas (Pecho)', category: 'Pecho', type: 'fuerza', imageUrl: IMAGES.PECHO },
  { name: 'Cruce de Poleas', category: 'Pecho', type: 'fuerza', imageUrl: IMAGES.PECHO },
  { name: 'Pull-over con Mancuerna', category: 'Pecho', type: 'fuerza', imageUrl: IMAGES.PECHO },
  { name: 'Contractor (Pec Deck)', category: 'Pecho', type: 'fuerza', imageUrl: IMAGES.PECHO },

  // --- GRUPO 2: ESPALDA (Antes Dorsales) ---
  { name: 'Dominadas', category: 'Espalda', type: 'fuerza', imageUrl: IMAGES.ESPALDA },
  { name: 'Remo con Barra', category: 'Espalda', type: 'fuerza', imageUrl: IMAGES.ESPALDA },
  { name: 'Remo en Punta (Barra T)', category: 'Espalda', type: 'fuerza', imageUrl: IMAGES.ESPALDA },
  { name: 'Remo con Mancuerna a una mano', category: 'Espalda', type: 'fuerza', imageUrl: IMAGES.ESPALDA },
  { name: 'Jalón al Pecho en Polea', category: 'Espalda', type: 'fuerza', imageUrl: IMAGES.ESPALDA },
  { name: 'Remo en Polea Baja (Gironda)', category: 'Espalda', type: 'fuerza', imageUrl: IMAGES.ESPALDA },
  { name: 'Peso Muerto', category: 'Espalda', type: 'fuerza', imageUrl: IMAGES.ESPALDA },

  // --- GRUPO 3: HOMBROS ---
  { name: 'Press Militar con Barra', category: 'Hombros', type: 'fuerza', imageUrl: IMAGES.HOMBROS },
  { name: 'Press de Hombros con Mancuernas', category: 'Hombros', type: 'fuerza', imageUrl: IMAGES.HOMBROS },
  { name: 'Press Arnold', category: 'Hombros', type: 'fuerza', imageUrl: IMAGES.HOMBROS },
  { name: 'Elevaciones Laterales', category: 'Hombros', type: 'fuerza', imageUrl: IMAGES.HOMBROS },
  { name: 'Elevaciones Frontales', category: 'Hombros', type: 'fuerza', imageUrl: IMAGES.HOMBROS },
  { name: 'Pájaros (Elevaciones Posteriores)', category: 'Hombros', type: 'fuerza', imageUrl: IMAGES.HOMBROS },
  { name: 'Remo al Cuello', category: 'Hombros', type: 'fuerza', imageUrl: IMAGES.HOMBROS },
  { name: 'Encogimientos de Hombros (Trapecio)', category: 'Hombros', type: 'fuerza', imageUrl: IMAGES.HOMBROS },

  // --- GRUPO 4: BÍCEPS ---
  { name: 'Curl con Barra de Pie', category: 'Bíceps', type: 'fuerza', imageUrl: IMAGES.BICEPS },
  { name: 'Curl con Mancuernas y Giro', category: 'Bíceps', type: 'fuerza', imageUrl: IMAGES.BICEPS },
  { name: 'Curl Banco Scott (Predicador)', category: 'Bíceps', type: 'fuerza', imageUrl: IMAGES.BICEPS },
  { name: 'Curl Concentrado', category: 'Bíceps', type: 'fuerza', imageUrl: IMAGES.BICEPS },
  { name: 'Curl Martillo', category: 'Bíceps', type: 'fuerza', imageUrl: IMAGES.BICEPS },
  { name: 'Curl en Polea Baja', category: 'Bíceps', type: 'fuerza', imageUrl: IMAGES.BICEPS },

  // --- GRUPO 5: TRÍCEPS ---
  { name: 'Press Francés con Barra', category: 'Tríceps', type: 'fuerza', imageUrl: IMAGES.TRICEPS },
  { name: 'Extensiones en Polea Alta', category: 'Tríceps', type: 'fuerza', imageUrl: IMAGES.TRICEPS },
  { name: 'Fondos entre Bancos', category: 'Tríceps', type: 'fuerza', imageUrl: IMAGES.TRICEPS },
  { name: 'Fondos en Paralelas (Tríceps)', category: 'Tríceps', type: 'fuerza', imageUrl: IMAGES.TRICEPS },
  { name: 'Patada de Tríceps con Mancuerna', category: 'Tríceps', type: 'fuerza', imageUrl: IMAGES.TRICEPS },
  { name: 'Press de Banca Agarre Cerrado', category: 'Tríceps', type: 'fuerza', imageUrl: IMAGES.TRICEPS },

  // --- GRUPO 6: ANTEBRAZOS ---
  { name: 'Curl de Muñeca con Barra (Flexión)', category: 'Antebrazos', type: 'fuerza', imageUrl: IMAGES.ANTEBRAZOS },
  { name: 'Extensiones de Muñeca con Barra', category: 'Antebrazos', type: 'fuerza', imageUrl: IMAGES.ANTEBRAZOS },
  { name: 'Curl con Barra Pronación (Invertido)', category: 'Antebrazos', type: 'fuerza', imageUrl: IMAGES.ANTEBRAZOS },

  // --- GRUPO 7: PIERNAS ---
  { name: 'Sentadilla con Barra', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Prensa de Piernas', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Zancadas / Tijeras', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Extensiones de Cuádriceps', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Curl Femoral Tumbado', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Peso Muerto Rumano', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Elevación de Talones de Pie', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Elevación de Talones Sentado', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Aductores en Máquina', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Abductores en Máquina', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },
  { name: 'Sentadilla Jaca (Hack)', category: 'Piernas', type: 'fuerza', imageUrl: IMAGES.PIERNAS },

  // --- GRUPO 8: ABDOMEN ---
  { name: 'Contracciones (Crunch)', category: 'Abdomen', type: 'fuerza', imageUrl: IMAGES.ABDOMEN },
  { name: 'Elevaciones de Tronco', category: 'Abdomen', type: 'fuerza', imageUrl: IMAGES.ABDOMEN },
  { name: 'Elevaciones de Piernas', category: 'Abdomen', type: 'fuerza', imageUrl: IMAGES.ABDOMEN },
  { name: 'Giros con Pica (Cintura)', category: 'Abdomen', type: 'fuerza', imageUrl: IMAGES.ABDOMEN },
  { name: 'Extensiones de Tronco (Hiperextensiones)', category: 'Abdomen', type: 'fuerza', imageUrl: IMAGES.ABDOMEN },
  { name: 'Plancha Abdominal (Isométrico)', category: 'Abdomen', type: 'fuerza', imageUrl: IMAGES.ABDOMEN },

  // --- CARDIO ---
  { name: 'Cinta de Correr', category: 'Cardio', type: 'cardio', imageUrl: IMAGES.CINTA },
  { name: 'Bicicleta Estática', category: 'Cardio', type: 'cardio', imageUrl: IMAGES.BICI },
  { name: 'Elíptica', category: 'Cardio', type: 'cardio', imageUrl: IMAGES.ELIPTICA },
  { name: 'Remo (Concept2)', category: 'Cardio', type: 'cardio', imageUrl: IMAGES.REMO },
];

export const STORAGE_KEY = 'gym_tracker_data_v1';
