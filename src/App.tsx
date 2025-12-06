import { AppStateProvider, useAppState } from './state/AppState';
import CanvasShell from './components/CanvasShell';
import P5Canvas from './components/P5Canvas';
import { shoegazeNoiseScene } from './scenes/shoegazeNoiseScene';

function AppContent() {
  const { settings, isPaused } = useAppState();

  return (
    <div className="w-full h-full bg-black text-white overflow-hidden">
      <CanvasShell settings={settings}>
        {!isPaused && (
          <P5Canvas 
            settings={settings} 
            sketch={shoegazeNoiseScene}
          />
        )}
      </CanvasShell>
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

