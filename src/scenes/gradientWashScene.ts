import p5 from 'p5';
import { SceneSettings } from '../state/sceneConfig';

let time = 0;
let noiseSeed = 0;

/**
 * Gradient wash scene - flowing, dreamy gradient washes with soft motion
 */
export function gradientWashScene(p: p5, settings: SceneSettings) {
  // Update time for animation
  time += settings.motion.driftSpeed * 0.015;

  // Set noise seed if it changed
  if (settings.grain.seed !== noiseSeed) {
    noiseSeed = settings.grain.seed;
    p.noiseSeed(noiseSeed);
  }

  // Clear with fade for motion trails
  // Use full clear for better performance
  p.background(0, 0, 0, 255);

  // Draw constantly evolving Perlin noise background shape
  drawEvolvingNoiseBackground(p, settings);

  // Draw dynamic background elements with Perlin noise
  drawDynamicBackground(p, settings);

  // Draw flowing gradient washes
  drawGradientWashes(p, settings);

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
  const noiseScale = 0.004;
  const numPoints = 40; // More points for smoother shape
  const centerX = width / 2;
  const centerY = height / 2;
  const baseRadius = Math.min(width, height) * 0.65;
  
  // Get base color from gradient
  const baseColor = p.color(gradient.colors[1] || gradient.colors[0]);
  let shapeColor = applyColorAdjustments(p, baseColor, colorAdjust);
  
  // Add transparency
  const alpha = 70 * gradient.blend;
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
      centerX * noiseScale + p.cos(angle) * 0.25,
      centerY * noiseScale + p.sin(angle) * 0.25,
      time * 0.12
    );
    const noise2 = p.noise(
      centerX * noiseScale * 1.8 + p.cos(angle) * 0.35,
      centerY * noiseScale * 1.8 + p.sin(angle) * 0.35,
      time * 0.18 + 150
    );
    const noise3 = p.noise(
      centerX * noiseScale * 0.4 + p.cos(angle) * 0.15,
      centerY * noiseScale * 0.4 + p.sin(angle) * 0.15,
      time * 0.09 + 250
    );
    
    // Combine noise layers
    const combinedNoise = (noise1 * 0.5 + noise2 * 0.3 + noise3 * 0.2);
    const radius = baseRadius * (0.65 + combinedNoise * 0.7) * (1 + motion.pulseIntensity * 0.4);
    
    // Add jitter movement
    const jitterX = p.sin(angle + time * 0.6) * motion.jitterAmount * radius * 0.25;
    const jitterY = p.cos(angle + time * 0.8) * motion.jitterAmount * radius * 0.25;
    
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
  const numElements = 3;
  const noiseScale = 0.0015;
  
  for (let i = 0; i < numElements; i++) {
    const phase = (time * 0.2 + i * 1.5) % (Math.PI * 2);
    
    // Simplified noise-based positioning
    const noiseX = p.noise(i * 30 + time * 0.06) * width;
    const noiseY = p.noise(i * 30 + 100 + time * 0.09) * height;
    
    const x = noiseX + p.sin(phase) * motion.jitterAmount * width * 0.2;
    const y = noiseY + p.cos(phase * 0.8) * motion.jitterAmount * height * 0.2;
    
    // Simplified size calculation
    const sizeNoise = p.noise(x * noiseScale, y * noiseScale, time * 0.12);
    const baseSize = (width + height) / 5;
    const size = baseSize * (0.7 + sizeNoise * 0.7) * (1 + motion.pulseIntensity * 0.4);
    
    // Simplified color selection
    const colorIndex = i % gradient.colors.length;
    const nextColorIndex = (colorIndex + 1) % gradient.colors.length;
    const lerpFactor = sizeNoise;
    
    const baseColor1 = p.color(gradient.colors[colorIndex]);
    const baseColor2 = p.color(gradient.colors[nextColorIndex]);
    let elementColor = p.lerpColor(baseColor1, baseColor2, lerpFactor);
    elementColor = applyColorAdjustments(p, elementColor, colorAdjust);
    
    // Add transparency
    const alpha = (0.2 + sizeNoise * 0.3) * gradient.blend * 100;
    p.colorMode(p.RGB, 255);
    const r = p.red(elementColor);
    const g = p.green(elementColor);
    const b = p.blue(elementColor);
    elementColor = p.color(r, g, b, alpha);
    
    p.fill(elementColor);
    p.noStroke();
    
    // Use simpler shapes - ellipses with slight distortion
    const distortion = sizeNoise * 0.25;
    p.ellipse(x, y, size * (1 + distortion), size * (1 - distortion * 0.4));
  }
  
  p.pop();
}

