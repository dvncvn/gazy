import { AppStateProvider, useAppState } from './state/AppState';
import CanvasShell from './components/CanvasShell';
import P5Canvas from './components/P5Canvas';
import TopBar from './components/TopBar';
import ControlPanel from './components/ControlPanel';
import { shoegazeNoiseScene } from './scenes/shoegazeNoiseScene';

function AppContent() {
  const { settings, isPaused, uiVisible } = useAppState();

  return (
    <div className="w-full h-full bg-black text-white overflow-hidden relative">
      {/* Canvas */}
      <div className={`absolute inset-0 ${uiVisible ? 'right-80' : ''} ${uiVisible ? 'top-12' : ''} transition-all duration-300`}>
        <CanvasShell settings={settings}>
          {!isPaused && (
            <P5Canvas 
              settings={settings} 
              sketch={shoegazeNoiseScene}
            />
          )}
        </CanvasShell>
      </div>

      {/* UI Overlay */}
      {uiVisible && (
        <>
          <TopBar />
          <ControlPanel />
        </>
      )}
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

