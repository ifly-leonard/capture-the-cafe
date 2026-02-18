/**
 * GTA-style interactive map for Chennai.
 * Fullscreen vanilla Leaflet (Carto dark), HUD overlay, café markers, bottom sheet, keyboard controls.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Map as LMap } from 'leaflet';
import { sileo } from 'sileo';
import { BottomSheet } from '../components/hud/BottomSheet';
import { BottomBar } from '../components/hud/BottomBar';
import { AboutPopup } from '../components/hud/AboutPopup';
import { CafeMenu } from '../components/hud/CafeMenu';
import { Leaderboard } from '../components/hud/Leaderboard';
import { CameraPreview } from '../components/hud/CameraPreview';
import { VanillaCafeMarkers } from '../components/map/VanillaCafeMarkers';
import { useHandTracking } from '../hooks/useHandTracking';
import { CAFES, CHENNAI_CENTER, DEFAULT_ZOOM, type Cafe } from '../data/cafes';

const PAN_STEP = 80;
const ZOOM_DURATION_MS = 200;
const FLY_DURATION_MS = 600;

/** CartoDB Dark Matter (no API key required). */
const CARTO_DARK_URL = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const TILE_LAYER_CONFIG = {
  url: CARTO_DARK_URL,
  minZoom: 0,
  maxZoom: 20,
  maxNativeZoom: 20,
  subdomains: 'abcd',
  tileSize: 256,
  detectRetina: true,
} as const;

const MENU_PAN_THRESHOLD = 40;

