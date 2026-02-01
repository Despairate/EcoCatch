import { useState, useEffect } from 'react';
import { Card } from '@/app/components/ui/card';
import { Switch } from '@/app/components/ui/switch';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Trash2, Power, Activity, CheckCircle2, AlertCircle, LogOut, User, Check, BarChart3 } from 'lucide-react';
import { Login } from '@/app/components/Login';
import { ChartsModal } from '@/app/components/ChartsModal';

interface Detection {
  id: number;
  timestamp: Date;
  collected: boolean;
  collectedBy?: string;
  collectedAt?: Date;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'admin' | 'user' | null>(null);
  const [username, setUsername] = useState('');
  const [deviceOn, setDeviceOn] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [lastDetection, setLastDetection] = useState<Date | null>(null);
  const [showCharts, setShowCharts] = useState(false);

  const detectionCount = detections.length;
  const collectedCount = detections.filter(d => d.collected).length;

  const handleLogin = (role: 'admin' | 'user', user: string) => {
    setIsAuthenticated(true);
    setUserRole(role);
    setUsername(user);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setUsername('');
    setDeviceOn(false);
    setIsDetecting(false);
    setDetections([]);
    setLastDetection(null);
  };

  // Simulate garbage detection when device is on
  useEffect(() => {
    if (!deviceOn) {
      setIsDetecting(false);
      return;
    }

    const detectionInterval = setInterval(() => {
      // Random chance of detection (30%)
      const shouldDetect = Math.random() < 0.3;
      
      if (shouldDetect) {
        setIsDetecting(true);
        const now = new Date();
        const newDetection: Detection = {
          id: Date.now(),
          timestamp: now,
          collected: true,
          collectedBy: 'System Auto-Collection',
          collectedAt: now
        };
        setDetections(prev => [newDetection, ...prev]);
        setLastDetection(now);
        
        // Reset detection status after 2 seconds
        setTimeout(() => setIsDetecting(false), 2000);
      }
    }, 3000);

    return () => clearInterval(detectionInterval);
  }, [deviceOn]);

  const formatTime = (date: Date | null) => {
    if (!date) return 'Never';
    return date.toLocaleTimeString();
  };

  const formatDateTime = (date: Date) => {
    return date.toLocaleString();
  };

  // Show login if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trash2 className="size-12 text-emerald-600" />
            <h1 className="text-4xl font-bold text-gray-900">
              EcoCatch
            </h1>
          </div>
          <p className="text-gray-600 text-lg mb-2">
            Smart cleanup for cleaner waters
          </p>
          <p className="text-gray-500 text-sm">
            Monitor and control your intelligent waste detection device
          </p>
          
