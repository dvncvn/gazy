import { useState, ReactNode } from 'react';

interface ControlSectionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export default function ControlSection({
  title,
  children,
  defaultOpen = true,
}: ControlSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-neutral-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-neutral-800/50 transition-colors"
      >
        <h3 className="text-sm font-medium text-neutral-200">{title}</h3>
        <span className="text-neutral-400 text-xs">
          {isOpen ? '▼' : '▶'}
        </span>
      </button>
      {isOpen && (
        <div className="px-4 pb-4 space-y-3 pt-2">
          {children}
        </div>
      )}
    </div>
  );
}

