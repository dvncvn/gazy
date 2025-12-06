import p5 from 'p5';
import { SceneSettings } from '../state/sceneConfig';

let time = 0;
let noiseSeed = 0;

/**
 * Shoegaze noise scene - dreamy gradient washes with film grain
 */
export function shoegazeNoiseScene(p: p5, settings: SceneSettings) {
  // Update time for animation
  time += settings.motion.driftSpeed * 0.01;

  // Set noise seed if it changed
  if (settings.grain.seed !== noiseSeed) {
    noiseSeed = settings.grain.seed;
    p.noiseSeed(noiseSeed);
  }

  // Clear with slight fade for motion trails (optional)
  p.background(0, 0, 0, 10);

  // Draw gradient background
  drawGradient(p, settings);

  // Apply grain overlay
  if (settings.grain.enabled) {
    drawGrain(p, settings);
  }

  // Apply pixelation if enabled
  if (settings.pixelation.enabled) {
    applyPixelation(p, settings);
  }

  // Apply post-processing effects
  applyPostFx(p, settings);
}

/**
 * Draw gradient background based on mode
 */
function drawGradient(p: p5, settings: SceneSettings) {
  const { gradient } = settings;
  const width = p.width;
  const height = p.height;

  p.push();
  
  // Apply color adjustments
  p.colorMode(p.HSB, 360, 100, 100, 1);
  
  if (gradient.mode === 'linear') {
    drawLinearGradient(p, gradient, width, height, time, settings.colorAdjust);
  } else if (gradient.mode === 'radial') {
    drawRadialGradient(p, gradient, width, height, time, settings.colorAdjust, settings.motion);
  } else {
    // Multi-stop gradient (simplified as linear for now)
    drawLinearGradient(p, gradient, width, height, time, settings.colorAdjust);
  }
  
  p.pop();
}

/**
 * Draw linear gradient (optimized using p5's drawing methods)
 */
function drawLinearGradient(
  p: p5,
  gradient: SceneSettings['gradient'],
  width: number,
  height: number,
  time: number,
  colorAdjust: SceneSettings['colorAdjust']
) {
  const angle = (gradient.angle + time * 10) % 360;
  const angleRad = p.radians(angle);
  
  // Use p5's drawing methods for better performance
  p.push();
  p.translate(width / 2, height / 2);
  p.rotate(angleRad);
  
  // Draw gradient using rectangles (more performant than per-pixel)
  const steps = 200; // Number of gradient steps
  const gradientLength = p.sqrt(width * width + height * height);
  
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const colorIndex = t * (gradient.colors.length - 1);
    const color1Index = p.floor(colorIndex);
    const color2Index = p.min(color1Index + 1, gradient.colors.length - 1);
    const lerpFactor = colorIndex - color1Index;
    
    const color1 = p.color(gradient.colors[color1Index]);
    const color2 = p.color(gradient.colors[color2Index]);
    let finalColor = p.lerpColor(color1, color2, lerpFactor);
    finalColor = applyColorAdjustments(p, finalColor, colorAdjust);
    
    p.fill(finalColor);
    p.noStroke();
    
    const y1 = -gradientLength / 2 + (i / steps) * gradientLength;
    const y2 = -gradientLength / 2 + ((i + 1) / steps) * gradientLength;
    p.rect(-gradientLength / 2, y1, gradientLength, y2 - y1);
  }
  
  p.pop();
}

/**
 * Draw radial gradient (optimized)
 */
