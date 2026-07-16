import { Suspense, lazy } from 'react';
import { MapPin } from 'lucide-react';

// Lazy load the Map component
const Map = lazy(() => import('./Map').then(module => ({ default: module.Map })));

interface MarkerData {
  lat: number;
  lng: number;
  name: string;
  address?: string;
  type: 'hospital' | 'donor' | 'selected-donor';
  popupContent?: React.ReactNode;
}

interface MapWrapperProps {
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

// Loading fallback
function MapLoading() {
  return (
    <div className="w-full h-full rounded-lg bg-gray-100 flex items-center justify-center" style={{ minHeight: '400px' }}>
      <div className="text-center text-gray-500">
        <MapPin className="w-12 h-12 mx-auto mb-2 animate-pulse" />
        <p className="text-sm">Loading interactive map...</p>
      </div>
    </div>
  );
}

// Error fallback
function MapError({ markers = [] }: { markers?: MarkerData[] }) {
  return (
    <div className="w-full h-full rounded-lg bg-gray-100 border-2 border-gray-300 p-6" style={{ minHeight: '400px' }}>
      <div className="text-center mb-4">
        <MapPin className="w-12 h-12 mx-auto mb-2 text-gray-400" />
        <p className="text-sm text-gray-600 font-semibold mb-2">Map Preview</p>
        <p className="text-xs text-gray-500">Interactive map will load in production</p>
      </div>
      
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {markers.map((marker, index) => (
          <div key={index} className="bg-white rounded p-2 text-xs border border-gray-200">
            <div className="flex items-start gap-2">
              <div className={`w-3 h-3 rounded-full mt-0.5 flex-shrink-0 ${
                marker.type === 'hospital' ? 'bg-blue-600' :
                marker.type === 'selected-donor' ? 'bg-yellow-400 border-2 border-yellow-600' :
                'bg-red-600'
              }`} />
              <div>
                <div className="font-semibold text-gray-900">{marker.name}</div>
                {marker.address && <div className="text-gray-600">{marker.address}</div>}
                <div className="text-gray-500 mt-1">
                  {marker.lat.toFixed(4)}°N, {marker.lng.toFixed(4)}°E
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MapWrapper(props: MapWrapperProps) {
  return (
    <Suspense fallback={<MapLoading />}>
      <ErrorBoundary fallback={<MapError markers={props.markers} />}>
        <Map {...props} />
      </ErrorBoundary>
    </Suspense>
  );
}

// Simple error boundary
class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error('Map error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

// Also export React for the ErrorBoundary
import React from 'react';
