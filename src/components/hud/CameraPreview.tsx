/**
 * Camera preview with hand landmarks overlay and debug stats (FPS, hands, pan delta, gesture).
 */

import { useEffect, useRef, type FC } from 'react';
import type { HandTrackingState } from '../../hooks/useHandTracking';
import type { HandLandmarks } from '../../lib/gesture-types';

const CANVAS_WIDTH = 240;
const CANVAS_HEIGHT = 180;

interface CameraPreviewProps {
  videoRef: React.MutableRefObject<HTMLVideoElement | null>;
  state: HandTrackingState;
  visible: boolean;
  videoReady: boolean;
}

export const CameraPreview: FC<CameraPreviewProps> = ({ videoRef, state, visible, videoReady }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Append video to a hidden container so it stays in DOM for capture; we draw it on canvas
  useEffect(() => {
    if (!visible || !videoReady || !containerRef.current || !videoRef.current) return;
    const container = containerRef.current;
    const video = videoRef.current;
    if (container.contains(video)) return;
    video.style.setProperty('position', 'absolute');
    video.style.setProperty('left', '-9999px');
    video.style.setProperty('width', '1px');
    video.style.setProperty('height', '1px');
    video.style.setProperty('opacity', '0');
    container.appendChild(video);
    return () => {
      if (video.parentElement === container) container.removeChild(video);
    };
  }, [visible, videoReady, videoRef]);

  // Draw loop: mirrored video + landmarks
  useEffect(() => {
    if (!visible || !videoReady || !canvasRef.current || !videoRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const video = videoRef.current;
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    let animationId: number;

    const draw = () => {
      const s = stateRef.current;
      if (!video.paused && !video.ended) {
        ctx.save();
        ctx.scale(-1, 1);
        ctx.drawImage(video, -CANVAS_WIDTH, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        ctx.restore();

        if (s.landmarks.length > 0) {
          const landmarks = s.landmarks[0] as HandLandmarks[];
          landmarks.forEach((lm, i) => {
            const x = (1 - lm.x) * CANVAS_WIDTH;
            const y = lm.y * CANVAS_HEIGHT;
            ctx.beginPath();
            ctx.arc(x, y, i === 4 || i === 8 ? 5 : 3, 0, Math.PI * 2);
            ctx.fillStyle = i === 4 ? '#34d399' : i === 8 ? '#fb7185' : '#818cf8';
            ctx.fill();
          });
          const thumbTip = landmarks[4];
          const indexTip = landmarks[8];
          ctx.beginPath();
          ctx.moveTo((1 - thumbTip.x) * CANVAS_WIDTH, thumbTip.y * CANVAS_HEIGHT);
          ctx.lineTo((1 - indexTip.x) * CANVAS_WIDTH, indexTip.y * CANVAS_HEIGHT);
          ctx.strokeStyle = '#666';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
      animationId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animationId);
  }, [visible, videoReady, videoRef]);

  if (!visible) return null;

  return (
    <div className="camera-preview-wrap" aria-label="Camera preview and hand tracking debug">
      <div ref={containerRef} className="camera-preview-video-host" aria-hidden />
      <div className="camera-preview-box">
        <canvas
          ref={canvasRef}
          className="camera-preview-canvas"
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
        />
        <div className="camera-preview-overlay">
          <div>FPS: <span className="camera-preview-value">{state.fps}</span></div>
          <div>Hands: <span className="camera-preview-value">{state.handsDetected}</span></div>
          <div>Gesture: <span className="camera-preview-value">{state.gesture ?? '—'}</span></div>
        </div>
      </div>
      <div className="camera-preview-stats">
        <div className="camera-preview-stat">
          <span>panDelta.x</span>
          <span className={state.panDelta.x !== 0 ? 'camera-preview-highlight' : ''}>
            {state.panDelta.x.toFixed(1)}
          </span>
        </div>
        <div className="camera-preview-stat">
          <span>panDelta.y</span>
          <span className={state.panDelta.y !== 0 ? 'camera-preview-highlight' : ''}>
            {state.panDelta.y.toFixed(1)}
          </span>
        </div>
        <div className="camera-preview-stat">
          <span>pinchDistance</span>
          <span className={state.pinchDistance < 0.12 ? 'camera-preview-highlight' : ''}>
            {state.pinchDistance.toFixed(3)}
          </span>
        </div>
        <div className="camera-preview-stat">
          <span>zoomDelta</span>
          <span className={state.zoomDelta !== 0 ? 'camera-preview-highlight' : ''}>
            {state.zoomDelta.toFixed(2)}
          </span>
        </div>
        <div className="camera-preview-stat">
          <span>twoHandDist</span>
          <span className={state.twoHandDistance > 0 ? 'camera-preview-highlight' : ''}>
            {state.twoHandDistance.toFixed(3)}
          </span>
        </div>
      </div>
    </div>
  );
};