          {/* User Info and Logout */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-md">
              <User className="size-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">
                {username} ({userRole})
              </span>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setShowCharts(true)}
              className="gap-2"
            >
              <BarChart3 className="size-4" />
              View Charts
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="size-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Main Control Panel */}
        <Card className="p-8 mb-6 bg-white/80 backdrop-blur-sm shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-full ${deviceOn ? 'bg-emerald-100' : 'bg-gray-100'}`}>
                <Power className={`size-8 ${deviceOn ? 'text-emerald-600' : 'text-gray-400'}`} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Device Control</h2>
                <p className="text-gray-600">
                  {deviceOn ? 'System is active and monitoring' : 'System is currently offline'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">
                {deviceOn ? 'ON' : 'OFF'}
              </span>
              <Switch
                checked={deviceOn}
                onCheckedChange={setDeviceOn}
                className="scale-125"
                disabled={userRole === 'user'}
              />
              {userRole === 'user' && (
                <span className="text-xs text-gray-500">(Admin only)</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Status Card */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200">
              <div className="flex items-center gap-3 mb-2">
                <Activity className="size-5 text-emerald-600" />
                <span className="text-sm font-medium text-gray-700">Status</span>
              </div>
              <div className="flex items-center gap-2">
                {deviceOn ? (
                  <>
                    {isDetecting ? (
                      <Badge className="bg-red-500 hover:bg-red-600">
                        <AlertCircle className="size-3 mr-1" />
                        Garbage Detected
                      </Badge>
                    ) : (
                      <Badge className="bg-emerald-500 hover:bg-emerald-600">
                        <CheckCircle2 className="size-3 mr-1" />
                        Monitoring
                      </Badge>
                    )}
                  </>
                ) : (
                  <Badge variant="secondary" className="bg-gray-200">
                    Offline
                  </Badge>
                )}
              </div>
            </div>

            {/* Detection Count */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <Trash2 className="size-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Total Detections</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{detectionCount}</p>
            </div>

            {/* Collected Count */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="size-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Collected</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{collectedCount}</p>
            </div>
          </div>
        </Card>

        {/* Detection History */}
        <Card className="p-8 mb-6 bg-white/80 backdrop-blur-sm shadow-xl">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Detection & Collection History</h3>
          
          {detections.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Trash2 className="size-12 mx-auto mb-4 text-gray-300" />
              <p>No detections yet. Turn on the device to start monitoring.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {detections.map((detection) => (
                <div
                  key={detection.id}
                  className="flex items-center justify-between p-4 rounded-lg border bg-green-50 border-green-200 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-full bg-green-100">
                      <CheckCircle2 className="size-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        Detection #{detection.id.toString().slice(-6)}
                      </p>
                      <p className="text-sm text-gray-600">
                        Detected: {formatDateTime(detection.timestamp)}
                      </p>
                      {detection.collectedAt && (
                        <p className="text-sm text-green-600">
                          Auto-collected by {detection.collectedBy} at {formatDateTime(detection.collectedAt)}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-600 hover:bg-green-700">
                      <Check className="size-3 mr-1" />
                      Collected
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Visual Detection Indicator */}
        <Card className="p-12 bg-white/80 backdrop-blur-sm shadow-xl">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            Detection Visualizer
          </h3>
          
          <div className="flex flex-col items-center justify-center gap-8">
            <div className={`relative transition-all duration-500 ${
              isDetecting ? 'scale-110' : 'scale-100'
            }`}>
              <div className={`absolute inset-0 rounded-full blur-2xl ${
                isDetecting ? 'bg-red-400 opacity-50 animate-pulse' : 'bg-emerald-400 opacity-20'
              }`} />
              
              <div className={`relative p-8 rounded-full ${
                deviceOn 
                  ? isDetecting 
                    ? 'bg-red-100 border-4 border-red-300' 
                    : 'bg-emerald-100 border-4 border-emerald-300'
                  : 'bg-gray-100 border-4 border-gray-300'
              } transition-all duration-300`}>
                <Trash2 className={`size-24 ${
                  deviceOn
                    ? isDetecting
                      ? 'text-red-600'
                      : 'text-emerald-600'
                    : 'text-gray-400'
                }`} />
              </div>
            </div>

            <div className="text-center">
              {!deviceOn && (
                <p className="text-gray-600 text-lg">
                  Turn on the device to start monitoring
                </p>
              )}
              {deviceOn && !isDetecting && (
                <p className="text-emerald-600 text-lg font-medium">
                  System is actively monitoring for garbage
                </p>
              )}
              {deviceOn && isDetecting && (
                <p className="text-red-600 text-lg font-bold animate-pulse">
                  ⚠️ Garbage Detected! ⚠️
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* Info Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>EcoCatch v1.0 • Real-time monitoring enabled</p>
          <p className="mt-1 text-xs">
            Logged in as <span className="font-medium">{userRole}</span>
          </p>
        </div>
      </div>

      {/* Charts Modal */}
      {showCharts && (
        <ChartsModal 
          detections={detections} 
          onClose={() => setShowCharts(false)} 
        />
      )}
    </div>
  );
}