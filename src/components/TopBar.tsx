import { useAppState } from '../state/AppState';
import PresetManager from './PresetManager';

export default function TopBar() {
  const { uiVisible, toggleUI, randomizeSettings, currentSceneId, switchScene, availableScenes } = useAppState();

  return (
    <div className="absolute top-0 left-0 right-0 h-12 bg-neutral-900 border-b border-neutral-800 z-10 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-white">Gazy</h1>
        <span className="text-xs text-neutral-400">Shoegaze Visuals</span>
        <select
          value={currentSceneId}
          onChange={(e) => switchScene(e.target.value)}
          className="px-3 py-1.5 text-sm bg-neutral-800 border border-neutral-600 rounded text-white focus:outline-none focus:border-purple-500"
        >
          {availableScenes.map((scene) => (
            <option key={scene.id} value={scene.id}>
              {scene.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-4">
        <PresetManager />
        <button
          onClick={randomizeSettings}
          className="px-3 py-1.5 text-sm bg-neutral-800 hover:bg-neutral-700 text-white rounded transition-colors"
          title="Randomize parameters (R)"
        >
          Randomize
        </button>
        <button
          onClick={toggleUI}
          className="px-3 py-1.5 text-sm bg-neutral-800 hover:bg-neutral-700 text-white rounded transition-colors"
          title="Toggle UI (H)"
        >
          {uiVisible ? 'Hide UI' : 'Show UI'}
        </button>
      </div>
    </div>
  );
}

