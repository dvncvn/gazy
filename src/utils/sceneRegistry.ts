import { SceneConfig, SceneSettings, defaultSceneSettings } from '../state/sceneConfig';
import { shoegazeNoiseScene } from '../scenes/shoegazeNoiseScene';
import { gradientWashScene } from '../scenes/gradientWashScene';
import p5 from 'p5';

export type SceneSketch = (p: p5, settings: SceneSettings) => void;

export interface SceneDefinition {
  id: string;
  name: string;
  engine: 'p5' | 'three';
  sketch: SceneSketch;
  defaultSettings?: Partial<SceneSettings>;
}

/**
 * Scene registry - all available scenes
 */
export const scenes: SceneDefinition[] = [
  {
    id: 'shoegaze-noise',
    name: 'Shoegaze Noise',
    engine: 'p5',
    sketch: shoegazeNoiseScene,
    defaultSettings: {
      grain: {
        enabled: false,
        intensity: 30,
        size: 2,
        seed: 0,
      },
      gradient: {
        mode: 'linear',
        colors: ['#ff6b9d', '#c44569', '#6a2c70'],
        blend: 0.8,
        angle: 45,
      },
    },
  },
  {
    id: 'gradient-wash',
    name: 'Gradient Wash',
    engine: 'p5',
    sketch: gradientWashScene,
    defaultSettings: {
      grain: {
        enabled: false,
        intensity: 20,
        size: 1.5,
        seed: 0,
      },
      gradient: {
        mode: 'radial',
        colors: ['#667eea', '#764ba2', '#f093fb'],
        blend: 0.9,
        angle: 0,
      },
      motion: {
        driftSpeed: 0.4,
        jitterAmount: 0.15,
        pulseIntensity: 0.3,
      },
    },
  },
];

/**
 * Get a scene by ID
 */
export function getSceneById(id: string): SceneDefinition | undefined {
  return scenes.find((scene) => scene.id === id);
}

/**
 * Get the default scene (first one)
 */
export function getDefaultScene(): SceneDefinition {
  return scenes[0];
}

/**
 * Get scene settings with defaults merged
 */
export function getSceneSettings(scene: SceneDefinition): SceneSettings {
  const base = { ...defaultSceneSettings };
  if (scene.defaultSettings) {
    return mergeSettings(base, scene.defaultSettings);
  }
  return base;
}

/**
 * Merge partial settings into full settings
 */
function mergeSettings(
  base: SceneSettings,
  partial: Partial<SceneSettings>
): SceneSettings {
  const merged = { ...base };
  
  Object.keys(partial).forEach((key) => {
    const k = key as keyof SceneSettings;
    if (partial[k] && typeof partial[k] === 'object' && !Array.isArray(partial[k])) {
      merged[k] = { ...base[k], ...partial[k] } as any;
    } else {
      merged[k] = partial[k] as any;
    }
  });
  
  return merged;
}

