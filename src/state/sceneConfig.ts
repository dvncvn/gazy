/**
 * Core type definitions for scene settings and configuration
 */

export type SceneSettings = {
  grain: {
    enabled: boolean;
    intensity: number; // 0–100
    size: number; // px (1–10)
    seed: number;
  };
  gradient: {
    mode: "linear" | "radial" | "multi";
    colors: string[]; // hex or hsl strings (at least 3)
    blend: number; // 0–1
    angle: number; // 0–360 degrees (for linear)
  };
  pixelation: {
    enabled: boolean;
    size: number; // pixel block (1–80)
  };
  colorAdjust: {
    hueShift: number; // 0–360
    saturation: number; // 0–2 multiplier
    brightness: number; // 0–2 multiplier
  };
  motion: {
    driftSpeed: number; // 0–1
    jitterAmount: number; // 0–1
    pulseIntensity: number; // 0–1
  };
  postFx: {
    blurAmount: number; // 0–40
    vignetteStrength: number; // 0–1
    rgbSplit: number; // 0–1 (0 = off)
  };
};

export type SceneConfig = {
  id: string;
  name: string;
  engine: "p5" | "three";
  settings: SceneSettings;
};

export type Preset = {
  id: string;
  name: string;
  settings: SceneSettings;
  createdAt: number; // timestamp
};

/**
 * Default scene settings
 */
export const defaultSceneSettings: SceneSettings = {
  grain: {
    enabled: false,
    intensity: 30,
    size: 2,
    seed: 0,
  },
  gradient: {
    mode: "linear",
    colors: ["#ff6b9d", "#c44569", "#6a2c70"],
    blend: 0.8,
    angle: 45,
  },
  pixelation: {
    enabled: false,
    size: 4,
  },
  colorAdjust: {
    hueShift: 0,
    saturation: 1,
    brightness: 1,
  },
  motion: {
    driftSpeed: 0.3,
    jitterAmount: 0.1,
    pulseIntensity: 0.2,
  },
  postFx: {
    blurAmount: 0,
    vignetteStrength: 0.3,
    rgbSplit: 0,
  },
};

/**
 * Parameter ranges for validation and UI controls
 */
export const parameterRanges = {
  grain: {
    intensity: { min: 0, max: 100, step: 1 },
    size: { min: 1, max: 10, step: 1 },
  },
  pixelation: {
    size: { min: 1, max: 80, step: 1 },
  },
  colorAdjust: {
    hueShift: { min: 0, max: 360, step: 1 },
    saturation: { min: 0, max: 2, step: 0.01 },
    brightness: { min: 0, max: 2, step: 0.01 },
  },
  motion: {
    driftSpeed: { min: 0, max: 1, step: 0.01 },
    jitterAmount: { min: 0, max: 1, step: 0.01 },
    pulseIntensity: { min: 0, max: 1, step: 0.01 },
  },
  postFx: {
    blurAmount: { min: 0, max: 40, step: 1 },
    vignetteStrength: { min: 0, max: 1, step: 0.01 },
    rgbSplit: { min: 0, max: 1, step: 0.01 },
  },
} as const;

