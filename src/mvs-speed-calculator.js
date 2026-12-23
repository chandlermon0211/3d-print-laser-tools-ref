/**
 * Core 3D printing speed (MVS) and filament length/weight helpers.
 * Interactive calculators:
 * - https://homefabguide.com/tools/max-volumetric-speed-calculator/
 * - https://homefabguide.com/tools/filament-length-weight-converter/
 */

export const POLYMER_DENSITY_G_CM3 = {
  PLA: 1.24,
  PETG: 1.27,
  ABS: 1.04,
  ASA: 1.07,
  TPU_95A: 1.21,
  PA6_CF: 1.16,
  PC: 1.20,
};

/**
 * Maximum linear print speed (mm/s) allowed by a hotend's Max Volumetric Speed (mm^3/s).
 * Formula: speed = MVS / (layerHeight * lineWidth)
 */
export function maxLinearSpeedMmS({ mvs, layerHeight, lineWidth, safetyFactor = 1 }) {
  if (mvs <= 0 || layerHeight <= 0 || lineWidth <= 0) {
    throw new Error('mvs, layerHeight, and lineWidth must be positive numbers.');
  }
  return (mvs * safetyFactor) / (layerHeight * lineWidth);
}

/**
 * Actual volumetric flow (mm^3/s) for a given slicer speed, layer height, and line width.
 */
export function volumetricFlowMm3S({ speedMmS, layerHeight, lineWidth }) {
  return speedMmS * layerHeight * lineWidth;
}

/**
 * Convert filament weight (grams) to length (meters) for a given diameter (mm) and polymer density (g/cm^3).
 */
export function gramsToMeters({ grams, diameterMm = 1.75, densityGCm3 = POLYMER_DENSITY_G_CM3.PLA }) {
  const radiusCm = diameterMm / 20;
  const areaCm2 = Math.PI * radiusCm * radiusCm;
  const lengthCm = grams / (areaCm2 * densityGCm3);
  return lengthCm / 100;
}

/**
 * Convert filament length (meters) to weight (grams).
 */
export function metersToGrams({ meters, diameterMm = 1.75, densityGCm3 = POLYMER_DENSITY_G_CM3.PLA }) {
  const radiusCm = diameterMm / 20;
  const areaCm2 = Math.PI * radiusCm * radiusCm;
  return meters * 100 * areaCm2 * densityGCm3;
}
