interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  unit?: string;
}

export default function Slider({
  label,
  value,
  min,
  max,
  step = 0.01,
  onChange,
  unit = '',
}: SliderProps) {
  return (
    <div className="space-y-0.5">
      <div className="flex justify-between items-center">
        <label className="text-xs text-neutral-300">{label}</label>
        <span className="text-xs text-neutral-400">
          {value.toFixed(unit === '%' ? 0 : step < 1 ? 2 : 0)}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
      />
    </div>
  );
}

