import React, { useState } from 'react';
import { Calendar, ChevronRight, Pencil, Trash2, X, Plus, Save, MapPin, Timer, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import { Workout, HistoryViewMode, Set } from '../types';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface HistoryTabProps {
  workouts: Workout[];
  onUpdateWorkout: (workout: Workout) => void;
}

interface EditingState {
  workout: Workout;
  exerciseIndex: number;
  sets: Set[];
}

const HistoryTab: React.FC<HistoryTabProps> = ({ workouts, onUpdateWorkout }) => {
  const [viewMode, setViewMode] = useState<HistoryViewMode>('date');
  const [selectedExerciseForHistory, setSelectedExerciseForHistory] = useState<string | null>(null);
  const [editingState, setEditingState] = useState<EditingState | null>(null);
  
  // State to track which workouts are expanded in date view
  const [expandedWorkoutIds, setExpandedWorkoutIds] = useState<string[]>([]);

  const toggleWorkoutExpansion = (id: string) => {
    setExpandedWorkoutIds(prev => 
      prev.includes(id) ? prev.filter(workoutId => workoutId !== id) : [...prev, id]
    );
  };

  // Helpers for Data
  const getUniqueExerciseNames = () => {
    const names = new Set<string>();
    workouts.forEach(w => w.exercises.forEach(e => names.add(e.name)));
    return Array.from(names).sort();
  };

  const getExerciseHistoryData = (exerciseName: string) => {
    const data: any[] = [];
    workouts.forEach(w => {
      const ex = w.exercises.find(e => e.name === exerciseName);
      if (ex) {
        const maxWeight = ex.sets.reduce((acc, s) => Math.max(acc, s.weight || 0), 0);
        if (maxWeight > 0) {
          data.push({
            date: new Date(w.date).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' }),
            weight: maxWeight,
            fullDate: new Date(w.date).toLocaleDateString('es-ES')
          });
        }
      }
    });
    return data; 
  };

  const startEditing = (workout: Workout, exerciseIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const setsCopy = JSON.parse(JSON.stringify(workout.exercises[exerciseIndex].sets));
    setEditingState({
      workout: workout,
      exerciseIndex: exerciseIndex,
      sets: setsCopy
    });
  };

  const updateEditingSet = (setIndex: number, field: keyof Set, value: string) => {
    if (!editingState) return;
    const newSets = [...editingState.sets];
    // @ts-ignore
    newSets[setIndex] = { ...newSets[setIndex], [field]: Number(value) };
    setEditingState({ ...editingState, sets: newSets });
  };

  const removeEditingSet = (setIndex: number) => {
    if (!editingState) return;
    if (editingState.sets.length <= 1) return;
    const newSets = editingState.sets.filter((_, i) => i !== setIndex);
    setEditingState({ ...editingState, sets: newSets });
  };

  const addEditingSet = () => {
    if (!editingState) return;
    const lastSet = editingState.sets[editingState.sets.length - 1];
    const newSet: Set = { 
      id: Date.now().toString(), 
      weight: lastSet ? lastSet.weight : 0, 
      reps: lastSet ? lastSet.reps : 0,
      time: lastSet ? lastSet.time : 0,
      distance: lastSet ? lastSet.distance : 0,
      speed: lastSet ? lastSet.speed : 0,
      incline: lastSet ? lastSet.incline : 0
    };
    setEditingState({ ...editingState, sets: [...editingState.sets, newSet] });
  };

  const saveEditing = () => {
    if (!editingState) return;
    const updatedExercises = [...editingState.workout.exercises];
    updatedExercises[editingState.exerciseIndex] = {
      ...updatedExercises[editingState.exerciseIndex],
      sets: editingState.sets
    };
    
    const updatedWorkout = { ...editingState.workout, exercises: updatedExercises };
    onUpdateWorkout(updatedWorkout);
    setEditingState(null);
  };

  const deleteExercise = () => {
    if (!editingState) return;
    if (window.confirm("¿Estás seguro de que quieres eliminar este ejercicio y todos sus registros de este día?")) {
      const updatedExercises = editingState.workout.exercises.filter((_, i) => i !== editingState.exerciseIndex);
      const updatedWorkout = { ...editingState.workout, exercises: updatedExercises };
      onUpdateWorkout(updatedWorkout);
      setEditingState(null);
    }
  };

  const renderSetDisplay = (set: Set) => {
    if (set.time || set.distance) {
       let parts = [];
       if (set.time) parts.push(`${set.time}m`);
       if (set.distance) parts.push(`${set.distance}km`);
       if (set.speed) parts.push(`${set.speed}vel`);
       if (set.incline) parts.push(`${set.incline}%`);
       return parts.join(' · ');
    }
    return `${set.weight}kg × ${set.reps}`;
  };

  return (
    <div className="pb-20 animate-fade-in min-h-full relative">
      {/* Toggle Header */}
      <div className="flex p-1 bg-gray-200 rounded-xl mb-6 sticky top-0 z-20 shadow-sm">
        <button 
          onClick={() => { setViewMode('date'); setSelectedExerciseForHistory(null); }}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${viewMode === 'date' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
        >
          Por Fecha
        </button>
        <button 
          onClick={() => setViewMode('exercise')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${viewMode === 'exercise' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
        >
          Por Ejercicio
        </button>
      </div>

      {/* Mode: By Date (Accordion Timeline) */}
      {viewMode === 'date' && (
        <div className="space-y-3 relative px-1">
          {workouts.length === 0 && (
            <div className="text-center text-gray-400 py-10">No hay historial aún.</div>
          )}
          
          {[...workouts].reverse().map((workout) => {
            const isExpanded = expandedWorkoutIds.includes(workout.id);
            
            return (
              <div key={workout.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all">
                {/* Header / Toggler */}
                <button 
                  onClick={() => toggleWorkoutExpansion(workout.id)}
                  className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors text-left"
                >
                   <h4 className="font-bold text-gray-900 text-base">
                      Entreno {new Date(workout.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}
                   </h4>
                   <div className="text-gray-400">
                     {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                   </div>
                </button>

                {/* Expanded Content - Compact Exercises */}
                {isExpanded && (
                  <div className="border-t border-gray-100 bg-gray-50/50 p-3 space-y-2 animate-fade-in">
                     {workout.exercises.map((ex, idx) => (
                       <div key={ex.id} className="bg-white p-3 rounded-xl border border-gray-100 relative group">
                          <div className="flex justify-between items-start mb-1.5">
                             <h4 className="font-bold text-gray-800 text-xs uppercase tracking-wide">{ex.name}</h4>
                             <button 
                               onClick={(e) => startEditing(workout, idx, e)}
                               className="p-1 text-gray-300 hover:text-blue-500 bg-gray-50 rounded hover:bg-blue-50 transition-all"
                             >
                               <Pencil size={12} />
                             </button>
                          </div>
                          
                          <div className="flex flex-wrap gap-1.5">
                            {ex.sets.map((set, sIdx) => (
                              <span key={sIdx} className={`text-[10px] font-mono px-1.5 py-0.5 rounded border flex items-center gap-1 ${set.time ? 'bg-orange-50 text-orange-700 border-orange-100' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                                {renderSetDisplay(set)}
                              </span>
                            ))}
                          </div>
                       </div>
                     ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Mode: By Exercise */}
      {viewMode === 'exercise' && (
        <div className="h-full flex flex-col">
          {!selectedExerciseForHistory ? (
            <div className="grid grid-cols-1 gap-2">
              {getUniqueExerciseNames().map(name => (
                <button 
                  key={name}
                  onClick={() => setSelectedExerciseForHistory(name)}
                  className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-blue-300 transition-colors text-left"
                >
                  <span className="font-bold text-gray-800">{name}</span>
                  <ChevronRight size={16} className="text-gray-300" />
                </button>
              ))}
            </div>
          ) : (
            <div className="animate-slide-up">
              <button 
                onClick={() => setSelectedExerciseForHistory(null)}
                className="text-sm text-blue-500 mb-4 font-medium flex items-center gap-1"
              >
                ← Volver a la lista
              </button>
              
              <h3 className="text-xl font-bold text-gray-900 mb-6">{selectedExerciseForHistory}</h3>
              
              {/* Chart */}
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 h-64 mb-6">
                 <div className="text-xs text-gray-400 mb-2 uppercase font-bold tracking-wider">Progreso (Peso Máx)</div>
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={getExerciseHistoryData(selectedExerciseForHistory)}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="date" tick={{fontSize: 10}} axisLine={false} tickLine={false} dy={10} />
                      <YAxis hide domain={['auto', 'auto']} />
                      <Tooltip 
                        contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}}
                        labelStyle={{color: '#9ca3af', marginBottom: '0.25rem'}}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="weight" 
                        stroke="#3b82f6" 
                        strokeWidth={3} 
                        dot={{r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} 
                        activeDot={{r: 6}}
                      />
                    </LineChart>
                 </ResponsiveContainer>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-gray-900 text-sm mb-2">Registros</h4>
                {workouts
                  .filter(w => w.exercises.some(e => e.name === selectedExerciseForHistory))
                  .reverse()
                  .map(w => {
                    const exerciseIndex = w.exercises.findIndex(e => e.name === selectedExerciseForHistory);
                    if (exerciseIndex === -1) return null;
                    const ex = w.exercises[exerciseIndex];

                    return (
                      <div key={w.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm relative group">
                        <div className="flex justify-between items-start mb-2">
                           <div className="text-xs text-gray-400">
                             {new Date(w.date).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                           </div>
                           <button 
                              onClick={(e) => startEditing(w, exerciseIndex, e)}
                              className="p-1 text-gray-300 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                           >
                             <Pencil size={14} />
                           </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                           {ex.sets.map((s, idx) => (
                             <span key={idx} className="bg-gray-50 text-gray-700 px-2 py-1 rounded-md text-sm border border-gray-200 font-mono">
                               {renderSetDisplay(s)}
                             </span>
                           ))}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Editing Modal Overlay */}
      {editingState && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-end sm:items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 animate-slide-up shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{editingState.workout.exercises[editingState.exerciseIndex].name}</h3>
                <p className="text-sm text-gray-500">
                  {new Date(editingState.workout.date).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
              </div>
              <button 
                onClick={() => setEditingState(null)}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-6">
              {editingState.sets.map((set, idx) => (
                <div key={idx} className="flex items-center gap-3 flex-wrap bg-gray-50 p-2 rounded-xl">
                  <div className="w-6 text-center text-gray-400 font-mono text-sm font-bold">{idx + 1}</div>
                  
                  {/* Conditional inputs based on what fields are present in the set */}
                  {(set.weight !== undefined && set.weight >= 0 && !set.time) ? (
                    <>
                      <div className="flex-1">
                        <input 
                          type="number" 
                          value={set.weight}
                          onChange={(e) => updateEditingSet(idx, 'weight', e.target.value)}
                          className="w-full px-2 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold text-gray-900 text-center"
                        />
                        <div className="text-[10px] text-center text-gray-400 mt-1">KG</div>
                      </div>
                      <div className="flex-1">
                        <input 
                          type="number" 
                          value={set.reps}
                          onChange={(e) => updateEditingSet(idx, 'reps', e.target.value)}
                          className="w-full px-2 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold text-gray-900 text-center"
                        />
                        <div className="text-[10px] text-center text-gray-400 mt-1">REPS</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex-1 min-w-[60px]">
                         <input type="number" value={set.time} onChange={(e) => updateEditingSet(idx, 'time', e.target.value)} className="w-full px-1 py-2 bg-white border rounded-lg text-center font-bold text-sm" />
                         <div className="text-[10px] text-center text-gray-400">Min</div>
                      </div>
                      {set.distance !== undefined && (
                        <div className="flex-1 min-w-[60px]">
                           <input type="number" value={set.distance} onChange={(e) => updateEditingSet(idx, 'distance', e.target.value)} className="w-full px-1 py-2 bg-white border rounded-lg text-center font-bold text-sm" />
                           <div className="text-[10px] text-center text-gray-400">Km</div>
                        </div>
                      )}
                    </>
                  )}
                  
                  {editingState.sets.length > 1 && (
                    <button 
                      onClick={() => removeEditingSet(idx)}
                      className="p-2 text-red-400 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
              <button 
                onClick={addEditingSet}
                className="w-full py-3 border border-dashed border-gray-300 rounded-xl text-gray-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 flex items-center justify-center gap-2 transition-colors text-sm font-medium"
              >
                <Plus size={16} /> Añadir Serie
              </button>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={deleteExercise}
                className="px-4 py-3 rounded-xl border border-red-200 text-red-600 font-bold hover:bg-red-50 transition-colors flex items-center justify-center"
              >
                <Trash2 size={20} />
              </button>
              <button 
                onClick={saveEditing}
                className="flex-1 bg-gray-900 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-gray-800 transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Save size={20} />
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryTab;