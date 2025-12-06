export type KeyboardShortcutHandler = () => void;

export interface KeyboardShortcut {
  key: string;
  handler: KeyboardShortcutHandler;
  description: string;
  preventDefault?: boolean;
}

/**
 * Keyboard shortcut definitions
 */
export function createKeyboardShortcuts(
  toggleUI: () => void,
  togglePause: () => void,
  randomizeSettings: () => void,
  updateSettings: (updates: any) => void,
  settings: any,
  cyclePreset: (direction: 'next' | 'prev') => void,
  switchScene: (sceneId: string) => void,
  availableScenes: any[]
): KeyboardShortcut[] {
  return [
    {
      key: 'h',
      handler: toggleUI,
      description: 'Toggle UI visibility',
      preventDefault: true,
    },
    {
      key: 'H',
      handler: toggleUI,
      description: 'Toggle UI visibility',
      preventDefault: true,
    },
    {
      key: ' ',
      handler: togglePause,
      description: 'Pause/resume animation',
      preventDefault: true,
    },
    {
      key: 'r',
      handler: randomizeSettings,
      description: 'Randomize parameters',
      preventDefault: true,
    },
    {
      key: 'R',
      handler: randomizeSettings,
      description: 'Randomize parameters',
      preventDefault: true,
    },
    {
      key: 'g',
      handler: () => {
        updateSettings({
          grain: { enabled: !settings.grain.enabled },
        });
      },
      description: 'Toggle grain',
      preventDefault: true,
    },
    {
      key: 'G',
      handler: () => {
        updateSettings({
          grain: { enabled: !settings.grain.enabled },
        });
      },
      description: 'Toggle grain',
      preventDefault: true,
    },
    {
      key: 'p',
      handler: () => {
        updateSettings({
          pixelation: { enabled: !settings.pixelation.enabled },
        });
      },
      description: 'Toggle pixelation',
      preventDefault: true,
    },
    {
      key: 'P',
      handler: () => {
        updateSettings({
          pixelation: { enabled: !settings.pixelation.enabled },
        });
      },
      description: 'Toggle pixelation',
      preventDefault: true,
    },
    {
      key: 'f',
      handler: () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {
            // Fullscreen not supported or denied
          });
        } else {
          document.exitFullscreen();
        }
      },
      description: 'Toggle fullscreen',
      preventDefault: true,
    },
    {
      key: 'F',
      handler: () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {
            // Fullscreen not supported or denied
          });
        } else {
          document.exitFullscreen();
        }
      },
      description: 'Toggle fullscreen',
      preventDefault: true,
    },
    {
      key: '1',
      handler: () => {
        switchScene(availableScenes[0]?.id || '');
      },
      description: 'Switch to scene 1',
      preventDefault: true,
    },
    {
      key: '2',
      handler: () => {
        switchScene(availableScenes[1]?.id || '');
      },
      description: 'Switch to scene 2',
      preventDefault: true,
    },
    {
      key: '3',
      handler: () => {
        switchScene(availableScenes[2]?.id || '');
      },
      description: 'Switch to scene 3',
      preventDefault: true,
    },
    {
      key: '[',
      handler: () => {
        cyclePreset('prev');
      },
      description: 'Previous preset',
      preventDefault: true,
    },
    {
      key: ']',
      handler: () => {
        cyclePreset('next');
      },
      description: 'Next preset',
      preventDefault: true,
    },
  ];
}

/**
 * Set up global keyboard event listener
 */
export function setupKeyboardShortcuts(
  toggleUI: () => void,
  togglePause: () => void,
  randomizeSettings: () => void,
  updateSettings: (updates: any) => void,
  settings: any,
  cyclePreset: (direction: 'next' | 'prev') => void,
  switchScene: (sceneId: string) => void,
  availableScenes: any[]
): () => void {
  const shortcuts = createKeyboardShortcuts(
    toggleUI,
    togglePause,
    randomizeSettings,
    updateSettings,
    settings,
    cyclePreset,
    switchScene,
    availableScenes
  );
  const shortcutMap = new Map<string, KeyboardShortcut>();

  // Build map of shortcuts (normalize keys to lowercase for lookup)
  shortcuts.forEach((shortcut) => {
    shortcutMap.set(shortcut.key.toLowerCase(), shortcut);
  });

  const handleKeyDown = (event: KeyboardEvent) => {
    // Don't handle shortcuts when typing in input fields
    const target = event.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable
    ) {
      return;
    }

    const shortcut = shortcutMap.get(event.key.toLowerCase());
    if (shortcut) {
      if (shortcut.preventDefault) {
        event.preventDefault();
      }
      shortcut.handler();
    }
  };

  window.addEventListener('keydown', handleKeyDown);

  // Return cleanup function
  return () => {
    window.removeEventListener('keydown', handleKeyDown);
  };
}

