import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Building2, Plus, Search, AlertCircle, CheckCircle, Clock, XCircle, Bell, Settings, LogOut, X, FileText, Download } from 'lucide-react';
import { mockBloodRequests } from '../utils/mockData';
import { BloodType, UrgencyLevel } from '../types';

export function HospitalDashboard() {
  const navigate = useNavigate();
  
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showReports, setShowReports] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newRequest, setNewRequest] = useState({
    bloodType: '' as BloodType | '',
    quantity: 1,
    urgency: 'urgent' as UrgencyLevel,
    patientInfo: '',
  });

  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const notifications = [
    { id: 1, title: 'Donor Confirmed', message: 'John Santos confirmed for Request #R001', time: '3 min ago', unread: true },
    { id: 2, title: 'Request Matched', message: '5 donors found for O+ request', time: '15 min ago', unread: true },
    { id: 3, title: 'Blood Delivered', message: 'Request #R005 successfully fulfilled', time: '1 hour ago', unread: false },
  ];

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRequest.bloodType) {
      alert('Please select a blood type');
      return;
    }
    alert(`Creating blood request for ${newRequest.bloodType} (${newRequest.quantity} units). Navigating to AI matcher...`);
    navigate('/hospital/request/R001');
  };

  const filteredRequests = mockBloodRequests.filter(req =>
    req.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    req.bloodType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    req.patientInfo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Hospital Portal</h1>
                <p className="text-sm text-blue-100">Philippine General Hospital</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <button 
                  className="p-2 hover:bg-blue-700 rounded-lg"
                  onClick={() => setShowNotifications(!showNotifications)}
                  title="Notifications"
                >
                  <Bell className="w-6 h-6" />
                </button>
                
                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 text-gray-900">
                    <div className="p-4 border-b">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold">Notifications</h3>
                        <button onClick={() => setShowNotifications(false)}>
                          <X className="w-5 h-5 text-gray-500" />
                        </button>
                      </div>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-4 border-b hover:bg-gray-50 cursor-pointer ${
                            notif.unread ? 'bg-blue-50' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="font-semibold text-sm">{notif.title}</div>
                              <div className="text-sm text-gray-600 mt-1">{notif.message}</div>
                              <div className="text-xs text-gray-500 mt-1">{notif.time}</div>
                            </div>
                            {notif.unread && <div className="w-2 h-2 bg-blue-600 rounded-full mt-1"></div>}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 text-center border-t">
                      <button className="text-sm text-blue-600 font-semibold hover:text-blue-700">
                        View all notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="relative">
                <button 
                  className="p-2 hover:bg-blue-700 rounded-lg"
                  onClick={() => setShowSettings(!showSettings)}
                  title="Settings"
                >
                  <Settings className="w-6 h-6" />
                </button>
                
                {/* Settings Dropdown */}
                {showSettings && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 text-gray-900">
                    <div className="p-2">
                      <button 
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg text-sm"
                        onClick={() => {
                          setShowSettings(false);
                          alert('Opening hospital profile editor...');
                        }}
                      >
                        Hospital Profile
                      </button>
                      <button 
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg text-sm"
                        onClick={() => {
                          setShowSettings(false);
                          setShowReports(true);
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          View Reports
                        </div>
                      </button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg text-sm">
                        Account Settings
                      </button>
                      <div className="border-t my-2"></div>
                      <Link to="/" className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg text-sm text-blue-600">
                        <div className="flex items-center gap-2">
                          <LogOut className="w-4 h-4" />
                          Logout
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              
              <Link to="/" className="p-2 hover:bg-blue-700 rounded-lg">
                <LogOut className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Active Requests</span>
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">3</div>
            <div className="text-xs text-orange-600 mt-1">2 critical</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Fulfilled Today</span>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">8</div>
            <div className="text-xs text-green-600 mt-1">+2 from yesterday</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Avg Match Time</span>
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">12m</div>
            <div className="text-xs text-gray-500 mt-1">-3 min improvement</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Success Rate</span>
              <CheckCircle className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">94%</div>
            <div className="text-xs text-gray-500 mt-1">This month</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Create */}
            {!showNewRequest ? (
              <button
                onClick={() => setShowNewRequest(true)}
                className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 font-semibold flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Create New Blood Request
              </button>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">New Blood Request</h3>
                  <button
                    onClick={() => setShowNewRequest(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmitRequest} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Blood Type Needed *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {bloodTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setNewRequest({ ...newRequest, bloodType: type })}
                          className={`py-2 px-3 rounded-lg font-semibold border-2 transition-colors ${
                            newRequest.bloodType === type
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quantity (units) *
                      </label>
                      <input
                        type="number"
                        min="1"
                        required
                        value={newRequest.quantity}
                        onChange={(e) => setNewRequest({ ...newRequest, quantity: parseInt(e.target.value) })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Urgency Level *
                      </label>
                      <select
                        value={newRequest.urgency}
                        onChange={(e) => setNewRequest({ ...newRequest, urgency: e.target.value as UrgencyLevel })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="critical">Critical (1-2 hours)</option>
                        <option value="urgent">Urgent (3-6 hours)</option>
                        <option value="moderate">Moderate (same day)</option>
                        <option value="scheduled">Scheduled (1-2 days)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Patient/Case Information
                    </label>
                    <textarea
                      value={newRequest.patientInfo}
                      onChange={(e) => setNewRequest({ ...newRequest, patientInfo: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Brief description of the case (optional)"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                  >
                    Submit Request & Find Donors
                  </button>
                </form>
              </div>
            )}

            {/* Active Requests */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Active Blood Requests</h3>
                <div className="flex items-center gap-2">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {filteredRequests.map((request) => (
                  <div
                    key={request.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">Request #{request.id}</span>
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              request.urgency === 'critical'
                                ? 'bg-red-100 text-red-700'
                                : request.urgency === 'urgent'
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {request.urgency.toUpperCase()}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              request.status === 'matching'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {request.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">{request.patientInfo}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">{request.bloodType}</div>
                        <div className="text-sm text-gray-600">{request.quantity} units</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="text-sm text-gray-600">
                        Requested {new Date(request.requestedAt).toLocaleString()}
                      </div>
                      <Link
                        to={`/hospital/request/${request.id}`}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-semibold"
                      >
                        View Matches
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold mb-4">Blood Inventory Status</h3>
              <div className="space-y-3">
                {[
                  { type: 'O+', units: 24, status: 'good' },
                  { type: 'A+', units: 15, status: 'good' },
                  { type: 'O-', units: 4, status: 'low' },
                  { type: 'B+', units: 18, status: 'good' },
                ].map((blood) => (
                  <div key={blood.type} className="flex items-center justify-between">
                    <span className="font-semibold">{blood.type}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{blood.units} units</span>
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          blood.status === 'good'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {blood.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold mb-4">Recent Activity</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <div>
                    <div className="font-semibold">Request Fulfilled</div>
                    <div className="text-gray-600">O+ blood matched - 15 min ago</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-blue-600 mt-0.5" />
                  <div>
                    <div className="font-semibold">Donor Responding</div>
                    <div className="text-gray-600">A+ request - 28 min ago</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5" />
                  <div>
                    <div className="font-semibold">New Critical Request</div>
                    <div className="text-gray-600">O- needed - 1 hr ago</div>
                  </div>
                </div>
              </div>
            </div>

            {/* System Features */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
              <h3 className="font-bold mb-3">AI-Powered Matching</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Geospatial route optimization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>ML response probability</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Behavioral clustering</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Real-time ETA tracking</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Reports Modal */}
      {showReports && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <h2 className="text-2xl font-bold">Hospital Reports</h2>
              <button onClick={() => setShowReports(false)} className="p-2 hover:bg-blue-800 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <div className="text-3xl font-bold text-blue-600 mb-2">24</div>
                  <div className="text-sm text-gray-600">Total Requests (This Month)</div>
                </div>
                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <div className="text-3xl font-bold text-green-600 mb-2">94%</div>
                  <div className="text-sm text-gray-600">Fulfillment Rate</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Monthly Blood Request Summary</div>
                    <div className="text-sm text-gray-600 mt-1">Detailed breakdown of all requests</div>
                  </div>
                  <Download className="w-5 h-5 text-blue-600" />
                </button>
                
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Donor Response Analytics</div>
                    <div className="text-sm text-gray-600 mt-1">Response times and success rates</div>
                  </div>
                  <Download className="w-5 h-5 text-blue-600" />
                </button>
                
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Blood Inventory Report</div>
                    <div className="text-sm text-gray-600 mt-1">Current stock levels by blood type</div>
                  </div>
                  <Download className="w-5 h-5 text-blue-600" />
                </button>
                
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Compliance Report (RA 7719)</div>
                    <div className="text-sm text-gray-600 mt-1">Regulatory compliance documentation</div>
                  </div>
                  <Download className="w-5 h-5 text-blue-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}