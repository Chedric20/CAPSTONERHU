import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MarkerData {
  lat: number;
  lng: number;
  name: string;
  address?: string;
  type: 'hospital' | 'donor' | 'selected-donor';
  popupContent?: React.ReactNode;
}

interface MapProps {
  center: [number, number];
  zoom?: number;
  markers?: MarkerData[];
  routes?: Array<{
    points: [number, number][];
    color?: string;
    weight?: number;
  }>;
  className?: string;
}

// Component to auto-fit bounds
function AutoFitBounds({ markers }: { markers?: MarkerData[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (markers && markers.length > 1) {
      try {
        const bounds = L.latLngBounds(markers.map(m => [m.lat, m.lng] as [number, number]));
        map.fitBounds(bounds, { padding: [50, 50] });
      } catch (error) {
        console.error('Error fitting bounds:', error);
      }
    }
  }, [markers, map]);
  
  return null;
}

export function Map({ center, zoom = 13, markers = [], routes = [], className = '' }: MapProps) {
  // Create icons lazily using useMemo
  const icons = useMemo(() => {
    try {
      // Fix default marker icons
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      });

      const hospitalIcon = new L.Icon({
        iconUrl: 'data:image/svg+xml;base64,' + btoa(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32">
            <circle cx="12" cy="12" r="10" fill="#2563eb" stroke="white" stroke-width="2"/>
            <rect x="10" y="6" width="4" height="12" fill="white" rx="1"/>
            <rect x="6" y="10" width="12" height="4" fill="white" rx="1"/>
          </svg>
        `),
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
      });

      const donorIcon = new L.Icon({
        iconUrl: 'data:image/svg+xml;base64,' + btoa(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28">
            <circle cx="12" cy="12" r="10" fill="#dc2626" stroke="white" stroke-width="2"/>
            <path d="M12 6 C12 6 8 10 8 13 C8 15.2 9.8 17 12 17 C14.2 17 16 15.2 16 13 C16 10 12 6 12 6Z" fill="white"/>
          </svg>
        `),
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14]
      });

      const selectedDonorIcon = new L.Icon({
        iconUrl: 'data:image/svg+xml;base64,' + btoa(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36">
            <circle cx="12" cy="12" r="11" fill="#fbbf24" stroke="white" stroke-width="3"/>
            <circle cx="12" cy="12" r="10" fill="#dc2626" stroke="#fbbf24" stroke-width="2"/>
            <path d="M12 6 C12 6 8 10 8 13 C8 15.2 9.8 17 12 17 C14.2 17 16 15.2 16 13 C16 10 12 6 12 6Z" fill="white"/>
          </svg>
        `),
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -18]
      });

      return { hospitalIcon, donorIcon, selectedDonorIcon };
    } catch (error) {
      console.error('Error creating icons:', error);
      return { hospitalIcon: undefined, donorIcon: undefined, selectedDonorIcon: undefined };
    }
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'hospital':
        return icons.hospitalIcon;
      case 'selected-donor':
        return icons.selectedDonorIcon;
      case 'donor':
        return icons.donorIcon;
      default:
        return undefined;
    }
  };

  return (
    <div className={`relative ${className}`}>
      <MapContainer
        center={center}
        zoom={zoom}
        className="w-full h-full rounded-lg"
        style={{ minHeight: '400px' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {markers.length > 1 && <AutoFitBounds markers={markers} />}
        
        {markers.map((marker, index) => (
          <Marker
            key={`${marker.type}-${index}`}
            position={[marker.lat, marker.lng]}
            icon={getIcon(marker.type)}
          >
            <Popup>
              {marker.popupContent || (
                <div className="text-sm">
                  <div className="font-semibold">{marker.name}</div>
                  {marker.address && <div className="text-gray-600 mt-1">{marker.address}</div>}
                </div>
              )}
            </Popup>
          </Marker>
        ))}
        
        {routes.map((route, index) => (
          <Polyline
            key={`route-${index}`}
            positions={route.points}
            color={route.color || '#2563eb'}
            weight={route.weight || 4}
            opacity={0.7}
          />
        ))}
      </MapContainer>
    </div>
  );
}
