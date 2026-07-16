import { Monitor, Smartphone } from 'lucide-react';
import { useDeviceType } from '../utils/deviceDetection';

export function DeviceIndicator() {
  const deviceType = useDeviceType();
  
  const icons = {
    ios: <Smartphone className="w-4 h-4" />,
    android: <Smartphone className="w-4 h-4" />,
    desktop: <Monitor className="w-4 h-4" />,
  };
  
  const labels = {
    ios: 'iOS Style',
    android: 'Android Style',
    desktop: 'Desktop Style',
  };
  
  const colors = {
    ios: 'bg-gradient-to-r from-blue-500 to-purple-500',
    android: 'bg-gradient-to-r from-green-500 to-emerald-500',
    desktop: 'bg-gradient-to-r from-gray-600 to-gray-700',
  };
  
  return (
    <div className="fixed top-4 right-4 z-[9999] pointer-events-none">
      <div className={`flex items-center gap-2 px-3 py-2 rounded-full shadow-lg text-white text-xs font-semibold ${colors[deviceType]}`}>
        {icons[deviceType]}
        <span>{labels[deviceType]}</span>
      </div>
    </div>
  );
}
