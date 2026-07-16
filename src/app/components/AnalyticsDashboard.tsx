import { Link } from 'react-router';
import { ArrowLeft, TrendingUp, Calendar, Users, Activity } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockDemandForecast } from '../utils/mockData';

export function AnalyticsDashboard() {
  // Mock data for visualizations
  const bloodTypeDistribution = [
    { name: 'O+', value: 38, donors: 304 },
    { name: 'A+', value: 28, donors: 224 },
    { name: 'B+', value: 15, donors: 120 },
    { name: 'O-', value: 7, donors: 56 },
    { name: 'A-', value: 6, donors: 48 },
    { name: 'AB+', value: 4, donors: 32 },
    { name: 'B-', value: 2, donors: 16 },
    { name: 'AB-', value: 1, donors: 8 },
  ];

  const monthlyTrends = [
    { month: 'Sep', requests: 245, fulfilled: 230, avgTime: 15 },
    { month: 'Oct', requests: 268, fulfilled: 254, avgTime: 14 },
    { month: 'Nov', requests: 290, fulfilled: 275, avgTime: 13 },
    { month: 'Dec', requests: 312, fulfilled: 295, avgTime: 13 },
    { month: 'Jan', requests: 285, fulfilled: 270, avgTime: 12 },
    { month: 'Feb', requests: 298, fulfilled: 282, avgTime: 12 },
    { month: 'Mar', requests: 315, fulfilled: 297, avgTime: 11 },
  ];

  const responseTimeByCluster = [
    { cluster: 'Reliable', avgTime: 10, count: 485 },
    { cluster: 'Moderate', avgTime: 22, count: 198 },
    { cluster: 'New', avgTime: 18, count: 87 },
  ];

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#64748b'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Link
                to="/admin/dashboard"
                className="inline-flex items-center gap-2 text-indigo-100 hover:text-white mb-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Admin Dashboard
              </Link>
              <h1 className="text-3xl font-bold">Advanced Analytics Dashboard</h1>
              <p className="text-indigo-100 mt-1">ML Predictions & Time-Series Forecasting</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Demand Forecasting (Prophet/ARIMA) */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-600" />
                Blood Demand Forecasting (O+ Type)
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Prophet Time-Series Model - Next 10 Days Prediction
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Model Accuracy</div>
              <div className="text-2xl font-bold text-green-600">91.3%</div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={mockDemandForecast}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis label={{ value: 'Units Needed', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Line
                key="actual-demand-line"
                type="monotone"
                dataKey="actual"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Actual Demand"
                dot={{ r: 4 }}
                isAnimationActive={false}
                connectNulls={false}
              />
              <Line
                key="predicted-demand-line"
                type="monotone"
                dataKey="predicted"
                stroke="#22c55e"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Predicted Demand"
                dot={{ r: 4 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-sm text-blue-800 mb-1">Peak Demand Expected</div>
              <div className="text-2xl font-bold text-blue-900">March 28</div>
              <div className="text-xs text-blue-700 mt-1">63 units predicted</div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="text-sm text-green-800 mb-1">Avg Confidence</div>
              <div className="text-2xl font-bold text-green-900">86%</div>
              <div className="text-xs text-green-700 mt-1">High reliability forecast</div>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="text-sm text-orange-800 mb-1">Proactive Alert</div>
              <div className="text-2xl font-bold text-orange-900">Mar 27-29</div>
              <div className="text-xs text-orange-700 mt-1">Mobilize donors in advance</div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Blood Type Distribution */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold mb-6">Donor Blood Type Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={bloodTypeDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  isAnimationActive={false}
                >
                  {bloodTypeDistribution.map((entry, index) => (
                    <Cell key={`pie-cell-${entry.name}-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-4 gap-2 text-xs">
              {bloodTypeDistribution.map((type, idx) => (
                <div key={type.name} className="text-center">
                  <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: COLORS[idx] }}></div>
                  <div className="font-semibold">{type.name}</div>
                  <div className="text-gray-600">{type.donors} donors</div>
                </div>
              ))}
            </div>
          </div>

          {/* Cluster Response Time */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold mb-6">Avg Response Time by Cluster (K-Means)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={responseTimeByCluster}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="cluster" />
                <YAxis label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar 
                  key="cluster-response-bar"
                  dataKey="avgTime" 
                  fill="#8b5cf6" 
                  name="Avg Response Time (min)" 
                  isAnimationActive={false} 
                />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {responseTimeByCluster.map((cluster) => (
                <div key={cluster.cluster} className="text-center bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-600 mb-1">{cluster.cluster}</div>
                  <div className="text-lg font-bold text-purple-600">{cluster.avgTime}m</div>
                  <div className="text-xs text-gray-500">{cluster.count} donors</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-600" />
            Monthly Request & Fulfillment Trends
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar 
                key="monthly-requests-bar"
                dataKey="requests" 
                fill="#3b82f6" 
                name="Total Requests" 
                isAnimationActive={false} 
              />
              <Bar 
                key="monthly-fulfilled-bar"
                dataKey="fulfilled" 
                fill="#22c55e" 
                name="Fulfilled" 
                isAnimationActive={false} 
              />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-6 grid md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Total Requests (7 months)</div>
              <div className="text-2xl font-bold text-blue-600">2,013</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Total Fulfilled</div>
              <div className="text-2xl font-bold text-green-600">1,903</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Success Rate</div>
              <div className="text-2xl font-bold text-purple-600">94.5%</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Avg Match Time</div>
              <div className="text-2xl font-bold text-orange-600">12.7m</div>
            </div>
          </div>
        </div>

        {/* ML Model Performance */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-600" />
              Prophet Model
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Accuracy</span>
                <span className="font-semibold text-green-600">91.3%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">MAE</span>
                <span className="font-semibold">3.2 units</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Training Data</span>
                <span className="font-semibold">18 months</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Last Updated</span>
                <span className="font-semibold">Today</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-600" />
              Random Forest Classifier
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Accuracy</span>
                <span className="font-semibold text-blue-600">94.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Precision</span>
                <span className="font-semibold">92.8%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Recall</span>
                <span className="font-semibold">93.5%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">F1 Score</span>
                <span className="font-semibold">93.1%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-600" />
              K-Means Clustering
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Clusters</span>
                <span className="font-semibold text-purple-600">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Silhouette Score</span>
                <span className="font-semibold">0.73</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Inertia</span>
                <span className="font-semibold">124.5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Features</span>
                <span className="font-semibold">5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-6">
          <h3 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            AI-Generated Insights
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-purple-600">•</span>
              <div>
                <span className="font-semibold">Demand Spike Predicted:</span> Prophet model forecasts 23% increase in O+ requests on March 28-29. Recommend proactive donor mobilization.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-purple-600">•</span>
              <div>
                <span className="font-semibold">Cluster Performance:</span> Reliable donor cluster (63% of active donors) achieves 10-minute avg response time vs. 22-minute overall average.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-purple-600">•</span>
              <div>
                <span className="font-semibold">Geographic Gap:</span> Geospatial analysis shows donor shortage in South Manila - consider targeted recruitment campaign.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-purple-600">•</span>
              <div>
                <span className="font-semibold">Response Optimization:</span> ML model suggests prioritizing donors within 5km radius increases fulfillment speed by 34%.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}