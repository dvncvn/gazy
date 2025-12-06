import { Preset, SceneSettings } from '../state/sceneConfig';

const STORAGE_PREFIX = 'gazy_presets_';

/**
 * Generate a unique ID for a preset
 */
function generatePresetId(): string {
  return `preset_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get storage key for a scene's presets
 */
function getStorageKey(sceneId: string): string {
  return `${STORAGE_PREFIX}${sceneId}`;
}

/**
 * Load all presets for a scene
 */
export function loadPresets(sceneId: string): Preset[] {
  try {
    const key = getStorageKey(sceneId);
    const data = localStorage.getItem(key);
    if (!data) return [];
    
    const presets = JSON.parse(data) as Preset[];
    // Validate and return
    return presets.filter((p) => p.id && p.name && p.settings);
  } catch (error) {
    console.error('Error loading presets:', error);
    return [];
  }
}

/**
 * Save a preset for a scene
 */
export function savePreset(sceneId: string, preset: Omit<Preset, 'id' | 'createdAt'>): Preset {
  const presets = loadPresets(sceneId);
  const newPreset: Preset = {
    ...preset,
    id: generatePresetId(),
    createdAt: Date.now(),
  };
  
  presets.push(newPreset);
  
  try {
    const key = getStorageKey(sceneId);
    localStorage.setItem(key, JSON.stringify(presets));
  } catch (error) {
    console.error('Error saving preset:', error);
    // Handle quota exceeded error
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      throw new Error('Storage quota exceeded. Please delete some presets.');
    }
    throw error;
  }
  
  return newPreset;
}

/**
 * Update an existing preset
 */
export function updatePreset(
  sceneId: string,
  presetId: string,
  changes: Partial<Omit<Preset, 'id' | 'createdAt'>>
): Preset | null {
  const presets = loadPresets(sceneId);
  const index = presets.findIndex((p) => p.id === presetId);
  
  if (index === -1) {
    return null;
  }
  
  presets[index] = {
    ...presets[index],
    ...changes,
  };
  
  try {
    const key = getStorageKey(sceneId);
    localStorage.setItem(key, JSON.stringify(presets));
  } catch (error) {
    console.error('Error updating preset:', error);
    throw error;
  }
  
  return presets[index];
}

/**
 * Delete a preset
 */
export function deletePreset(sceneId: string, presetId: string): boolean {
  const presets = loadPresets(sceneId);
  const filtered = presets.filter((p) => p.id !== presetId);
  
  if (filtered.length === presets.length) {
    return false; // Preset not found
  }
  
  try {
    const key = getStorageKey(sceneId);
    localStorage.setItem(key, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting preset:', error);
    throw error;
  }
  
  return true;
}

/**
 * Get a preset by ID
 */
export function getPreset(sceneId: string, presetId: string): Preset | null {
  const presets = loadPresets(sceneId);
  return presets.find((p) => p.id === presetId) || null;
}

