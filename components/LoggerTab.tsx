import React, { useState, useRef, useEffect } from 'react';
import { Plus, Search, Save, Check, Trash2, Repeat, Dumbbell, History as HistoryIcon, Filter, Zap, Activity, Timer, Gauge, Mountain } from 'lucide-react';
import { ExerciseEntry, Set, Workout, ExerciseDefinition, ExerciseType } from '../types';
import { PREDEFINED_EXERCISES } from '../constants';

interface LoggerTabProps {
  onSaveWorkout: (workout: Workout) => void;
  history: Workout[];
}

const LoggerTab: React.FC<LoggerTabProps> = ({ onSaveWorkout, history }) => {
  const [currentExercises, setCurrentExercises] = useState<ExerciseEntry[]>([]);
  const [isAddingExercise, setIsAddingExercise] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filters
  const [selectedType, setSelectedType] = useState<ExerciseType>('fuerza');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  // State for the specific exercise being added
  const [selectedExerciseDef, setSelectedExerciseDef] = useState<ExerciseDefinition | null>(null);
  // Initializing sets with all potential properties
  const [newSets, setNewSets] = useState<Set[]>([{ id: '1', weight: 0, reps: 0, time: 0, speed: 0, incline: 0, distance: 0 }]);
  const [lastPerformance, setLastPerformance] = useState<Set | null>(null);

  // Derive unique categories for the current type
  const uniqueCategories = Array.from(new Set(
    PREDEFINED_EXERCISES
      .filter(ex => ex.type === selectedType)
      .map(ex => ex.category)
  ));

  // Re-added 'Todos' for all types as requested
  const availableCategories = ['Todos', ...uniqueCategories];

  const findLastPerformance = (exerciseName: string) => {
    for (let i = history.length - 1; i >= 0; i--) {
      const workout = history[i];
      const exercise = workout.exercises.find(e => e.name === exerciseName);
      if (exercise && exercise.sets.length > 0) {
        // Return the "best" set depending on type. For now just the last set of the last workout
        return exercise.sets[exercise.sets.length - 1];
      }
    }
    return null;
  };

  const handleSelectExercise = (ex: ExerciseDefinition) => {
    setSelectedExerciseDef(ex);
    setLastPerformance(findLastPerformance(ex.name));
    // Reset sets
    setNewSets([{ id: Date.now().toString(), weight: 0, reps: 0, time: 0, speed: 0, incline: 0, distance: 0 }]);
    setSearchTerm('');
  };

  const addSet = () => {
    const lastSet = newSets.length > 0 ? newSets[newSets.length-1] : null;
    setNewSets([...newSets, { 
      id: Date.now().toString(), 
      weight: lastSet ? lastSet.weight : 0, 
      reps: 0,
      time: lastSet ? lastSet.time : 0,
      speed: lastSet ? lastSet.speed : 0,
      incline: lastSet ? lastSet.incline : 0,
      distance: lastSet ? lastSet.distance : 0
    }]);
  };

  const updateSet = (index: number, field: keyof Set, value: string) => {
    const updated = [...newSets];
    // @ts-ignore
    updated[index] = { ...updated[index], [field]: Number(value) };
    setNewSets(updated);
  };

  const removeSet = (index: number) => {
    if (newSets.length > 1) {
      setNewSets(newSets.filter((_, i) => i !== index));
    }
  };

  const confirmAddExercise = () => {
    if (!selectedExerciseDef) return;
    
    // Validation logic depending on type
    let validSets: Set[] = [];
    if (selectedExerciseDef.type === 'cardio') {
      // For cardio, time is usually essential
      validSets = newSets.filter(s => (s.time && s.time > 0) || (s.distance && s.distance > 0));
    } else {
      // For strength, reps > 0
      validSets = newSets.filter(s => s.reps > 0);
    }
    
    if (validSets.length === 0) return; // Don't add empty exercises

    const entry: ExerciseEntry = {
      id: Date.now().toString(),
      name: selectedExerciseDef.name,
      sets: validSets,
      gifUrl: selectedExerciseDef.imageUrl
    };

    setCurrentExercises([...currentExercises, entry]);
    setSelectedExerciseDef(null);
    setIsAddingExercise(false);
  };

  const finishWorkout = () => {
    if (currentExercises.length === 0) return;

    const workout: Workout = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      timestamp: Date.now(),
      exercises: currentExercises
    };

    onSaveWorkout(workout);
    setCurrentExercises([]);
  };

  // Render input fields based on exercise type and specific needs
  const renderInputFields = (set: Set, idx: number) => {
    if (selectedExerciseDef?.type === 'cardio') {
      const isTreadmill = selectedExerciseDef.name.toLowerCase().includes('cinta');
      
      return (
        <div className="flex items-center gap-2 w-full">
           {/* Time is always relevant for cardio */}
           <div className="flex-1 relative">
             <input 
               type="number" 
               value={set.time || ''}
               onChange={(e) => updateSet(idx, 'time', e.target.value)}
               placeholder="0"
               className="w-full pl-2 pr-2 py-4 bg-orange-50 border-none rounded-xl focus:ring-2 focus:ring-orange-500 outline-none font-bold text-xl text-gray-900 text-center"
             />
             <div className="text-[10px] text-orange-400 text-center font-bold uppercase mt-1 flex justify-center gap-1"><Timer size={10}/> Min</div>
           </div>

           {isTreadmill ? (
             <>
               <div className="flex-1 relative">
                 <input 
                   type="number" 
                   value={set.speed || ''}
                   onChange={(e) => updateSet(idx, 'speed', e.target.value)}
                   placeholder="0"
                   className="w-full pl-2 pr-2 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-xl text-gray-900 text-center"
                 />
                 <div className="text-[10px] text-gray-400 text-center font-bold uppercase mt-1 flex justify-center gap-1"><Gauge size={10}/> Km/h</div>
               </div>
               <div className="flex-1 relative">
                 <input 
                   type="number" 
                   value={set.incline || ''}
                   onChange={(e) => updateSet(idx, 'incline', e.target.value)}
                   placeholder="0"
                   className="w-full pl-2 pr-2 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-xl text-gray-900 text-center"
                 />
                 <div className="text-[10px] text-gray-400 text-center font-bold uppercase mt-1 flex justify-center gap-1"><Mountain size={10}/> Inc%</div>
               </div>
             </>
           ) : (
             <>
               <div className="flex-1 relative">
                 <input 
                   type="number" 
                   value={set.distance || ''}
                   onChange={(e) => updateSet(idx, 'distance', e.target.value)}
                   placeholder="0"
                   className="w-full pl-2 pr-2 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-xl text-gray-900 text-center"
                 />
                 <div className="text-[10px] text-gray-400 text-center font-bold uppercase mt-1">Km</div>
               </div>
               <div className="flex-1 relative">
                 <input 
                   type="number" 
                   value={set.speed || ''} // Using speed field for 'Level' or 'Speed' generic
                   onChange={(e) => updateSet(idx, 'speed', e.target.value)}
                   placeholder="0"
                   className="w-full pl-2 pr-2 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-xl text-gray-900 text-center"
                 />
                 <div className="text-[10px] text-gray-400 text-center font-bold uppercase mt-1">Vel/Niv</div>
               </div>
             </>
           )}
        </div>
      );
    }

    // Default Strength Fields
    return (
      <div className="flex items-center gap-3 w-full">
        <div className="flex-1 relative">
          <input 
            type="number" 
            placeholder="0" 
            value={set.weight || ''}
            onChange={(e) => updateSet(idx, 'weight', e.target.value)}
            className="w-full pl-8 pr-3 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-xl text-gray-900 transition-all text-center"
          />
          <span className="absolute left-4 top-5 text-gray-400 text-[10px] font-bold tracking-wider uppercase">KG</span>
        </div>
        <div className="flex-1 relative">
          <input 
            type="number" 
            placeholder="0"
            value={set.reps || ''}
            onChange={(e) => updateSet(idx, 'reps', e.target.value)}
            className="w-full pl-8 pr-3 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-xl text-gray-900 transition-all text-center"
          />
          <span className="absolute left-4 top-5 text-gray-400 text-[10px] font-bold tracking-wider uppercase">Reps</span>
        </div>
      </div>
    );
  };

  const renderSetDisplay = (set: Set) => {
    if (set.time || set.distance) {
       // Cardio display
       let parts = [];
       if (set.time) parts.push(`${set.time}min`);
       if (set.distance) parts.push(`${set.distance}km`);
       if (set.speed) parts.push(`@ ${set.speed}${set.incline ? '' : 'km/h'}`); // Simple formatting
       if (set.incline) parts.push(`Inc: ${set.incline}%`);
       return parts.join(' · ');
    }
    return `${set.weight}kg × ${set.reps}`;
  };

  // View 1: Adding a specific exercise
  if (selectedExerciseDef) {
    return (
      <div className="h-full flex flex-col animate-slide-up pb-20 bg-white">
        {/* Header / Image */}
        <div className="relative w-full h-64 bg-gray-900 overflow-hidden shadow-lg shrink-0">
           <img 
             src={selectedExerciseDef.imageUrl} 
             alt={selectedExerciseDef.name}
             className="w-full h-full object-cover opacity-90 animate-pulse-slow scale-105"
             style={{ animationDuration: '15s' }} 
           />
           <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
             <div className="flex items-center gap-2 mb-1">
               <span className={`text-xs font-bold px-2 py-0.5 rounded-full uppercase ${selectedExerciseDef.type === 'fuerza' ? 'bg-blue-500 text-white' : 'bg-orange-500 text-white'}`}>
                 {selectedExerciseDef.category}
               </span>
             </div>
             <h2 className="text-3xl font-bold text-white leading-tight">{selectedExerciseDef.name}</h2>
           </div>
           <button 
             onClick={() => setSelectedExerciseDef(null)}
             className="absolute top-4 right-4 bg-black/30 p-2 rounded-full text-white hover:bg-black/50 backdrop-blur-md border border-white/10"
           >
             <Trash2 size={20} />
           </button>
        </div>

        {/* History Insight */}
        <div className="px-4 -mt-4 relative z-10">
          {lastPerformance ? (
            <div className="bg-white border border-blue-100 text-blue-900 p-4 rounded-xl shadow-lg flex items-center gap-4">
              <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                <HistoryIcon size={20} />
              </div>
              <div className="text-sm">
                <div className="text-xs text-blue-400 font-bold uppercase tracking-wider">Último registro</div>
                <div className="font-bold text-lg">
                  {renderSetDisplay(lastPerformance)}
                </div>
              </div>
            </div>
          ) : (
             <div className="bg-white border border-gray-100 text-gray-500 p-4 rounded-xl shadow-lg flex items-center gap-4">
               <div className="bg-gray-100 p-2 rounded-full">
                  <Zap size={20} className="text-yellow-500" />
               </div>
               <div className="text-sm">
                  <div className="font-bold text-gray-900">¡Nuevo Ejercicio!</div>
                  <div className="text-xs">Es tu primera vez registrando esto.</div>
               </div>
             </div>
          )}
        </div>

        {/* Sets Inputs */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 mt-2">
           {newSets.map((set, idx) => (
             <div key={set.id} className="flex items-start gap-3 animate-fade-in">
               <div className="w-6 mt-4 text-center text-gray-400 font-mono text-sm font-bold">{idx + 1}</div>
               
               <div className="flex-1">
                 {renderInputFields(set, idx)}
               </div>

               {newSets.length > 1 && (
                 <button onClick={() => removeSet(idx)} className="mt-3 text-red-400 hover:text-red-600 p-2 bg-red-50 rounded-lg">
                   <Trash2 size={18} />
                 </button>
               )}
             </div>
           ))}
           
           <button 
             onClick={addSet}
             className="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 hover:text-blue-500 hover:border-blue-200 hover:bg-blue-50 flex items-center justify-center gap-2 transition-colors mt-4 font-medium"
           >
             <Plus size={18} /> Añadir Serie
           </button>
        </div>

        {/* Actions */}
        <div className="p-4 bg-white border-t border-gray-100">
          <button 
            onClick={confirmAddExercise}
            className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-gray-800 transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Check size={20} />
            Guardar Progreso
          </button>
        </div>
      </div>
    );
  }

  // View 2: Exercise Selector
  if (isAddingExercise) {
    const filtered = PREDEFINED_EXERCISES.filter(ex => {
      const matchesSearch = ex.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = ex.type === selectedType;
      const matchesCategory = selectedCategory === 'Todos' || ex.category === selectedCategory;
      return matchesSearch && matchesType && matchesCategory;
    });

    return (
      <div className="h-full flex flex-col animate-slide-up pb-20 bg-gray-50">
        <div className="bg-white shadow-sm z-10 sticky top-0">
           {/* Search Bar */}
           <div className="p-4 pb-2">
              <div className="relative">
                <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input 
                  autoFocus
                  type="text"
                  placeholder="Buscar ejercicio..."
                  className="w-full pl-10 pr-16 py-3 bg-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all text-gray-900"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button 
                  onClick={() => setIsAddingExercise(false)}
                  className="absolute right-3 top-3.5 text-gray-500 text-sm font-medium bg-white px-2 py-0.5 rounded-md shadow-sm"
                >
                  Esc
                </button>
              </div>
           </div>

           {/* Type Filter Toggles */}
           <div className="px-4 py-2 flex gap-2">
              <button 
                onClick={() => { setSelectedType('fuerza'); setSelectedCategory('Todos'); }}
                className={`flex-1 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${selectedType === 'fuerza' ? 'bg-gray-900 text-white shadow-md' : 'bg-gray-100 text-gray-500'}`}
              >
                <Dumbbell size={16} /> Fuerza
              </button>
              <button 
                onClick={() => { setSelectedType('cardio'); setSelectedCategory('Todos'); }}
                className={`flex-1 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${selectedType === 'cardio' ? 'bg-orange-500 text-white shadow-md' : 'bg-gray-100 text-gray-500'}`}
              >
                <Activity size={16} /> Cardio
              </button>
           </div>

           {/* Category Chips - Only show for Strength (Fuerza) */}
           {selectedType === 'fuerza' && (
             <div className="px-4 py-3 overflow-x-auto scrollbar-hide flex gap-6 border-b border-gray-100 pb-4">
                {availableCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold transition-colors ${selectedCategory === cat ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                  >
                    {cat}
                  </button>
                ))}
             </div>
           )}
        </div>

        {/* List with more spacing and height */}
        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 gap-4">
          {filtered.length === 0 && (
            <div className="text-center py-10 text-gray-400">
              <p>No se encontraron ejercicios.</p>
            </div>
          )}
          {filtered.map((ex) => (
            <button
              key={ex.name}
              onClick={() => handleSelectExercise(ex)}
              className="group flex items-center gap-4 p-3 bg-white rounded-2xl hover:shadow-md transition-all text-left border border-gray-100 overflow-hidden min-h-[100px]"
            >
              <div className="w-20 h-20 rounded-xl bg-gray-200 overflow-hidden shrink-0 relative shadow-inner">
                 <img src={ex.imageUrl} alt={ex.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
              </div>
              
              <div className="flex-1 min-w-0 flex flex-col justify-center h-full py-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] uppercase font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-lg tracking-wider">{ex.category}</span>
                  {ex.type === 'cardio' && <span className="text-[10px] uppercase font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-lg tracking-wider">Cardio</span>}
                </div>
                <h3 className="font-bold text-gray-900 text-lg leading-tight text-wrap pr-2">{ex.name}</h3>
              </div>
              
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors mr-1">
                <Plus size={20} />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // View 3: Workout Summary (Default)
  return (
    <div className="h-full flex flex-col pb-24 animate-fade-in">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Entrenamiento de Hoy</h2>
        <p className="text-gray-500 text-sm">{new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </header>

      <div className="flex-1 overflow-y-auto space-y-4">
        {currentExercises.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-gray-300 border-2 border-dashed border-gray-200 rounded-2xl mt-4 bg-gray-50/50">
             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Dumbbell size={32} className="opacity-30" />
             </div>
             <p className="font-medium">Tu rutina está vacía</p>
             <button 
                onClick={() => setIsAddingExercise(true)}
                className="mt-4 text-blue-500 font-bold text-sm hover:underline"
             >
               Comenzar ahora
             </button>
          </div>
        ) : (
          currentExercises.map((ex, i) => (
            <div key={ex.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-start relative overflow-hidden">
               <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                 {ex.gifUrl && <img src={ex.gifUrl} className="w-full h-full object-cover" alt="mini" />}
               </div>
               <div className="flex-1 min-w-0">
                 <h3 className="font-bold text-gray-900 truncate">{ex.name}</h3>
                 <div className="flex flex-wrap gap-2 mt-2">
                   {ex.sets.map((s, idx) => (
                     <span key={s.id} className="text-xs font-mono bg-gray-50 text-gray-700 px-2 py-1 rounded-md border border-gray-200">
                       {renderSetDisplay(s)}
                     </span>
                   ))}
                 </div>
               </div>
            </div>
          ))
        )}
        
        <button 
          onClick={() => setIsAddingExercise(true)}
          className="w-full py-4 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 text-blue-600 font-bold flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors"
        >
          <Plus size={20} />
          Añadir Ejercicio
        </button>
      </div>

      {currentExercises.length > 0 && (
        <div className="mt-4 animate-slide-up">
           <button 
             onClick={finishWorkout}
             className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 hover:bg-gray-800 transition-transform active:scale-[0.98]"
           >
             <Save size={20} />
             Finalizar Entrenamiento
           </button>
        </div>
      )}
    </div>
  );
};

export default LoggerTab;