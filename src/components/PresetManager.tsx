import { useState } from 'react';
import { useAppState } from '../state/AppState';

export default function PresetManager() {
  const {
    presets,
    currentPresetId,
    loadPreset,
    saveCurrentAsPreset,
    updateCurrentPreset,
    deleteCurrentPreset,
  } = useAppState();

  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [presetName, setPresetName] = useState('');

  const handleSave = () => {
    if (presetName.trim()) {
      saveCurrentAsPreset(presetName.trim());
      setPresetName('');
      setShowSaveDialog(false);
    }
  };

  const handleUpdate = () => {
    if (currentPresetId) {
      updateCurrentPreset();
    }
  };

  const handleDelete = () => {
    if (currentPresetId && window.confirm('Delete this preset?')) {
      deleteCurrentPreset();
    }
  };

  return (
    <div className="flex items-center gap-2">
      <select
        value={currentPresetId || ''}
        onChange={(e) => {
          if (e.target.value) {
            loadPreset(e.target.value);
          }
        }}
        className="px-3 py-1.5 text-sm bg-neutral-800 border border-neutral-600 rounded text-white focus:outline-none focus:border-purple-500"
      >
        <option value="">No preset</option>
        {presets.map((preset) => (
          <option key={preset.id} value={preset.id}>
            {preset.name}
          </option>
        ))}
      </select>

      <button
        onClick={() => setShowSaveDialog(true)}
        className="px-3 py-1.5 text-sm bg-neutral-800 hover:bg-neutral-700 text-white rounded transition-colors"
        title="Save preset"
      >
        Save
      </button>

      {currentPresetId && (
        <>
          <button
            onClick={handleUpdate}
            className="px-3 py-1.5 text-sm bg-neutral-800 hover:bg-neutral-700 text-white rounded transition-colors"
            title="Update current preset"
          >
            Update
          </button>
          <button
            onClick={handleDelete}
            className="px-3 py-1.5 text-sm bg-neutral-800 hover:bg-red-700 text-white rounded transition-colors"
            title="Delete preset"
          >
            Delete
          </button>
        </>
      )}

      {showSaveDialog && (
        <div className="absolute top-14 left-1/2 transform -translate-x-1/2 bg-neutral-800 border border-neutral-600 rounded-lg p-4 z-20 shadow-lg">
          <h3 className="text-sm font-medium text-white mb-2">Save Preset</h3>
          <input
            type="text"
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSave();
              } else if (e.key === 'Escape') {
                setShowSaveDialog(false);
                setPresetName('');
              }
            }}
            placeholder="Preset name"
            autoFocus
            className="w-full px-3 py-2 text-sm bg-neutral-900 border border-neutral-600 rounded text-white focus:outline-none focus:border-purple-500 mb-2"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 px-3 py-1.5 text-sm bg-purple-600 hover:bg-purple-700 text-white rounded transition-colors"
            >
              Save
            </button>
            <button
              onClick={() => {
                setShowSaveDialog(false);
                setPresetName('');
              }}
              className="flex-1 px-3 py-1.5 text-sm bg-neutral-700 hover:bg-neutral-600 text-white rounded transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

