/**
 * MediaPipe HandLandmarker: 1-hand pan + pinch zoom; 2-hand spread/pinch = zoom; twist = menu toggle.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import type { HandLandmarks } from '../lib/gesture-types';
import {
  isOpenPalm,
  isPinch,
  isTwist,
  getPalmCentroid,
  getPinchDistance,
  getTwoHandIndexDistance,
} from '../lib/gesture-types';

const TARGET_FPS = 20;
const PAN_MULTIPLIER = 120;
const ZOOM_MULTIPLIER = 5;
const ZOOM_DEAD_ZONE = 0.005;
const TWO_HAND_ZOOM_MULTIPLIER = 3;
const TWO_HAND_ZOOM_DEAD_ZONE = 0.004;
const PINCH_TWIST_SEQUENCE_COOLDOWN_MS = 1200;
const PINCH_TWIST_SEQUENCE_TIMEOUT_MS = 1800;
const MENU_SEQUENCE: ('pinch' | 'twist')[] = ['pinch', 'twist', 'pinch', 'twist'];

export interface HandTrackingState {
  isActive: boolean;
  handsDetected: number;
  error: string | null;
  videoReady: boolean;
  /** Hand landmark arrays (one per hand). For debug overlay. */
  landmarks: HandLandmarks[][];
  /** Last pan delta applied (x, y). For debug overlay. */
  panDelta: { x: number; y: number };
  /** Last zoom delta (pinch). For debug overlay. */
  zoomDelta: number;
  /** Thumb–index distance. For debug overlay. */
  pinchDistance: number;
  /** Current FPS. */
  fps: number;
  /** Two-hand index distance (when 2 hands). For debug. */
  twoHandDistance: number;
  /** Gesture: 'two_hand_zoom' | 'twist' | 'pinch' | 'open_palm' | null. */
  gesture: 'two_hand_zoom' | 'twist' | 'pinch' | 'open_palm' | null;
}

interface UseHandTrackingOptions {
  enabled: boolean;
  onPanDelta?: (delta: { x: number; y: number }) => void;
  onZoomDelta?: (delta: number) => void;
  onMenuToggle?: () => void;
}

