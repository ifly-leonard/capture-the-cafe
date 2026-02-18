/**
 * Renders café markers on the map. Click sets selected id and triggers flyTo + sheet open in parent.
 */

import { useMemo } from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import type { Cafe } from '../../data/cafes';

interface CafeMarkersProps {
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

export function CafeMarkers({ cafes, selectedId, onSelect }: CafeMarkersProps) {
  const defaultIcon = useMemo(() => createMarkerIcon(false), []);
  const selectedIcon = useMemo(() => createMarkerIcon(true), []);

  return (
    <>
      {cafes.map((cafe) => (
        <Marker
          key={cafe.id}
          position={[cafe.lat, cafe.lng]}
          icon={cafe.id === selectedId ? selectedIcon : defaultIcon}
          eventHandlers={{
            click: () => onSelect(cafe),
          }}
        >
          <Popup>
            <strong>{cafe.name}</strong>
            <br />
            {cafe.area} · {cafe.workabilityScore}/100
          </Popup>
        </Marker>
      ))}
    </>
  );
}