export default function MapPage() {
  const [selectedCafe, setSelectedCafe] = useState<Cafe | null>(null);
  const [sheetClosing, setSheetClosing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuFocusedIndex, setMenuFocusedIndex] = useState(0);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [leaderboardFocusedIndex, setLeaderboardFocusedIndex] = useState(0);
  const [spatialEnabled, setSpatialEnabled] = useState(false);
  const [creditIndex, setCreditIndex] = useState(0);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LMap | null>(null);
  const [mapInstance, setMapInstance] = useState<LMap | null>(null);
  const recenterRef = useRef<() => void>(() => {});
  const menuOpenRef = useRef(menuOpen);
  const panAccumRef = useRef(0);
  const spatialResolveRef = useRef<((v: string) => void) | null>(null);
  const spatialRejectRef = useRef<((err: unknown) => void) | null>(null);
  const spatialStartRef = useRef<number>(0);
  menuOpenRef.current = menuOpen;

  // Vanilla Leaflet map: create once when container is mounted, cleanup on unmount
  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el) return;
    const map = L.map(el, {
      scrollWheelZoom: true,
      doubleClickZoom: true,
      zoomControl: false,
      attributionControl: false,
      minZoom: TILE_LAYER_CONFIG.minZoom,
      maxZoom: TILE_LAYER_CONFIG.maxZoom,
    }).setView([CHENNAI_CENTER.lat, CHENNAI_CENTER.lng], DEFAULT_ZOOM);

    L.tileLayer(TILE_LAYER_CONFIG.url, {
      attribution: '',
      minZoom: TILE_LAYER_CONFIG.minZoom,
      maxZoom: TILE_LAYER_CONFIG.maxZoom,
      maxNativeZoom: TILE_LAYER_CONFIG.maxNativeZoom,
      subdomains: TILE_LAYER_CONFIG.subdomains,
    }).addTo(map);

    mapRef.current = map;
    setMapInstance(map);
    return () => {
      map.remove();
      mapRef.current = null;
      setMapInstance(null);
    };
  }, []);

  // Fly to selected cafe when selection changes
  useEffect(() => {
    if (!mapRef.current || !selectedCafe) return;
    mapRef.current.flyTo([selectedCafe.lat, selectedCafe.lng], mapRef.current.getZoom(), {
      duration: FLY_DURATION_MS / 1000,
    });
  }, [selectedCafe]);

  const handlePanDelta = useCallback((delta: { x: number; y: number }) => {
    if (menuOpenRef.current) {
      panAccumRef.current += delta.y;
      if (panAccumRef.current > MENU_PAN_THRESHOLD) {
        setMenuFocusedIndex((i) => Math.min(i + 1, CAFES.length - 1));
        panAccumRef.current = 0;
      } else if (panAccumRef.current < -MENU_PAN_THRESHOLD) {
        setMenuFocusedIndex((i) => Math.max(i - 1, 0));
        panAccumRef.current = 0;
      }
    } else {
      mapRef.current?.panBy([delta.x, -delta.y], { animate: false });
    }
  }, []);

  const handleZoomDelta = useCallback((delta: number) => {
    const map = mapRef.current;
    if (!map) return;
    const center = map.getCenter();
    const nextZoom = Math.max(0, Math.min(20, map.getZoom() + delta));
    map.setView(center, nextZoom, { animate: false });
  }, []);

  const { state: handTrackingState, videoRef: handVideoRef } = useHandTracking({
    enabled: spatialEnabled,
    onPanDelta: handlePanDelta,
    onZoomDelta: handleZoomDelta,
    onMenuToggle: () => setMenuOpen((open) => !open),
  });

  const SPATIAL_READY_DELAY_MS = 2500;

  // Resolve spatial promise when camera is ready and min delay has passed; reject on error
  useEffect(() => {
    if (!spatialEnabled) {
      spatialResolveRef.current = null;
      spatialRejectRef.current = null;
      return;
    }
    if (handTrackingState.error && spatialRejectRef.current) {
      spatialRejectRef.current(new Error(handTrackingState.error));
      spatialResolveRef.current = null;
      spatialRejectRef.current = null;
      return;
    }
    if (
      handTrackingState.videoReady &&
      spatialResolveRef.current &&
      Date.now() - spatialStartRef.current >= SPATIAL_READY_DELAY_MS
    ) {
      spatialResolveRef.current('ready');
      spatialResolveRef.current = null;
      spatialRejectRef.current = null;
    }
  }, [spatialEnabled, handTrackingState.videoReady, handTrackingState.error]);

  const handleToggleSpatial = useCallback(() => {
    setSpatialEnabled((on) => {
      if (on) return false;
      spatialStartRef.current = Date.now();
      sileo.promise(
        new Promise<string>((resolve, reject) => {
          spatialResolveRef.current = resolve;
          spatialRejectRef.current = reject;
        }),
        {
          position: 'top-center',
          loading: { title: 'Starting camera…' },
          success: { title: 'Spatial tracking activated' },
          error: { title: 'Camera failed' },
        }
      );
      return true;
    });
  }, []);

  const handleSelectCafe = useCallback((cafe: Cafe) => {
    setSheetClosing(false);
    setSelectedCafe(cafe);
    setMenuOpen(false);
    // flyTo is triggered by MapController when selectedCafe changes; sheet opens
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (menuOpen) {
      setMenuFocusedIndex(0);
      panAccumRef.current = 0;
    }
  }, [menuOpen]);

  useEffect(() => {
    if (leaderboardOpen) {
      setLeaderboardFocusedIndex(0);
    }
  }, [leaderboardOpen]);

  const closeSheet = useCallback(() => {
    setSheetClosing(true);
    setTimeout(() => {
      setSelectedCafe(null);
      setSheetClosing(false);
    }, 300);
  }, []);

  const recenter = useCallback(() => {
    if (!mapRef.current) return;
    mapRef.current.flyTo([CHENNAI_CENTER.lat, CHENNAI_CENTER.lng], DEFAULT_ZOOM, {
      duration: FLY_DURATION_MS / 1000,
    });
  }, []);

  useEffect(() => {
    recenterRef.current = recenter;
  }, [recenter]);

  // Keyboard: M menu, A about, Esc close menu/about/sheet, Arrows pan, S spatial, Q/E zoom, R recenter
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (aboutOpen) {
          setAboutOpen(false);
          e.preventDefault();
        } else if (leaderboardOpen) {
          setLeaderboardOpen(false);
          e.preventDefault();
        } else if (menuOpen) {
          setMenuOpen(false);
          e.preventDefault();
        } else if (selectedCafe) {
          closeSheet();
          e.preventDefault();
        }
        return;
      }
      if (e.key.toLowerCase() === 'm') {
        setMenuOpen((open) => !open);
        e.preventDefault();
        return;
      }
      if (e.key.toLowerCase() === 'l') {
        setLeaderboardOpen((open) => !open);
        e.preventDefault();
        return;
      }
      if (e.key.toLowerCase() === 'a') {
        setAboutOpen((open) => !open);
        e.preventDefault();
        return;
      }
      if (leaderboardOpen) {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          setLeaderboardFocusedIndex((i) =>
            e.key === 'ArrowDown' ? Math.min(i + 1, CAFES.length - 1) : Math.max(i - 1, 0)
          );
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          const cafe = CAFES[leaderboardFocusedIndex];
          if (cafe) {
            handleSelectCafe(cafe);
            setLeaderboardOpen(false);
          }
          return;
        }
      }
      if (e.key.toLowerCase() === 's') {
        handleToggleSpatial();
        e.preventDefault();
        return;
      }
      const map = mapRef.current;
      if (!map) return;
      const key = e.key.toLowerCase();
      if (key === 'r') {
        e.preventDefault();
        recenterRef.current();
        return;
      }
      if (key === 'q' || key === 'e') {
        e.preventDefault();
        const delta = key === 'e' ? 1 : -1;
        const nextZoom = Math.max(0, Math.min(20, map.getZoom() + delta));
        map.setView(map.getCenter(), nextZoom, { animate: true, duration: ZOOM_DURATION_MS / 1000 });
        return;
      }
      if (menuOpen && (key === 'ArrowUp' || key === 'ArrowDown')) {
        e.preventDefault();
        setMenuFocusedIndex((i) =>
          key === 'ArrowDown' ? Math.min(i + 1, CAFES.length - 1) : Math.max(i - 1, 0)
        );
        return;
      }
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) {
        e.preventDefault();
        const dx = key === 'ArrowLeft' ? PAN_STEP : key === 'ArrowRight' ? -PAN_STEP : 0;
        const dy = key === 'ArrowUp' ? PAN_STEP : key === 'ArrowDown' ? -PAN_STEP : 0;
        map.panBy([dx, dy], { animate: true, duration: 0.25 });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aboutOpen, menuOpen, leaderboardOpen, leaderboardFocusedIndex, selectedCafe, closeSheet, handleToggleSpatial]);

  // Rotate credit every 5 seconds (one at a time)
  useEffect(() => {
    const id = setInterval(() => setCreditIndex((i) => (i + 1) % 2), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="map-page">
      <div className="map-wrapper">
        <div className="map-crosshair" aria-hidden><span className="map-crosshair-dot" /></div>
        <div
          ref={mapContainerRef}
          className="map-container leaflet-container"
          style={{ height: '100%', width: '100%' }}
        />
        <div className="map-vignette" aria-hidden />
        <VanillaCafeMarkers
          map={mapInstance}
          cafes={CAFES}
          selectedId={selectedCafe?.id ?? null}
          onSelect={handleSelectCafe}
        />
      </div>
      <CameraPreview
        videoRef={handVideoRef}
        state={handTrackingState}
        visible={spatialEnabled}
        videoReady={handTrackingState.videoReady}
      />
      <BottomBar areaName={selectedCafe?.area ?? 'Chennai'} />
      <BottomSheet cafe={selectedCafe} isClosing={sheetClosing} onClose={closeSheet} />
      {aboutOpen && (
        <AboutPopup
          credits={[
            { left: 'Made', right: 'Leo' },
            { left: 'Maintained', right: 'Arun' },
          ]}
          creditIndex={creditIndex}
          onClose={() => setAboutOpen(false)}
        />
      )}
      {menuOpen && (
        <CafeMenu
          cafes={CAFES}
          selectedId={selectedCafe?.id ?? null}
          focusedIndex={Math.min(menuFocusedIndex, CAFES.length - 1)}
          onSelect={handleSelectCafe}
          onClose={closeMenu}
        />
      )}
      {leaderboardOpen && (
        <Leaderboard
          cafes={CAFES}
          focusedIndex={Math.min(leaderboardFocusedIndex, CAFES.length - 1)}
          selectedId={selectedCafe?.id ?? null}
          onSelect={handleSelectCafe}
          onClose={() => setLeaderboardOpen(false)}
        />
      )}
    </div>
  );
}
