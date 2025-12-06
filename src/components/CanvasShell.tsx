import { ReactNode } from 'react';
import { SceneSettings } from '../state/sceneConfig';

interface CanvasShellProps {
  children: ReactNode;
  settings: SceneSettings;
  className?: string;
}

/**
 * Generic wrapper component for canvas-based scenes (p5.js, Three.js, etc.)
 * Handles container sizing and provides a consistent interface
 */
export default function CanvasShell({ children, settings, className = '' }: CanvasShellProps) {
  return (
    <div 
      className={`w-full h-full relative ${className}`}
      style={{ 
        backgroundColor: '#171717', // neutral-900
      }}
    >
      {children}
    </div>
  );
}

