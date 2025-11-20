import React, { useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Workout } from '../types';
import { Trophy, Calendar } from 'lucide-react';

interface SummaryTabProps {
  workouts: Workout[];
}

const SummaryTab: React.FC<SummaryTabProps> = ({ workouts }) => {
  // Algorithm to calculate Performance Score
  const getWeeklyPerformance = () => {
    const weeks: Record<string, number> = {};
    const today = new Date();
    
    // Initialize last 4 weeks with 0
    for (let i = 3; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - (i * 7));
      const weekKey = `Sem ${getWeekNumber(d)}`;
      weeks[weekKey] = 0;
    }

    // Group workouts by week
    const workoutsByWeek: Record<string, Workout[]> = {};
    
    workouts.forEach(w => {
      const date = new Date(w.date);
      // Only consider last 4 weeks
      if ((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24) < 28) {
        const weekKey = `Sem ${getWeekNumber(date)}`;
        if (!workoutsByWeek[weekKey]) workoutsByWeek[weekKey] = [];
        workoutsByWeek[weekKey].push(w);
      }
    });

    // Calculate score per week
    Object.keys(weeks).forEach(weekKey => {
      const weekWorkouts = workoutsByWeek[weekKey] || [];
      const exerciseMax1RM: Record<string, number> = {};

      weekWorkouts.forEach(workout => {
        workout.exercises.forEach(ex => {
          if (ex.sets.length > 0) {
            // Basic score logic
            const maxSetScore = ex.sets.reduce((max, set) => {
              // For cardio, use time as a proxy for score (1 min = 1 point roughly)
              if (set.time) return set.time > max ? set.time : max;
              
              // For strength: Epley Formula
              const estimated1RM = set.weight * (1 + set.reps / 30);
              return estimated1RM > max ? estimated1RM : max;
            }, 0);

            if (!exerciseMax1RM[ex.name] || maxSetScore > exerciseMax1RM[ex.name]) {
              exerciseMax1RM[ex.name] = maxSetScore;
            }
          }
        });
      });

      const weeklyScore = Object.values(exerciseMax1RM).reduce((acc, val) => acc + val, 0);
      weeks[weekKey] = Math.round(weeklyScore);
    });

    return Object.entries(weeks).map(([name, score]) => ({
      name,
      score
    }));
  };

  const getWeekNumber = (d: Date) => {
    const onejan = new Date(d.getFullYear(), 0, 1);
    return Math.ceil((((d.getTime() - onejan.getTime()) / 86400000) + onejan.getDay() + 1) / 7);
  };

  const getWorkoutCounts = () => {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const oneYearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);

    return {
      week: workouts.filter(w => new Date(w.date) >= oneWeekAgo).length,
      month: workouts.filter(w => new Date(w.date) >= oneMonthAgo).length,
      year: workouts.filter(w => new Date(w.date) >= oneYearAgo).length,
    };
  };

  const chartData = getWeeklyPerformance();
  const counts = getWorkoutCounts();

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Resumen Semanal</h2>
        <p className="text-gray-500 text-sm">Tu rendimiento y evolución.</p>
      </header>

      {/* Chart Section - Performance */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            Rendimiento
          </h3>
          <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-1 rounded-full">Últimas 4 semanas</span>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 12, fill: '#6b7280'}} 
                dy={10}
              />
              <YAxis hide />
              <Tooltip 
                cursor={{fill: '#f9fafb'}}
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
              />
              <Bar 
                dataKey="score" 
                fill="#8b5cf6" 
                radius={[6, 6, 0, 0]} 
                barSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Workouts Stats */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="text-gray-900 font-bold text-lg flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-blue-500" />
          Entrenamientos Realizados
        </div>
        <div className="grid grid-cols-3 gap-4 text-center divide-x divide-gray-100">
          <div>
             <div className="text-3xl font-bold text-gray-900">{counts.week}</div>
             <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Semana</div>
          </div>
          <div>
             <div className="text-3xl font-bold text-gray-900">{counts.month}</div>
             <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Mes</div>
          </div>
          <div>
             <div className="text-3xl font-bold text-gray-900">{counts.year}</div>
             <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">Año</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryTab;