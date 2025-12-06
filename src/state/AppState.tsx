import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { SceneSettings, defaultSceneSettings } from './sceneConfig';
import { Preset, loadPresets, savePreset, updatePreset, deletePreset } from '../utils/presets';
import { getDefaultScene, getSceneById, getSceneSettings, scenes } from '../utils/sceneRegistry';

interface AppState {
  settings: SceneSettings;
  uiVisible: boolean;
  isPaused: boolean;
  currentSceneId: string;
  currentPresetId: string | null;
  presets: Preset[];
  updateSettings: (updates: Partial<SceneSettings>) => void;
  toggleUI: () => void;
  togglePause: () => void;
  randomizeSettings: () => void;
  loadPreset: (presetId: string) => void;
  saveCurrentAsPreset: (name: string) => Preset;
  updateCurrentPreset: () => void;
  deleteCurrentPreset: () => void;
  cyclePreset: (direction: 'next' | 'prev') => void;
  refreshPresets: () => void;
  switchScene: (sceneId: string) => void;
  availableScenes: typeof scenes;
}

const AppStateContext = createContext<AppState | undefined>(undefined);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const defaultScene = getDefaultScene();
  const [currentSceneId, setCurrentSceneId] = useState(defaultScene.id);
  const [settings, setSettings] = useState<SceneSettings>(() => getSceneSettings(defaultScene));
  const [uiVisible, setUiVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [currentPresetId, setCurrentPresetId] = useState<string | null>(null);
  const [presets, setPresets] = useState<Preset[]>(() => loadPresets(defaultScene.id));

  // Reload presets when scene changes
  useEffect(() => {
    setPresets(loadPresets(currentSceneId));
    setCurrentPresetId(null);
  }, [currentSceneId]);

  const updateSettings = (updates: Partial<SceneSettings>) => {
    setSettings((prev) => ({
      ...prev,
      ...Object.entries(updates).reduce((acc, [key, value]) => {
        if (value && typeof value === 'object' && !Array.isArray(value)) {
          acc[key] = { ...prev[key as keyof SceneSettings], ...value };
        } else {
          acc[key] = value;
        }
        return acc;
      }, {} as Partial<SceneSettings>),
    }));
  };

  const toggleUI = () => setUiVisible((prev) => !prev);
  const togglePause = () => setIsPaused((prev) => !prev);

  const randomizeSettings = () => {
    setSettings({
      grain: {
        enabled: Math.random() > 0.5,
        intensity: Math.random() * 100,
        size: Math.random() * 9 + 1,
        seed: Math.floor(Math.random() * 10000),
      },
      gradient: {
        mode: ['linear', 'radial', 'multi'][Math.floor(Math.random() * 3)] as 'linear' | 'radial' | 'multi',
        colors: [
          `#${Math.floor(Math.random() * 16777215).toString(16)}`,
          `#${Math.floor(Math.random() * 16777215).toString(16)}`,
          `#${Math.floor(Math.random() * 16777215).toString(16)}`,
        ],
        blend: Math.random(),
        angle: Math.random() * 360,
      },
      pixelation: {
        enabled: Math.random() > 0.7,
        size: Math.random() * 79 + 1,
      },
      colorAdjust: {
        hueShift: Math.random() * 360,
        saturation: Math.random() * 2,
        brightness: Math.random() * 2,
      },
      motion: {
        driftSpeed: Math.random(),
        jitterAmount: Math.random(),
        pulseIntensity: Math.random(),
      },
      postFx: {
        blurAmount: Math.random() * 40,
        vignetteStrength: Math.random(),
        rgbSplit: Math.random(),
      },
    });
    setCurrentPresetId(null); // Clear preset when randomizing
  };

  const loadPreset = (presetId: string) => {
    const preset = presets.find((p) => p.id === presetId);
    if (preset) {
      setSettings(preset.settings);
      setCurrentPresetId(presetId);
    }
  };

  const saveCurrentAsPreset = (name: string): Preset => {
    const preset = savePreset(currentSceneId, {
      name,
      settings,
    });
    setPresets([...presets, preset]);
    setCurrentPresetId(preset.id);
    return preset;
  };

  const updateCurrentPreset = () => {
    if (!currentPresetId) return;
    
    const updated = updatePreset(currentSceneId, currentPresetId, {
      settings,
    });
    
    if (updated) {
      setPresets(presets.map((p) => (p.id === currentPresetId ? updated : p)));
    }
  };

  const deleteCurrentPreset = () => {
    if (!currentPresetId) return;
    
    if (deletePreset(currentSceneId, currentPresetId)) {
      setPresets(presets.filter((p) => p.id !== currentPresetId));
      setCurrentPresetId(null);
    }
  };

  const cyclePreset = (direction: 'next' | 'prev') => {
    if (presets.length === 0) return;
    
    const currentIndex = currentPresetId
      ? presets.findIndex((p) => p.id === currentPresetId)
      : -1;
    
    let newIndex: number;
    if (direction === 'next') {
      newIndex = currentIndex < presets.length - 1 ? currentIndex + 1 : 0;
    } else {
      newIndex = currentIndex > 0 ? currentIndex - 1 : presets.length - 1;
    }
    
    loadPreset(presets[newIndex].id);
  };

  const refreshPresets = () => {
    setPresets(loadPresets(currentSceneId));
  };

  const switchScene = (sceneId: string) => {
    const scene = getSceneById(sceneId);
    if (scene) {
      setCurrentSceneId(sceneId);
      setSettings(getSceneSettings(scene));
      setCurrentPresetId(null);
    }
  };

  return (
    <AppStateContext.Provider
      value={{
        settings,
        uiVisible,
        isPaused,
        currentSceneId,
        currentPresetId,
        presets,
        updateSettings,
        toggleUI,
        togglePause,
        randomizeSettings,
        loadPreset,
        saveCurrentAsPreset,
        updateCurrentPreset,
        deleteCurrentPreset,
        cyclePreset,
        refreshPresets,
        switchScene,
        availableScenes: scenes,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}

