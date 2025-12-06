import { useState, useEffect } from 'react';

interface UIIndicatorProps {
  visible: boolean;
}

/**
 * Subtle indicator shown when UI is hidden
 */
export default function UIIndicator({ visible }: UIIndicatorProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (visible) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 3000);
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [visible]);

  if (!visible || !show) return null;

  return (
    <div
      className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-gray-900/80 backdrop-blur-sm rounded-lg text-sm text-gray-400 transition-opacity duration-500 ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
    >
      Press <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-xs">H</kbd> to show UI
    </div>
  );
}

