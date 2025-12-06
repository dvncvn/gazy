import { useAppState } from '../state/AppState';

export default function TopBar() {
  const { uiVisible, toggleUI, randomizeSettings } = useAppState();

  return (
    <div className="absolute top-0 left-0 right-0 h-12 bg-gray-900/90 backdrop-blur-sm border-b border-gray-800 z-10 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-white">Gazy</h1>
        <span className="text-xs text-gray-400">Shoegaze Visuals</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={randomizeSettings}
          className="px-3 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 text-white rounded transition-colors"
          title="Randomize parameters (R)"
        >
          Randomize
        </button>
        <button
          onClick={toggleUI}
          className="px-3 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 text-white rounded transition-colors"
          title="Toggle UI (H)"
        >
          {uiVisible ? 'Hide UI' : 'Show UI'}
        </button>
      </div>
    </div>
  );
}

