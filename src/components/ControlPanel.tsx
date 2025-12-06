import { useAppState } from '../state/AppState';
import ControlSection from './ControlSection';
import Slider from './Slider';
import Toggle from './Toggle';
import NumberInput from './NumberInput';
import ColorPicker from './ColorPicker';
import { parameterRanges } from '../state/sceneConfig';

export default function ControlPanel() {
  const { settings, updateSettings } = useAppState();

  return (
    <div className="absolute right-0 top-0 bottom-0 w-72 bg-neutral-900 border-l border-neutral-800 overflow-y-auto z-10">
      <div className="p-3">
        <h2 className="text-base font-semibold text-white mb-2">Controls</h2>

        {/* Noise & Grain */}
        <ControlSection title="Noise & Grain">
          <Toggle
            label="Grain Enabled"
            enabled={settings.grain.enabled}
            onChange={(enabled) =>
              updateSettings({ grain: { enabled } })
            }
          />
          <Slider
            label="Grain Intensity"
            value={settings.grain.intensity}
            min={parameterRanges.grain.intensity.min}
            max={parameterRanges.grain.intensity.max}
            step={parameterRanges.grain.intensity.step}
            onChange={(intensity) =>
              updateSettings({ grain: { intensity } })
            }
          />
          <Slider
            label="Grain Size"
            value={settings.grain.size}
            min={parameterRanges.grain.size.min}
            max={parameterRanges.grain.size.max}
            step={parameterRanges.grain.size.step}
            onChange={(size) => updateSettings({ grain: { size } })}
          />
          <div className="flex items-end gap-2">
            <NumberInput
              label="Noise Seed"
              value={settings.grain.seed}
              min={0}
              max={10000}
              onChange={(seed) => updateSettings({ grain: { seed } })}
            />
            <button
              onClick={() =>
                updateSettings({
                  grain: { seed: Math.floor(Math.random() * 10000) },
                })
              }
              className="px-3 py-1.5 text-xs bg-neutral-800 hover:bg-neutral-700 text-white rounded transition-colors"
            >
              Random
            </button>
          </div>
        </ControlSection>

        {/* Gradient & Color */}
        <ControlSection title="Gradient & Color">
          <div className="space-y-1">
            <label className="text-sm text-neutral-300">Gradient Mode</label>
            <div className="flex gap-2">
              {(['linear', 'radial', 'multi'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => updateSettings({ gradient: { mode } })}
                  className={`flex-1 px-3 py-1.5 text-xs rounded transition-colors ${
                    settings.gradient.mode === mode
                      ? 'bg-purple-600 text-white'
                      : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {settings.gradient.colors.map((color, index) => (
              <ColorPicker
                key={index}
                label={`C${index + 1}`}
                value={color}
                onChange={(newColor) => {
                  const newColors = [...settings.gradient.colors];
                  newColors[index] = newColor;
                  updateSettings({ gradient: { colors: newColors } });
                }}
              />
            ))}
          </div>
          <button
            onClick={() => {
              const newColors = settings.gradient.colors.map(() => 
                `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`
              );
              updateSettings({ gradient: { colors: newColors } });
            }}
            className="w-full px-2 py-1.5 text-xs bg-neutral-800 hover:bg-neutral-700 text-white rounded transition-colors"
          >
            Randomize Colors
          </button>
          <Slider
            label="Gradient Angle"
            value={settings.gradient.angle}
            min={0}
            max={360}
            step={1}
            onChange={(angle) => updateSettings({ gradient: { angle } })}
            unit="°"
          />
          <Slider
            label="Hue Shift"
            value={settings.colorAdjust.hueShift}
            min={parameterRanges.colorAdjust.hueShift.min}
            max={parameterRanges.colorAdjust.hueShift.max}
            step={parameterRanges.colorAdjust.hueShift.step}
            onChange={(hueShift) =>
              updateSettings({ colorAdjust: { hueShift } })
            }
            unit="°"
          />
          <Slider
            label="Saturation"
            value={settings.colorAdjust.saturation * 100}
            min={parameterRanges.colorAdjust.saturation.min * 100}
            max={parameterRanges.colorAdjust.saturation.max * 100}
            step={parameterRanges.colorAdjust.saturation.step * 100}
            onChange={(saturation) =>
              updateSettings({ colorAdjust: { saturation: saturation / 100 } })
            }
            unit="%"
          />
          <Slider
            label="Brightness"
            value={settings.colorAdjust.brightness * 100}
            min={parameterRanges.colorAdjust.brightness.min * 100}
            max={parameterRanges.colorAdjust.brightness.max * 100}
            step={parameterRanges.colorAdjust.brightness.step * 100}
            onChange={(brightness) =>
              updateSettings({ colorAdjust: { brightness: brightness / 100 } })
            }
            unit="%"
          />
        </ControlSection>

        {/* Pixelation */}
        <ControlSection title="Pixelation">
          <Toggle
            label="Pixelation Enabled"
            enabled={settings.pixelation.enabled}
            onChange={(enabled) =>
              updateSettings({ pixelation: { enabled } })
            }
          />
          <Slider
            label="Pixel Size"
            value={settings.pixelation.size}
            min={parameterRanges.pixelation.size.min}
            max={parameterRanges.pixelation.size.max}
            step={parameterRanges.pixelation.size.step}
            onChange={(size) => updateSettings({ pixelation: { size } })}
          />
        </ControlSection>

        {/* Motion */}
        <ControlSection title="Motion">
          <Slider
            label="Drift Speed"
            value={settings.motion.driftSpeed}
            min={parameterRanges.motion.driftSpeed.min}
            max={parameterRanges.motion.driftSpeed.max}
            step={parameterRanges.motion.driftSpeed.step}
            onChange={(driftSpeed) =>
              updateSettings({ motion: { driftSpeed } })
            }
          />
          <Slider
            label="Jitter Amount"
            value={settings.motion.jitterAmount}
            min={parameterRanges.motion.jitterAmount.min}
            max={parameterRanges.motion.jitterAmount.max}
            step={parameterRanges.motion.jitterAmount.step}
            onChange={(jitterAmount) =>
              updateSettings({ motion: { jitterAmount } })
            }
          />
          <Slider
            label="Pulse Intensity"
            value={settings.motion.pulseIntensity}
            min={parameterRanges.motion.pulseIntensity.min}
            max={parameterRanges.motion.pulseIntensity.max}
            step={parameterRanges.motion.pulseIntensity.step}
            onChange={(pulseIntensity) =>
              updateSettings({ motion: { pulseIntensity } })
            }
          />
        </ControlSection>

        {/* Post-FX */}
        <ControlSection title="Post-FX">
          <Slider
            label="Blur Amount"
            value={settings.postFx.blurAmount}
            min={parameterRanges.postFx.blurAmount.min}
            max={parameterRanges.postFx.blurAmount.max}
            step={parameterRanges.postFx.blurAmount.step}
            onChange={(blurAmount) =>
              updateSettings({ postFx: { blurAmount } })
            }
          />
          <Slider
            label="RGB Split"
            value={settings.postFx.rgbSplit}
            min={parameterRanges.postFx.rgbSplit.min}
            max={parameterRanges.postFx.rgbSplit.max}
            step={parameterRanges.postFx.rgbSplit.step}
            onChange={(rgbSplit) =>
              updateSettings({ postFx: { rgbSplit } })
            }
          />
        </ControlSection>
      </div>
    </div>
  );
}

