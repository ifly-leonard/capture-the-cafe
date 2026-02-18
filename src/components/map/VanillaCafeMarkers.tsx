/**
 * Renders café markers on a vanilla Leaflet map. Same behavior as CafeMarkers (click → onSelect, popup).
 */

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Cafe } from '../../data/cafes';

export interface VanillaCafeMarkersProps {
  map: L.Map | null;
  cafes: Cafe[];
  selectedId: string | null;
  onSelect: (cafe: Cafe) => void;
}

function createMarkerIcon(selected: boolean): L.DivIcon {
  return L.divIcon({
    className: 'cafe-marker-wrapper',
    html: `<div class="cafe-marker ${selected ? 'selected' : ''}"></div>`,
    iconSize: selected ? [32, 32] : [24, 24],
    iconAnchor: selected ? [16, 16] : [12, 12],
  });
}

export function VanillaCafeMarkers({ map, cafes, selectedId, onSelect }: VanillaCafeMarkersProps) {
  const groupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!map) return;
    const group = L.layerGroup().addTo(map);
    groupRef.current = group;

    const defaultIcon = createMarkerIcon(false);
    const selectedIcon = createMarkerIcon(true);

    cafes.forEach((cafe) => {
      const marker = L.marker([cafe.lat, cafe.lng], {
        icon: cafe.id === selectedId ? selectedIcon : defaultIcon,
      })
        .on('click', () => onSelect(cafe))
        .bindPopup(
          `<strong>${escapeHtml(cafe.name)}</strong><br/>${escapeHtml(cafe.area)} · ${cafe.workabilityScore}/100`
        );
      marker.addTo(group);
    });

    return () => {
      group.clearLayers();
      group.remove();
      groupRef.current = null;
    };
  }, [map, cafes, selectedId, onSelect]);

  return null;
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