function drawRadialGradient(
  p: p5,
  gradient: SceneSettings['gradient'],
  width: number,
  height: number,
  time: number,
  colorAdjust: SceneSettings['colorAdjust'],
  motion: SceneSettings['motion']
) {
  const centerX = width / 2 + p.sin(time) * motion.jitterAmount * 20;
  const centerY = height / 2 + p.cos(time) * motion.jitterAmount * 20;
  const maxDist = p.dist(0, 0, width, height) / 2;
  
  // Use circular gradient with concentric circles for better performance
  const steps = 150;
  
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    const colorIndex = t * (gradient.colors.length - 1);
    const color1Index = p.floor(colorIndex);
    const color2Index = p.min(color1Index + 1, gradient.colors.length - 1);
    const lerpFactor = colorIndex - color1Index;
    
    const color1 = p.color(gradient.colors[color1Index]);
    const color2 = p.color(gradient.colors[color2Index]);
    let finalColor = p.lerpColor(color1, color2, lerpFactor);
    finalColor = applyColorAdjustments(p, finalColor, colorAdjust);
    
    p.fill(finalColor);
    p.noStroke();
    const radius = maxDist * 2 * t;
    p.ellipse(centerX, centerY, radius, radius);
  }
}

/**
 * Draw film grain overlay
 */
function drawGrain(p: p5, settings: SceneSettings) {
  p.push();
  p.loadPixels();
  
  const intensity = settings.grain.intensity / 100;
  
  for (let i = 0; i < p.pixels.length; i += 4) {
    const noise = p.random(-intensity * 50, intensity * 50);
    p.pixels[i] = p.constrain(p.pixels[i] + noise, 0, 255);     // R
    p.pixels[i + 1] = p.constrain(p.pixels[i + 1] + noise, 0, 255); // G
    p.pixels[i + 2] = p.constrain(p.pixels[i + 2] + noise, 0, 255); // B
  }
  
  p.updatePixels();
  p.pop();
}

/**
 * Apply pixelation effect using offscreen buffer
 */
function applyPixelation(p: p5, settings: SceneSettings) {
  const pixelSize = settings.pixelation.size;
  
  if (pixelSize <= 1) return;
  
  p.loadPixels();
  
  // Sample and scale down
  for (let y = 0; y < p.height; y += pixelSize) {
    for (let x = 0; x < p.width; x += pixelSize) {
      // Sample color from center of pixel block
      const sampleX = x + p.floor(pixelSize / 2);
      const sampleY = y + p.floor(pixelSize / 2);
      const idx = (sampleY * p.width + sampleX) * 4;
      
      const r = p.pixels[idx];
      const g = p.pixels[idx + 1];
      const b = p.pixels[idx + 2];
      const a = p.pixels[idx + 3];
      
      // Fill pixel block with sampled color
      p.fill(r, g, b, a);
      p.noStroke();
      p.rect(x, y, pixelSize, pixelSize);
    }
  }
}

/**
 * Apply post-processing effects
 */
function applyPostFx(p: p5, settings: SceneSettings) {
  const { postFx } = settings;
  
  // Vignette
  if (postFx.vignetteStrength > 0) {
    p.push();
    p.noFill();
    p.stroke(0, postFx.vignetteStrength * 255);
    p.strokeWeight(p.width * 0.3);
    p.ellipse(p.width / 2, p.height / 2, p.width * 1.5, p.height * 1.5);
    p.pop();
  }
  
  // RGB Split (simple offset approach)
  if (postFx.rgbSplit > 0) {
    // This is a simplified version - full RGB split would require multiple passes
    // For now, we'll apply a subtle chromatic aberration effect
    // Full implementation would require multiple render passes
    // TODO: Implement full RGB split effect
  }
}

/**
 * Apply color adjustments (hue shift, saturation, brightness)
 */
function applyColorAdjustments(
  p: p5,
  color: p5.Color,
  adjustments: SceneSettings['colorAdjust']
): p5.Color {
  p.colorMode(p.HSB, 360, 100, 100);
  
  const h = (p.hue(color) + adjustments.hueShift) % 360;
  const s = p.saturation(color) * adjustments.saturation;
  const b = p.brightness(color) * adjustments.brightness;
  
  const adjusted = p.color(h, s, b);
  p.colorMode(p.RGB, 255);
  
  return adjusted;
}

