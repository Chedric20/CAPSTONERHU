import { ReactNode } from 'react';
import { useDeviceType, platformStyles } from '../utils/deviceDetection';
import { Home, Activity, Calendar, User as UserIcon } from 'lucide-react';

interface PlatformAwareDashboardProps {
  children: ReactNode;
  activeTab?: 'home' | 'requests' | 'history' | 'profile';
  onTabChange?: (tab: 'home' | 'requests' | 'history' | 'profile') => void;
  showBottomNav?: boolean;
}

export function PlatformAwareDashboard({ 
  children, 
  activeTab = 'home',
  onTabChange,
  showBottomNav = false 
}: PlatformAwareDashboardProps) {
  const deviceType = useDeviceType();
  const styles = platformStyles[deviceType];

  // iOS Bottom Navigation Bar
  const IOSBottomNav = () => (
    <div className={styles.bottomBar}>
      <div className="max-w-md mx-auto px-6 py-3">
        <div className="flex items-center justify-around">
          <button
            onClick={() => onTabChange?.('home')}
            className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors ${
              activeTab === 'home' ? 'text-red-600' : 'text-gray-600'
            }`}
          >
            <Home className="w-6 h-6" fill={activeTab === 'home' ? 'currentColor' : 'none'} />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button
            onClick={() => onTabChange?.('requests')}
            className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors ${
              activeTab === 'requests' ? 'text-red-600' : 'text-gray-600'
            }`}
          >
            <Activity className="w-6 h-6" fill={activeTab === 'requests' ? 'currentColor' : 'none'} />
            <span className="text-xs font-medium">Requests</span>
          </button>
          <button
            onClick={() => onTabChange?.('history')}
            className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors ${
              activeTab === 'history' ? 'text-red-600' : 'text-gray-600'
            }`}
          >
            <Calendar className="w-6 h-6" fill={activeTab === 'history' ? 'currentColor' : 'none'} />
            <span className="text-xs font-medium">History</span>
          </button>
          <button
            onClick={() => onTabChange?.('profile')}
            className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors ${
              activeTab === 'profile' ? 'text-red-600' : 'text-gray-600'
            }`}
          >
            <UserIcon className="w-6 h-6" fill={activeTab === 'profile' ? 'currentColor' : 'none'} />
            <span className="text-xs font-medium">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );

  // Android Bottom Navigation Bar (Material Design)
  const AndroidBottomNav = () => (
    <div className={styles.bottomBar}>
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex items-center justify-around">
          <button
            onClick={() => onTabChange?.('home')}
            className={`flex flex-col items-center gap-1 py-2 px-3 transition-colors ${
              activeTab === 'home' ? 'text-red-600' : 'text-gray-700'
            }`}
          >
            <Home className="w-6 h-6" fill={activeTab === 'home' ? 'currentColor' : 'none'} />
            <span className="text-xs font-medium">{activeTab === 'home' && 'Home'}</span>
          </button>
          <button
            onClick={() => onTabChange?.('requests')}
            className={`flex flex-col items-center gap-1 py-2 px-3 transition-colors ${
              activeTab === 'requests' ? 'text-red-600' : 'text-gray-700'
            }`}
          >
            <Activity className="w-6 h-6" fill={activeTab === 'requests' ? 'currentColor' : 'none'} />
            <span className="text-xs font-medium">{activeTab === 'requests' && 'Requests'}</span>
          </button>
          <button
            onClick={() => onTabChange?.('history')}
            className={`flex flex-col items-center gap-1 py-2 px-3 transition-colors ${
              activeTab === 'history' ? 'text-red-600' : 'text-gray-700'
            }`}
          >
            <Calendar className="w-6 h-6" fill={activeTab === 'history' ? 'currentColor' : 'none'} />
            <span className="text-xs font-medium">{activeTab === 'history' && 'History'}</span>
          </button>
          <button
            onClick={() => onTabChange?.('profile')}
            className={`flex flex-col items-center gap-1 py-2 px-3 transition-colors ${
              activeTab === 'profile' ? 'text-red-600' : 'text-gray-700'
            }`}
          >
            <UserIcon className="w-6 h-6" fill={activeTab === 'profile' ? 'currentColor' : 'none'} />
            <span className="text-xs font-medium">{activeTab === 'profile' && 'Profile'}</span>
          </button>\n        </div>
      </div>
    </div>
  );

  return (
    <div className="relative">
      {/* Main Content */}
      <div className={showBottomNav && deviceType !== 'desktop' ? 'pb-20' : ''}>
        {children}
      </div>

      {/* Platform-specific Bottom Navigation */}
      {showBottomNav && deviceType === 'ios' && <IOSBottomNav />}
      {showBottomNav && deviceType === 'android' && <AndroidBottomNav />}
    </div>
  );
}

// Platform-specific card components
export function PlatformCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const deviceType = useDeviceType();
  const styles = platformStyles[deviceType];
  
  return (
    <div className={`${styles.card} ${className}`}>
      {children}
    </div>
  );
}

export function PlatformButton({ 
  children, 
  className = '',
  variant = 'primary',
  ...props 
}: { 
  children: ReactNode; 
  className?: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}) {
  const deviceType = useDeviceType();
  const styles = platformStyles[deviceType];
  
  const baseStyles = deviceType === 'ios' 
    ? `px-6 py-3 font-semibold transition-all active:scale-95`
    : deviceType === 'android'
    ? `px-6 py-3 font-medium transition-all active:scale-98 shadow-sm`
    : `px-6 py-3 font-semibold transition-colors`;
    
  const variantStyles = variant === 'primary'
    ? `bg-red-600 text-white hover:bg-red-700 ${styles.button}`
    : `bg-gray-100 text-gray-900 hover:bg-gray-200 ${styles.button}`;
  
  return (
    <button className={`${baseStyles} ${variantStyles} ${className}`} {...props}>
      {children}
    </button>
  );
}

// Platform-specific status card
export function PlatformStatusCard({ 
  icon, 
  label, 
  value, 
  subtitle,
  color = 'red'
}: { 
  icon: ReactNode; 
  label: string; 
  value: string | number;
  subtitle?: string;
  color?: string;
}) {
  const deviceType = useDeviceType();
  const styles = platformStyles[deviceType];
  
  return (
    <div className={styles.statusCard}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-600 text-sm">{label}</span>
        <div className={`text-${color}-600`}>{icon}</div>
      </div>
      <div className={`text-3xl font-bold text-gray-900 ${deviceType === 'ios' ? 'tracking-tight' : ''}`}>
        {value}
      </div>
      {subtitle && (
        <div className="text-xs text-gray-500 mt-1">{subtitle}</div>
      )}
    </div>
  );
}