export function useHandTracking({
  enabled,
  onPanDelta,
  onZoomDelta,
  onMenuToggle,
}: UseHandTrackingOptions) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const handLandmarkerRef = useRef<HandLandmarker | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);
  const prevCentroidRef = useRef<{ x: number; y: number } | null>(null);
  const prevPinchDistRef = useRef<number | null>(null);
  const prevTwoHandDistRef = useRef<number | null>(null);
  const pinchTwistSequenceRef = useRef<('pinch' | 'twist')[]>([]);
  const lastGestureRef = useRef<'pinch' | 'twist' | null>(null);
  const lastTransitionTimeRef = useRef<number>(0);
  const menuSequenceCooldownUntilRef = useRef<number>(0);
  const onPanDeltaRef = useRef(onPanDelta);
  const onZoomDeltaRef = useRef(onZoomDelta);
  const onMenuToggleRef = useRef(onMenuToggle);
  onPanDeltaRef.current = onPanDelta;
  onZoomDeltaRef.current = onZoomDelta;
  onMenuToggleRef.current = onMenuToggle;

  const [state, setState] = useState<HandTrackingState>({
    isActive: false,
    handsDetected: 0,
    error: null,
    videoReady: false,
    landmarks: [],
    panDelta: { x: 0, y: 0 },
    zoomDelta: 0,
    pinchDistance: 0,
    twoHandDistance: 0,
    fps: 0,
    gesture: null,
  });
  const fpsTimesRef = useRef<number[]>([]);

  const runDetection = useCallback(() => {
    if (!handLandmarkerRef.current || !videoRef.current) return;
    const now = performance.now();
    const elapsed = now - lastFrameTimeRef.current;
    const frameInterval = 1000 / TARGET_FPS;
    if (elapsed < frameInterval) {
      animationFrameRef.current = requestAnimationFrame(runDetection);
      return;
    }
    lastFrameTimeRef.current = now;
    fpsTimesRef.current.push(now);
    fpsTimesRef.current = fpsTimesRef.current.filter((t) => now - t < 1000);
    const fps = fpsTimesRef.current.length;

    try {
      const result = handLandmarkerRef.current.detectForVideo(videoRef.current, now);
      const handsDetected = result.landmarks?.length ?? 0;
      const landmarks = (result.landmarks ?? []) as HandLandmarks[][];
      let panDelta = { x: 0, y: 0 };
      let zoomDelta = 0;
      let pinchDistance = 0;
      let twoHandDistance = 0;
      let gesture: 'two_hand_zoom' | 'twist' | 'pinch' | 'open_palm' | null = null;

      // Two hands: zoom only, no pan
      if (handsDetected >= 2 && landmarks[0] && landmarks[1]) {
        twoHandDistance = getTwoHandIndexDistance(landmarks[0], landmarks[1]);
        gesture = 'two_hand_zoom';
        lastGestureRef.current = null;
        pinchTwistSequenceRef.current = [];
        prevCentroidRef.current = null;
        prevPinchDistRef.current = null;
        if (prevTwoHandDistRef.current !== null) {
          const raw = twoHandDistance - prevTwoHandDistRef.current;
          if (Math.abs(raw) > TWO_HAND_ZOOM_DEAD_ZONE) {
            zoomDelta = raw * TWO_HAND_ZOOM_MULTIPLIER;
            onZoomDeltaRef.current?.(zoomDelta);
          }
        }
        prevTwoHandDistRef.current = twoHandDistance;
      } else if (handsDetected === 1 && landmarks[0]) {
        // One hand only: pan (open palm), pinch zoom, or twist menu
        prevTwoHandDistRef.current = null;
        const hand = landmarks[0];
        pinchDistance = getPinchDistance(hand);

        if (isTwist(hand)) {
          gesture = 'twist';
          prevCentroidRef.current = null;
          prevPinchDistRef.current = null;
          // Menu toggle: pinch → twist → pinch → twist (twice alternating)
          if (now >= menuSequenceCooldownUntilRef.current) {
            if (now - lastTransitionTimeRef.current > PINCH_TWIST_SEQUENCE_TIMEOUT_MS) {
              pinchTwistSequenceRef.current = [];
              lastGestureRef.current = null;
            }
            if (lastGestureRef.current !== 'twist') {
              pinchTwistSequenceRef.current = [...pinchTwistSequenceRef.current, 'twist'].slice(-MENU_SEQUENCE.length);
              lastGestureRef.current = 'twist';
              lastTransitionTimeRef.current = now;
            }
            if (pinchTwistSequenceRef.current.length === MENU_SEQUENCE.length &&
                pinchTwistSequenceRef.current.every((g, i) => g === MENU_SEQUENCE[i])) {
              menuSequenceCooldownUntilRef.current = now + PINCH_TWIST_SEQUENCE_COOLDOWN_MS;
              pinchTwistSequenceRef.current = [];
              lastGestureRef.current = null;
              onMenuToggleRef.current?.();
            }
          }
        } else if (isPinch(hand)) {
          gesture = 'pinch';
          prevCentroidRef.current = null;
          // Menu sequence: pinch → twist → pinch → twist
          if (now >= menuSequenceCooldownUntilRef.current) {
            if (now - lastTransitionTimeRef.current > PINCH_TWIST_SEQUENCE_TIMEOUT_MS) {
              pinchTwistSequenceRef.current = [];
              lastGestureRef.current = null;
            }
            if (lastGestureRef.current !== 'pinch') {
              pinchTwistSequenceRef.current = [...pinchTwistSequenceRef.current, 'pinch'].slice(-MENU_SEQUENCE.length);
              lastGestureRef.current = 'pinch';
              lastTransitionTimeRef.current = now;
            }
          }
          if (prevPinchDistRef.current !== null) {
            const raw = pinchDistance - prevPinchDistRef.current;
            if (Math.abs(raw) > ZOOM_DEAD_ZONE) {
              zoomDelta = raw * ZOOM_MULTIPLIER;
              onZoomDeltaRef.current?.(zoomDelta);
            }
          }
          prevPinchDistRef.current = pinchDistance;
        } else if (isOpenPalm(hand)) {
          gesture = 'open_palm';
          lastGestureRef.current = null;
          pinchTwistSequenceRef.current = [];
          prevPinchDistRef.current = null;
          const centroid = getPalmCentroid(hand);
          if (prevCentroidRef.current) {
            const dx = (prevCentroidRef.current.x - centroid.x) * PAN_MULTIPLIER;
            const dy = (prevCentroidRef.current.y - centroid.y) * PAN_MULTIPLIER;
            if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
              panDelta = { x: dx, y: -dy };
              onPanDeltaRef.current?.({ x: dx, y: -dy });
            }
          }
          prevCentroidRef.current = centroid;
        } else {
          lastGestureRef.current = null;
          pinchTwistSequenceRef.current = [];
          prevCentroidRef.current = null;
          prevPinchDistRef.current = null;
        }
      } else {
        lastGestureRef.current = null;
        pinchTwistSequenceRef.current = [];
        prevCentroidRef.current = null;
        prevPinchDistRef.current = null;
        prevTwoHandDistRef.current = null;
      }

      setState((prev) => ({
        ...prev,
        isActive: true,
        handsDetected,
        error: null,
        landmarks,
        panDelta,
        zoomDelta,
        pinchDistance,
        twoHandDistance,
        fps,
        gesture,
      }));
    } catch (err) {
      console.error('Hand detection error:', err);
    }
    animationFrameRef.current = requestAnimationFrame(runDetection);
  }, []);

  const cleanup = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    prevCentroidRef.current = null;
    prevPinchDistRef.current = null;
    prevTwoHandDistRef.current = null;
    setState((prev) => ({
      ...prev,
      isActive: false,
      handsDetected: 0,
      videoReady: false,
      landmarks: [],
      panDelta: { x: 0, y: 0 },
      zoomDelta: 0,
      pinchDistance: 0,
      twoHandDistance: 0,
      fps: 0,
      gesture: null,
    }));
  }, []);

  useEffect(() => {
    if (!enabled) {
      cleanup();
      return;
    }
    let mounted = true;
    const init = async () => {
      try {
        if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
          setState((prev) => ({
            ...prev,
            error: 'Camera requires HTTPS (or localhost). Try opening the app in a secure context.',
          }));
          return;
        }
        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
        );
        if (!mounted) return;
        const handLandmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numHands: 2,
        });
        if (!mounted) return;
        handLandmarkerRef.current = handLandmarker;
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: 640, height: 480 },
        });
        if (!mounted) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        const video = document.createElement('video');
        video.srcObject = stream;
        video.autoplay = true;
        video.playsInline = true;
        video.muted = true;
        await video.play();
        if (!mounted) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        videoRef.current = video;
        setState((prev) => ({ ...prev, videoReady: true }));
        runDetection();
      } catch (err) {
        console.error('Hand tracking init error:', err);
        if (mounted) {
          setState((prev) => ({
            ...prev,
            error:
              err instanceof Error && err.name === 'NotAllowedError'
                ? 'Camera permission denied.'
                : err instanceof Error
                  ? err.message
                  : 'Failed to start hand tracking',
          }));
        }
      }
    };
    init();
    return () => {
      mounted = false;
      cleanup();
      if (handLandmarkerRef.current) {
        handLandmarkerRef.current.close();
        handLandmarkerRef.current = null;
      }
    };
  }, [enabled, cleanup, runDetection]);

  return { state, videoRef };
}
