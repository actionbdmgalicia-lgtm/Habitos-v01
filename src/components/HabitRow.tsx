// src/components/HabitRow.tsx

// Escala definida: 0 (Negro), 1 (Rojo), 2 (Amarillo), 3 (Verde)
const SCALE = [
  { value: 0, label: "No empezado", color: "bg-black border-black text-white", hover: "hover:bg-gray-800" },
  { value: 1, label: "Primeros pasos", color: "bg-red-500 border-red-500 text-white", hover: "hover:bg-red-600" },
  { value: 2, label: "Casi consolidado", color: "bg-yellow-400 border-yellow-400 text-white", hover: "hover:bg-yellow-500" },
  { value: 3, label: "Hábito", color: "bg-green-500 border-green-500 text-white", hover: "hover:bg-green-600" }
];

interface HabitRowProps {
  habitName: string;
  frequency: string;
  currentScore: number; // Valor actual en la BD (0, 1, 2, 3)
  onScore: (val: number) => void;
  readOnly?: boolean;
}

export function HabitRow({ habitName, frequency, currentScore, onScore, readOnly }: HabitRowProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 mb-3">
      <div className="mb-3 sm:mb-0">
        <h3 className="font-semibold text-gray-800">{habitName}</h3>
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-100 px-2 py-1 rounded">
          {frequency}
        </span>
      </div>

      <div className="flex gap-2">
        {SCALE.map((level) => (
          <button
            key={level.value}
            disabled={readOnly}
            onClick={() => onScore(level.value)}
            title={level.label}
            className={`
              w-10 h-10 rounded-lg font-bold text-md transition-all duration-200 border-2 flex items-center justify-center
              ${currentScore === level.value 
                ? `${level.color} scale-110 shadow-lg ring-2 ring-offset-2 ring-gray-200` 
                : `bg-white text-gray-300 border-gray-200 ${readOnly ? '' : level.hover}`
              }
              ${readOnly ? 'cursor-default opacity-80' : 'cursor-pointer'}
            `}
          >
            {level.value}
          </button>
        ))}
      </div>
    </div>
  );
}