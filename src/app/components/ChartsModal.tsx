import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { X } from 'lucide-react';

interface Detection {
  id: number;
  timestamp: Date;
  collected: boolean;
  collectedBy?: string;
  collectedAt?: Date;
}

interface ChartsModalProps {
  detections: Detection[];
  onClose: () => void;
}

export function ChartsModal({ detections, onClose }: ChartsModalProps) {
  const totalDetections = detections.length;
  const collectedCount = detections.filter(d => d.collected).length;

  // Prepare data for pie chart
  const pieData = [
    { name: 'Collected', value: collectedCount, color: '#10b981' },
    { name: 'Total', value: totalDetections, color: '#3b82f6' },
  ];

  // Prepare data for line chart (detections over time - grouped by hour)
  const hourlyData = detections.reduce((acc, detection) => {
    const hour = new Date(detection.timestamp).getHours();
    const timeLabel = `${hour.toString().padStart(2, '0')}:00`;
    
    const existing = acc.find(item => item.time === timeLabel);
    if (existing) {
      existing.detections += 1;
      if (detection.collected) existing.collected += 1;
    } else {
      acc.push({
        time: timeLabel,
        detections: 1,
        collected: detection.collected ? 1 : 0
      });
    }
    return acc;
  }, [] as Array<{ time: string; detections: number; collected: number }>);

  // Sort by time
  hourlyData.sort((a, b) => a.time.localeCompare(b.time));

  // Prepare data for bar chart
  const barData = [
    { name: 'Total Detections', count: totalDetections, fill: '#3b82f6' },
    { name: 'Collected', count: collectedCount, fill: '#10b981' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-white p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Detection Analytics</h2>
            <p className="text-gray-600">Visual representation of detection and collection data</p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={onClose}
            className="rounded-full"
          >
            <X className="size-5" />
          </Button>
        </div>

        {detections.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No data available yet. Start the device to begin collecting data.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Summary Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
                <p className="text-sm font-medium text-gray-700 mb-2">Total Detections</p>
                <p className="text-4xl font-bold text-blue-600">{totalDetections}</p>
              </div>
              <div className="p-6 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
                <p className="text-sm font-medium text-gray-700 mb-2">Total Collected</p>
                <p className="text-4xl font-bold text-green-600">{collectedCount}</p>
              </div>
            </div>

            {/* Bar Chart */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Overview</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Line Chart - Time Series */}
            {hourlyData.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Activity Over Time</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="detections" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="Detections"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="collected" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      name="Collected"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Pie Chart */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
