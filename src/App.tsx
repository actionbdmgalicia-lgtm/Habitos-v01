// src/App.tsx
import React, { useState, useMemo } from 'react';
import { HabitRow } from './components/HabitRow';
import { ProgressChart } from './components/ProgressChart';

// --- DATOS SIMULADOS (MOCK) ---
// En producción, esto viene de Firestore: collection('habits')
const HABITS = [
  { id: 'h1', name: 'Planificación Semanal', frequency: 'Semanal' },
  { id: 'h2', name: 'Revisión de Stock', frequency: 'Mensual' },
  { id: 'h3', name: 'Limpieza Zona A', frequency: 'Semanal' },
  { id: 'h4', name: 'Llamadas a Clientes', frequency: 'Diaria' },
];

// En producción, esto viene de Firestore: collection('evaluations')
const INITIAL_LOGS = [
  { period: 'Semana 40', habitId: 'h1', score: 3 }, // Verde
  { period: 'Semana 40', habitId: 'h2', score: 1 }, // Rojo
  { period: 'Semana 40', habitId: 'h3', score: 0 }, // Negro
  { period: 'Semana 41', habitId: 'h1', score: 3 },
  { period: 'Semana 41', habitId: 'h2', score: 2 }, // Amarillo
  { period: 'Semana 41', habitId: 'h3', score: 1 },
];

export default function App() {
  const [currentPeriod, setCurrentPeriod] = useState('Semana 42');
  const [logs, setLogs] = useState(INITIAL_LOGS);

  // --- FUNCIÓN PARA GUARDAR (Aquí iría la llamada a Firebase) ---
  const handleScore = (habitId: string, score: number) => {
    // Lógica optimista (actualiza la UI inmediatamente)
    setLogs(prev => {
      // Eliminar registro anterior si existe para ese periodo
      const filtered = prev.filter(l => !(l.habitId === habitId && l.period === currentPeriod));
      // Añadir nuevo
      return [...filtered, { period: currentPeriod, habitId, score }];
    });

    // AQUÍ: addDoc(collection(db, 'evaluations'), { ... })
  };

  // --- CÁLCULO PARA EL GRÁFICO (NORMALIZACIÓN) ---
  const chartData = useMemo(() => {
    // 1. Obtener lista única de periodos
    const periods = Array.from(new Set(logs.map(l => l.period))).sort();
    
    return periods.map(period => {
      const logsInPeriod = logs.filter(l => l.period === period);
      
      // LA FORMULA MÁGICA: Sumar score y dividir por 3
      const totalConsolidated = logsInPeriod.reduce((acc, curr) => {
        return acc + (curr.score / 3);
      }, 0);

      return { period, totalConsolidated };
    });
  }, [logs]);

  // Obtener puntuación actual para pintar los botones
  const getScore = (habitId: string) => {
    return logs.find(l => l.habitId === habitId && l.period === currentPeriod)?.score ?? 0; // Por defecto 0 (Negro)
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Encabezado */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Seguimiento de Hábitos</h1>
          <select 
            value={currentPeriod} 
            onChange={(e) => setCurrentPeriod(e.target.value)}
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 font-medium"
          >
            <option>Semana 40</option>
            <option>Semana 41</option>
            <option>Semana 42</option>
          </select>
        </header>

        {/* Gráfico */}
        <ProgressChart data={chartData} />

        {/* Lista de Evaluación */}
        <div className="bg-gray-50 rounded-xl">
          <h2 className="text-lg font-bold text-gray-700 mb-4 px-2">Evaluación {currentPeriod}</h2>
          {HABITS.map(habit => (
            <HabitRow 
              key={habit.id}
              habitName={habit.name}
              frequency={habit.frequency}
              currentScore={getScore(habit.id)}
              onScore={(score) => handleScore(habit.id, score)}
            />
          ))}
        </div>

      </div>
    </div>
  );
}