/**
 * Draw flowing gradient washes
 */
function drawGradientWashes(p: p5, settings: SceneSettings) {
  const { gradient, colorAdjust, motion } = settings;
  const width = p.width;
  const height = p.height;

  p.push();
  p.colorMode(p.RGB, 255);

  // Create multiple overlapping washes
  const numWashes = 3;
  
  for (let i = 0; i < numWashes; i++) {
    const phase = (time * (0.5 + i * 0.3)) % (Math.PI * 2);
    const offsetX = p.sin(phase) * motion.jitterAmount * width * 0.2;
    const offsetY = p.cos(phase * 1.3) * motion.jitterAmount * height * 0.2;
    
    const centerX = width / 2 + offsetX;
    const centerY = height / 2 + offsetY;
    
    // Use different gradient colors for each wash
    const colorIndex = i % gradient.colors.length;
    const nextColorIndex = (i + 1) % gradient.colors.length;
    
    const baseColor1 = p.color(gradient.colors[colorIndex]);
    const baseColor2 = p.color(gradient.colors[nextColorIndex]);
    
    // Apply color adjustments
    const color1 = applyColorAdjustments(p, baseColor1, colorAdjust);
    const color2 = applyColorAdjustments(p, baseColor2, colorAdjust);
    
    // Create radial gradient wash
    const maxRadius = p.sqrt(width * width + height * height) * (0.6 + motion.pulseIntensity * 0.3);
    const steps = 150;
    
    for (let j = steps; j >= 0; j--) {
      const t = j / steps;
      const radius = maxRadius * t;
      
      // Blend colors with some variation
      const blendFactor = t + p.sin(phase + j * 0.1) * 0.1;
      const normalizedBlend = p.constrain(blendFactor, 0, 1);
      
      let washColor = p.lerpColor(color1, color2, normalizedBlend);
      
      // Add alpha based on distance from center
      const alpha = (1 - t) * 180 * gradient.blend;
      p.colorMode(p.RGB, 255);
      const r = p.red(washColor);
      const g = p.green(washColor);
      const b = p.blue(washColor);
      washColor = p.color(r, g, b, alpha);
      
      p.fill(washColor);
      p.noStroke();
      p.ellipse(centerX, centerY, radius * 2, radius * 2);
    }
  }

  p.pop();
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
      const idx = (y * p.width + x) * 4;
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
 * Apply enhanced pixelation effect
 */
function applyPixelation(p: p5, settings: SceneSettings) {
  const pixelSize = settings.pixelation.size;
  
  if (pixelSize <= 1) return;
  
  p.loadPixels();
  
  // Enhanced pixelation with dithering effect
  for (let y = 0; y < p.height; y += pixelSize) {
    for (let x = 0; x < p.width; x += pixelSize) {
      // Sample color from center of pixel block
      const sampleX = Math.min(x + p.floor(pixelSize / 2), p.width - 1);
      const sampleY = Math.min(y + p.floor(pixelSize / 2), p.height - 1);
      const idx = (sampleY * p.width + sampleX) * 4;
      
      let r = p.pixels[idx];
      let g = p.pixels[idx + 1];
      let b = p.pixels[idx + 2];
      let a = p.pixels[idx + 3];
      
      // Optional: Add slight color quantization for retro effect
      if (pixelSize > 4) {
        const quantize = (val: number, levels: number) => {
          return Math.floor(val / (255 / levels)) * (255 / levels);
        };
        const levels = Math.max(4, Math.floor(16 / (pixelSize / 4)));
        r = quantize(r, levels);
        g = quantize(g, levels);
        b = quantize(b, levels);
      }
      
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
  
  // Post-processing effects can be added here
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

