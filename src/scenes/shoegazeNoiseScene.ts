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
  // Use full clear for better performance - trails can be added later if needed
  p.background(0, 0, 0, 255);

  // Draw constantly evolving Perlin noise background shape
  drawEvolvingNoiseBackground(p, settings);

  // Draw dynamic background elements with Perlin noise
  drawDynamicBackground(p, settings);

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
 * Draw constantly evolving Perlin noise background shape
 */
function drawEvolvingNoiseBackground(p: p5, settings: SceneSettings) {
  const { gradient, colorAdjust, motion } = settings;
  const width = p.width;
  const height = p.height;
  
  p.push();
  p.colorMode(p.RGB, 255);
  
  // Create a large evolving shape using Perlin noise
  const noiseScale = 0.005;
  const numPoints = 32; // More points for smoother shape
  const centerX = width / 2;
  const centerY = height / 2;
  const baseRadius = Math.min(width, height) * 0.6;
  
  // Get base color from gradient
  const baseColor = p.color(gradient.colors[0]);
  let shapeColor = applyColorAdjustments(p, baseColor, colorAdjust);
  
  // Add transparency
  const alpha = 80 * gradient.blend;
  p.colorMode(p.RGB, 255);
  const r = p.red(shapeColor);
  const g = p.green(shapeColor);
  const b = p.blue(shapeColor);
  shapeColor = p.color(r, g, b, alpha);
  
  p.fill(shapeColor);
  p.noStroke();
  
  // Create evolving blob shape
  p.beginShape();
  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;
    
    // Use multiple noise layers for complex evolution
    const noise1 = p.noise(
      centerX * noiseScale + p.cos(angle) * 0.2,
      centerY * noiseScale + p.sin(angle) * 0.2,
      time * 0.1
    );
    const noise2 = p.noise(
      centerX * noiseScale * 2 + p.cos(angle) * 0.3,
      centerY * noiseScale * 2 + p.sin(angle) * 0.3,
      time * 0.15 + 100
    );
    const noise3 = p.noise(
      centerX * noiseScale * 0.5 + p.cos(angle) * 0.1,
      centerY * noiseScale * 0.5 + p.sin(angle) * 0.1,
      time * 0.08 + 200
    );
    
    // Combine noise layers
    const combinedNoise = (noise1 * 0.5 + noise2 * 0.3 + noise3 * 0.2);
    const radius = baseRadius * (0.7 + combinedNoise * 0.6) * (1 + motion.pulseIntensity * 0.3);
    
    // Add jitter movement
    const jitterX = p.sin(angle + time * 0.5) * motion.jitterAmount * radius * 0.2;
    const jitterY = p.cos(angle + time * 0.7) * motion.jitterAmount * radius * 0.2;
    
    const x = centerX + p.cos(angle) * radius + jitterX;
    const y = centerY + p.sin(angle) * radius + jitterY;
    
    p.vertex(x, y);
  }
  p.endShape(p.CLOSE);
  
  p.pop();
}

/**
 * Draw dynamic background elements using Perlin noise (optimized)
 */
function drawDynamicBackground(p: p5, settings: SceneSettings) {
  const { gradient, colorAdjust, motion } = settings;
  const width = p.width;
  const height = p.height;
  
  p.push();
  p.colorMode(p.RGB, 255);
  
  // Reduced number of elements for better performance
  const numElements = 4;
  const noiseScale = 0.002;
  
  for (let i = 0; i < numElements; i++) {
    const phase = (time * 0.3 + i * 1.2) % (Math.PI * 2);
    
    // Simplified noise-based positioning
    const noiseX = p.noise(i * 20 + time * 0.05) * width;
    const noiseY = p.noise(i * 20 + 50 + time * 0.08) * height;
    
    const x = noiseX + p.sin(phase) * motion.jitterAmount * width * 0.15;
    const y = noiseY + p.cos(phase * 1.1) * motion.jitterAmount * height * 0.15;
    
    // Simplified size calculation
    const sizeNoise = p.noise(x * noiseScale, y * noiseScale, time * 0.1);
    const baseSize = (width + height) / 6;
    const size = baseSize * (0.6 + sizeNoise * 0.6) * (1 + motion.pulseIntensity * 0.3);
    
    // Simplified color selection
    const colorIndex = i % gradient.colors.length;
    const nextColorIndex = (colorIndex + 1) % gradient.colors.length;
    const lerpFactor = sizeNoise;
    
    const baseColor1 = p.color(gradient.colors[colorIndex]);
    const baseColor2 = p.color(gradient.colors[nextColorIndex]);
    let elementColor = p.lerpColor(baseColor1, baseColor2, lerpFactor);
    elementColor = applyColorAdjustments(p, elementColor, colorAdjust);
    
    // Add transparency
    const alpha = (0.25 + sizeNoise * 0.3) * gradient.blend * 120;
    p.colorMode(p.RGB, 255);
    const r = p.red(elementColor);
    const g = p.green(elementColor);
    const b = p.blue(elementColor);
    elementColor = p.color(r, g, b, alpha);
    
    p.fill(elementColor);
    p.noStroke();
    
    // Use simpler shapes - ellipses with noise-based distortion
    const distortion = sizeNoise * 0.3;
    p.ellipse(x, y, size * (1 + distortion), size * (1 - distortion * 0.5));
  }
  
  p.pop();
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
 * Draw film grain overlay (optimized - samples fewer pixels)
 */
function drawGrain(p: p5, settings: SceneSettings) {
  if (settings.grain.intensity === 0) return;
  
  p.push();
  p.loadPixels();
  
  const intensity = settings.grain.intensity / 100;
  const sampleRate = Math.max(1, Math.floor(settings.grain.size)); // Sample every Nth pixel
  
  // Only process a subset of pixels for better performance
  for (let y = 0; y < p.height; y += sampleRate) {
    for (let x = 0; x < p.width; x += sampleRate) {
      const noise = p.random(-intensity * 30, intensity * 30);
      
      // Apply to a small block for better visual effect with fewer calculations
      for (let dy = 0; dy < sampleRate && y + dy < p.height; dy++) {
        for (let dx = 0; dx < sampleRate && x + dx < p.width; dx++) {
          const blockIdx = ((y + dy) * p.width + (x + dx)) * 4;
          p.pixels[blockIdx] = p.constrain(p.pixels[blockIdx] + noise, 0, 255);     // R
          p.pixels[blockIdx + 1] = p.constrain(p.pixels[blockIdx + 1] + noise, 0, 255); // G
          p.pixels[blockIdx + 2] = p.constrain(p.pixels[blockIdx + 2] + noise, 0, 255); // B
        }
      }
    }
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
function applyPostFx(_p: p5, settings: SceneSettings) {
  const { postFx } = settings;
  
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

