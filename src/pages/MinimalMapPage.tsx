/**
 * Step 7: Minimal Leaflet baseline — MapContainer + TileLayer only, 100vh, no UI/CSS.
 * If tiles work here → issue is in layout/UI. If still broken → environment/browser.
 */
import { MapContainer, TileLayer } from 'react-leaflet';
import { CHENNAI_CENTER, DEFAULT_ZOOM } from '../data/cafes';

const STADIA_DARK_URL = 'https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}.png';

export default function MinimalMapPage() {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <MapContainer
        center={[CHENNAI_CENTER.lat, CHENNAI_CENTER.lng]}
        zoom={DEFAULT_ZOOM}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom
        doubleClickZoom
      >
        <TileLayer
          url={STADIA_DARK_URL}
          attribution=""
          minZoom={0}
          maxZoom={20}
          maxNativeZoom={20}
        />
      </MapContainer>
    </div>
  );
}
