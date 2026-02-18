/**
 * Minimal gesture types for 1-hand pan: open palm detection + palm centroid.
 * Adapted from transcript-insight for map pan only.
 */

export interface HandLandmarks {
  x: number;
  y: number;
  z: number;
}

const PALM_SPREAD_MIN = 0.25;
/** Thumb–index distance below this = pinch (zoom gesture). */
export const PINCH_THRESHOLD = 0.12;

function landmarkDistance(a: HandLandmarks, b: HandLandmarks): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

/** Average distance of fingertips from wrist (landmarks 0). */
export function fingertipSpread(landmarks: HandLandmarks[]): number {
  const wrist = landmarks[0];
  const fingertips = [landmarks[4], landmarks[8], landmarks[12], landmarks[16], landmarks[20]];
  const totalDist = fingertips.reduce((sum, tip) => sum + landmarkDistance(wrist, tip), 0);
  return totalDist / fingertips.length;
}

export function isOpenPalm(landmarks: HandLandmarks[]): boolean {
  return fingertipSpread(landmarks) > PALM_SPREAD_MIN;
}

/** Palm centroid for pan delta (hand movement). */
export function getPalmCentroid(landmarks: HandLandmarks[]): { x: number; y: number } {
  const palmPoints = [landmarks[0], landmarks[5], landmarks[9], landmarks[13], landmarks[17]];
  const x = palmPoints.reduce((sum, p) => sum + p.x, 0) / palmPoints.length;
  const y = palmPoints.reduce((sum, p) => sum + p.y, 0) / palmPoints.length;
  return { x, y };
}

/** Thumb tip (4) to index tip (8) distance. Used for pinch-to-zoom. */
export function getPinchDistance(landmarks: HandLandmarks[]): number {
  return landmarkDistance(landmarks[4], landmarks[8]);
}

export function isPinch(landmarks: HandLandmarks[]): boolean {
  return getPinchDistance(landmarks) < PINCH_THRESHOLD;
}

/** Distance between index fingertips of two hands. For 2-hand zoom: hands apart = zoom in. */
export function getTwoHandIndexDistance(hand1: HandLandmarks[], hand2: HandLandmarks[]): number {
  return landmarkDistance(hand1[8], hand2[8]);
}

/** Twist: index finger pointing down (8.y > 5.y), thumb pointing up (4.y < 2.y). Toggle menu. */
export function isTwist(landmarks: HandLandmarks[]): boolean {
  const indexDown = landmarks[8].y > landmarks[5].y + 0.02;
  const thumbUp = landmarks[4].y < landmarks[2].y - 0.02;
  return indexDown && thumbUp;
}
