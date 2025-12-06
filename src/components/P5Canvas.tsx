import { useEffect, useRef } from 'react';
import p5 from 'p5';
import { SceneSettings } from '../state/sceneConfig';

interface P5CanvasProps {
  settings: SceneSettings;
  sketch: (p: p5, settings: SceneSettings) => void;
  className?: string;
  isPaused?: boolean;
}

/**
 * React-friendly p5.js canvas component
 * Creates and manages a p5 instance, re-renders when settings change
 */
export default function P5Canvas({ settings, sketch, className = '', isPaused = false }: P5CanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5InstanceRef = useRef<p5 | null>(null);
  const settingsRef = useRef<SceneSettings>(settings);

  // Keep settings ref updated
  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  // Handle pause/resume
  useEffect(() => {
    if (p5InstanceRef.current) {
      if (isPaused) {
        p5InstanceRef.current.noLoop();
      } else {
        p5InstanceRef.current.loop();
      }
    }
  }, [isPaused]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create p5 instance
    const p5Instance = new p5((p: p5) => {
      p.setup = () => {
        const container = containerRef.current;
        if (!container) return;
        
        const width = container.clientWidth;
        const height = container.clientHeight;
        p.createCanvas(width, height);
        p.frameRate(60); // Ensure 60fps
      };

      p.draw = () => {
        // Use ref to get latest settings
        sketch(p, settingsRef.current);
      };

      p.windowResized = () => {
        const container = containerRef.current;
        if (!container) return;
        
        p.resizeCanvas(container.clientWidth, container.clientHeight);
      };
    }, containerRef.current);

    p5InstanceRef.current = p5Instance;

    // Cleanup
    return () => {
      if (p5InstanceRef.current) {
        p5InstanceRef.current.remove();
        p5InstanceRef.current = null;
      }
    };
  }, [sketch]); // Recreate if sketch function changes

  return <div ref={containerRef} className={`w-full h-full ${className}`} />;
}

