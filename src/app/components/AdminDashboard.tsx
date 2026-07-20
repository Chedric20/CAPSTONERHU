import { Link } from 'react-router-dom';
import { Shield, Users, Building2, TrendingUp, AlertTriangle, CheckCircle, XCircle, BarChart3, X, FileText, Download } from 'lucide-react';
import { mockDonors, mockBloodRequests, mockDonorClusters } from '../utils/mockData';
import { useState } from 'react';

export function AdminDashboard() {
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [showReports, setShowReports] = useState(false);
  const [showSystemSettings, setShowSystemSettings] = useState(false);
  
  const stats = {
    totalDonors: mockDonors.length,
    activeDonors: mockDonors.filter(d => d.availability).length,
    totalHospitals: 23,
    activeRequests: mockBloodRequests.filter(r => r.status === 'matching').length,
    fulfilledToday: 8,
    avgResponseTime: 12,
  };

  const pendingVerifications = [
    { id: 1, name: 'Sofia Lim', type: 'Donor', bloodType: 'AB+', date: '2026-03-20', status: 'pending' },
    { id: 2, name: 'Carlos Rivera', type: 'Donor', bloodType: 'O+', date: '2026-03-19', status: 'pending' },
    { id: 3, name: 'St. Patrick Medical Center', type: 'Hospital', location: 'Quezon City', date: '2026-03-18', status: 'pending' },
  ];

  const handleVerifyUser = (id: number, name: string) => {
    alert(`✅ ${name} verified successfully!\n\nUser can now access the full platform.`);
  };

  const handleRejectUser = (id: number, name: string) => {
    alert(`❌ ${name} verification rejected.\n\nUser has been notified.`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">RedPulse Admin Console</h1>
                <p className="text-sm text-purple-100">System Monitoring & Management</p>
              </div>
            </div>
            <Link
              to="/"
              className="px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 font-semibold"
            >
              Exit Admin
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Donors</span>
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalDonors}</div>
            <div className="text-xs text-green-600 mt-1">
              +24 this month
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Partner Hospitals</span>
              <Building2 className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalHospitals}</div>
            <div className="text-xs text-green-600 mt-1">
              +2 pending verification
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Active Requests</span>
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.activeRequests}</div>
            <div className="text-xs text-orange-600 mt-1">
              {mockBloodRequests.filter(r => r.urgency === 'critical').length} critical
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Success Rate</span>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">94%</div>
            <div className="text-xs text-green-600 mt-1">
              +2% from last month
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Donor Clustering Analysis */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Users className="w-6 h-6 text-purple-600" />
                  Donor Behavioral Clustering (K-Means)
                </h2>
                <Link
                  to="/admin/analytics"
                  className="text-sm text-purple-600 hover:text-purple-700 font-semibold"
                >
                  View Analytics →
                </Link>
              </div>

              <div className="space-y-4">
                {mockDonorClusters.map((cluster) => (
                  <div
                    key={cluster.cluster}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg capitalize">{cluster.cluster} Donors</h3>
                        <p className="text-sm text-gray-600">{cluster.count} members in cluster</p>
                      </div>
                      <div className="text-right">
                        <div className={`px-3 py-1 rounded-lg font-semibold ${
                          cluster.cluster === 'reliable'
                            ? 'bg-green-100 text-green-700'
                            : cluster.cluster === 'moderate'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {cluster.avgResponseRate}% Response Rate
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-3">
                      <div>
                        <div className="text-xs text-gray-600 mb-1">Avg Response Time</div>
                        <div className="font-semibold">{cluster.avgResponseTime} minutes</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600 mb-1">Cluster Size</div>
                        <div className="font-semibold">{cluster.count} donors ({Math.round(cluster.count / stats.totalDonors * 100)}%)</div>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-gray-600 mb-2">Characteristics</div>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {cluster.characteristics.map((char, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-purple-600">•</span>
                            <span>{char}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-bold mb-6">System Activity Log</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3 pb-3 border-b">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-semibold">Blood Request Fulfilled</div>
                    <div className="text-sm text-gray-600">
                      PGH - O+ blood matched with donor D001 in 8 minutes
                    </div>
                    <div className="text-xs text-gray-500 mt-1">5 minutes ago</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b">
                  <Users className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-semibold">New Donor Registration</div>
                    <div className="text-sm text-gray-600">
                      Sofia Lim (AB+) completed registration - pending verification
                    </div>
                    <div className="text-xs text-gray-500 mt-1">18 minutes ago</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b">
                  <Building2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-semibold">Hospital Verified</div>
                    <div className="text-sm text-gray-600">
                      Makati Medical Center credentials approved
                    </div>
                    <div className="text-xs text-gray-500 mt-1">2 hours ago</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b">
                  <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-semibold">Critical Request Alert</div>
                    <div className="text-sm text-gray-600">
                      St. Luke's - O- emergency request, 5 donors notified
                    </div>
                    <div className="text-xs text-gray-500 mt-1">3 hours ago</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-semibold">ML Model Updated</div>
                    <div className="text-sm text-gray-600">
                      Response probability model retrained - accuracy improved to 94.2%
                    </div>
                    <div className="text-xs text-gray-500 mt-1">5 hours ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button 
                  className="w-full py-2 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold text-sm"
                  onClick={() => setShowVerificationModal(true)}
                >
                  Verify Pending Users
                </button>
                <button 
                  className="w-full py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                  onClick={() => setShowReports(true)}
                >
                  Generate Report
                </button>
                <button 
                  className="w-full py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                  onClick={() => setShowSystemSettings(true)}
                >
                  System Settings
                </button>
                <Link
                  to="/admin/analytics"
                  className="block w-full py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm text-center"
                >
                  Advanced Analytics
                </Link>
              </div>
            </div>

            {/* System Health */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold mb-4">System Health</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">API Response Time</span>
                    <span className="font-semibold text-green-600">142ms</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Database Performance</span>
                    <span className="font-semibold text-green-600">Excellent</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">ML Model Accuracy</span>
                    <span className="font-semibold text-green-600">94.2%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '94%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance Status */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Compliance Status
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="w-4 h-4" />
                  <span>RA 7719 Compliant</span>
                </div>
                <div className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="w-4 h-4" />
                  <span>Data Privacy Act 2012</span>
                </div>
                <div className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="w-4 h-4" />
                  <span>DOH Guidelines</span>
                </div>
                <div className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="w-4 h-4" />
                  <span>Ethical Standards</span>
                </div>
              </div>
            </div>

            {/* Alerts */}
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
              <h3 className="font-bold text-orange-900 mb-3">System Alerts</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-600 mt-0.5" />
                  <div className="text-orange-800">
                    <div className="font-semibold">2 Pending Verifications</div>
                    <div className="text-xs mt-1">Hospital registrations awaiting review</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-600 mt-0.5" />
                  <div className="text-orange-800">
                    <div className="font-semibold">Low O- Inventory</div>
                    <div className="text-xs mt-1">Consider proactive donor mobilization</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Verification Modal */}
      {showVerificationModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
              <h2 className="text-2xl font-bold">Pending User Verifications</h2>
              <button onClick={() => setShowVerificationModal(false)} className="p-2 hover:bg-purple-800 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="mb-4 bg-purple-50 rounded-lg p-4 border border-purple-200">
                <div className="text-sm text-purple-900 font-semibold">{pendingVerifications.length} users awaiting verification</div>
                <div className="text-xs text-purple-700 mt-1">Review and approve user registrations to grant platform access</div>
              </div>
              
              <div className="space-y-4">
                {pendingVerifications.map((user) => (
                  <div key={user.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-lg text-gray-900">{user.name}</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                            user.type === 'Donor' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {user.type}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          {user.type === 'Donor' ? `Blood Type: ${user.bloodType}` : `Location: ${user.location}`}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Submitted: {new Date(user.date).toLocaleDateString()}
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
                        Pending Review
                      </span>
                    </div>
                    
                    <div className="flex gap-2 pt-3 border-t">
                      <button
                        onClick={() => handleVerifyUser(user.id, user.name)}
                        className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold text-sm transition-colors"
                      >
                        ✓ Approve
                      </button>
                      <button
                        onClick={() => handleRejectUser(user.id, user.name)}
                        className="flex-1 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold text-sm transition-colors"
                      >
                        ✗ Reject
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reports Modal */}
      {showReports && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
              <h2 className="text-2xl font-bold">System Reports & Analytics</h2>
              <button onClick={() => setShowReports(false)} className="p-2 hover:bg-purple-800 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                  <div className="text-3xl font-bold text-purple-600 mb-2">{stats.totalDonors}</div>
                  <div className="text-sm text-gray-600">Total Donors</div>
                </div>
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stats.totalHospitals}</div>
                  <div className="text-sm text-gray-600">Partner Hospitals</div>
                </div>
                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <div className="text-3xl font-bold text-green-600 mb-2">94%</div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Comprehensive System Report</div>
                    <div className="text-sm text-gray-600 mt-1">Full analytics including all metrics and ML model performance</div>
                  </div>
                  <Download className="w-5 h-5 text-purple-600" />
                </button>
                
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Donor Demographics Report</div>
                    <div className="text-sm text-gray-600 mt-1">Blood type distribution, location data, and behavioral clusters</div>
                  </div>
                  <Download className="w-5 h-5 text-purple-600" />
                </button>
                
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Hospital Performance Report</div>
                    <div className="text-sm text-gray-600 mt-1">Request patterns, fulfillment rates, and response times</div>
                  </div>
                  <Download className="w-5 h-5 text-purple-600" />
                </button>
                
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">ML Model Performance Report</div>
                    <div className="text-sm text-gray-600 mt-1">Random Forest, K-Means, and Prophet model accuracy metrics</div>
                  </div>
                  <Download className="w-5 h-5 text-purple-600" />
                </button>
                
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Compliance & Regulatory Report</div>
                    <div className="text-sm text-gray-600 mt-1">RA 7719 and Data Privacy Act compliance documentation</div>
                  </div>
                  <Download className="w-5 h-5 text-purple-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* System Settings Modal */}
      {showSystemSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
              <h2 className="text-2xl font-bold">System Settings</h2>
              <button onClick={() => setShowSystemSettings(false)} className="p-2 hover:bg-purple-800 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-3">ML Model Configuration</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Random Forest Auto-Retrain</div>
                        <div className="text-sm text-gray-600 mt-1">Automatically retrain donor response prediction model</div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 text-purple-600 rounded" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">K-Means Clustering Updates</div>
                        <div className="text-sm text-gray-600 mt-1">Update donor behavioral clusters weekly</div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 text-purple-600 rounded" />
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-bold text-gray-900 mb-3">Notification Settings</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Critical Request Auto-Alert</div>
                        <div className="text-sm text-gray-600 mt-1">Automatically notify admin for critical requests</div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 text-purple-600 rounded" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Daily System Digest</div>
                        <div className="text-sm text-gray-600 mt-1">Receive daily summary of platform activity</div>
                      </div>
                      <input type="checkbox" className="w-5 h-5 text-purple-600 rounded" />
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-bold text-gray-900 mb-3">Security & Compliance</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Two-Factor Authentication</div>
                        <div className="text-sm text-gray-600 mt-1">Require 2FA for all admin accounts</div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 text-purple-600 rounded" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">Data Privacy Compliance</div>
                        <div className="text-sm text-gray-600 mt-1">Auto-anonymize data after 5 years (Data Privacy Act)</div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 text-purple-600 rounded" />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-6">
                  <button
                    onClick={() => {
                      alert('System settings saved successfully!');
                      setShowSystemSettings(false);
                    }}
                    className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 font-semibold"
                  >
                    Save Settings
                  </button>
                  <button
                    onClick={() => setShowSystemSettings(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}