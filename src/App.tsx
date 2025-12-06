import { useEffect } from 'react';
import { AppStateProvider, useAppState } from './state/AppState';
import CanvasShell from './components/CanvasShell';
import P5Canvas from './components/P5Canvas';
import TopBar from './components/TopBar';
import ControlPanel from './components/ControlPanel';
import UIIndicator from './components/UIIndicator';
import { setupKeyboardShortcuts } from './utils/keyboardShortcuts';
import { getSceneById } from './utils/sceneRegistry';

function AppContent() {
  const {
    settings,
    isPaused,
    uiVisible,
    currentSceneId,
    toggleUI,
    togglePause,
    randomizeSettings,
    updateSettings,
    cyclePreset,
    switchScene,
    availableScenes,
  } = useAppState();

  // Set up keyboard shortcuts
  useEffect(() => {
    const cleanup = setupKeyboardShortcuts(
      toggleUI,
      togglePause,
      randomizeSettings,
      updateSettings,
      settings,
      cyclePreset,
      switchScene,
      availableScenes
    );
    return cleanup;
  }, [toggleUI, togglePause, randomizeSettings, updateSettings, settings, cyclePreset, switchScene, availableScenes]);

  return (
    <div className="w-full h-full bg-neutral-900 text-white overflow-hidden relative">
      {/* Canvas */}
      <div className={`absolute inset-0 ${uiVisible ? 'right-80' : ''} ${uiVisible ? 'top-12' : ''} transition-all duration-300`}>
        <CanvasShell settings={settings}>
          {(() => {
            const scene = getSceneById(currentSceneId);
            if (scene && scene.engine === 'p5') {
              return (
                <P5Canvas 
                  settings={settings} 
                  sketch={scene.sketch}
                  isPaused={isPaused}
                />
              );
            }
            return null;
          })()}
        </CanvasShell>
      </div>

      {/* UI Overlay */}
      {uiVisible && (
        <>
          <TopBar />
          <ControlPanel />
        </>
      )}

      {/* UI Indicator when hidden */}
      {!uiVisible && <UIIndicator visible={!uiVisible} />}
    </div>
  );
}

function App() {
  return (
    <AppStateProvider>
      <AppContent />
    </AppStateProvider>
  );
}

export default App;

