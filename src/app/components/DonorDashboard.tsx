import { useState } from 'react';
import { Link } from 'react-router';
import { Heart, MapPin, Clock, Calendar, Award, Bell, Settings, LogOut, TrendingUp, MessageCircle, X, User, Mail, Phone, MapPinned, Edit, CreditCard, Plus, Home, Activity, User as UserIcon, Building2, Navigation, Star } from 'lucide-react';
import { mockBloodRequests, mockBloodBanks, calculateDistance, calculateETA } from '../utils/mockData';
import { AIChatBot } from './AIChatBot';
import { DonationCertificate } from './DonationCertificate';
import { DonorIDCard } from './DonorIDCard';
import { NearbyBloodBanksModal } from './NearbyBloodBanksModal';
import { useDeviceType, platformStyles } from '../utils/deviceDetection';
import { DeviceIndicator } from './DeviceIndicator';
import { PlatformCard, PlatformStatusCard } from './PlatformAwareDashboard';

export function DonorDashboard() {
  const deviceType = useDeviceType();
  const styles = platformStyles[deviceType];
  
  const [availability, setAvailability] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isDonorIDOpen, setIsDonorIDOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAllRequests, setShowAllRequests] = useState(false);
  const [showDonationHistory, setShowDonationHistory] = useState(false);
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  const [showAddDonation, setShowAddDonation] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'requests' | 'history' | 'profile'>('home');
  const [showBloodBanks, setShowBloodBanks] = useState(false);

  // Mock donor data
  const donorProfile = {
    id: 'DNR-2024-0012345',
    name: 'John Michael Santos',
    bloodType: 'O+',
    donationCount: 12,
    lastDonation: '2025-12-15',
    firstDonation: '2023-06-15',
    responseRate: 95,
    cluster: 'Reliable Donor',
    nextEligible: '2026-02-09',
    email: 'john.santos@email.com',
    phone: '09171234567',
    address: 'Kumintang Ibaba, Batangas City',
    emergencyContact: '09189876543 (Maria Santos)',
    isFirstTimeDonor: false, // Set to true for first-time donors
  };

  const recentRequests = mockBloodRequests.slice(0, 2);
  const allRequests = mockBloodRequests;

  const [donationHistory, setDonationHistory] = useState([
    { id: 1, date: '2025-12-15', location: 'Batangas Medical Center', units: 1, bloodType: 'O+' },
    { id: 2, date: '2025-09-20', location: 'Philippine Red Cross Batangas', units: 1, bloodType: 'O+' },
    { id: 3, date: '2025-06-05', location: 'Mary Mediatrix Medical Center', units: 1, bloodType: 'O+' },
    { id: 4, date: '2025-03-18', location: 'Batangas Medical Center', units: 1, bloodType: 'O+' },
    { id: 5, date: '2024-12-10', location: 'Bauan Doctors Hospital', units: 1, bloodType: 'O+' },
  ]);

  const [newDonation, setNewDonation] = useState({
    date: '',
    location: '',
    units: 1,
  });

  const notifications = [
    { id: 1, title: 'New Blood Request', message: 'Critical O+ needed at Batangas Medical Center', time: '5 min ago', unread: true },
    { id: 2, title: 'Donation Reminder', message: 'You are now eligible to donate again', time: '1 hour ago', unread: true },
    { id: 3, title: 'Certificate Ready', message: 'Your donation certificate is available', time: '2 days ago', unread: false },
  ];

  const handleRespondToRequest = (requestId: string) => {
    alert(`✅ Response sent to hospital!\n\nRequest ID: ${requestId}\nStatus: Confirmed\n\nThe hospital will contact you shortly.`);
  };

  const handleAddDonation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDonation.date || !newDonation.location) {
      alert('Please fill in all required fields');
      return;
    }

    const newRecord = {
      id: donationHistory.length + 1,
      date: newDonation.date,
      location: newDonation.location,
      units: newDonation.units,
      bloodType: donorProfile.bloodType,
    };

    setDonationHistory([newRecord, ...donationHistory]);
    alert(`✅ Donation record added successfully!\n\nDate: ${new Date(newDonation.date).toLocaleDateString()}\nLocation: ${newDonation.location}\nUnits: ${newDonation.units}\n\nYour total donation count: ${donationHistory.length + 1}`);
    
    setNewDonation({ date: '', location: '', units: 1 });
    setShowAddDonation(false);
  };

  return (
    <div className={`min-h-screen ${availability ? 'bg-gray-50' : 'bg-red-900'}`}>
      {/* Device Indicator */}
      <DeviceIndicator />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <Heart className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor" />
              <h1 className="text-xl sm:text-2xl font-bold">RedPulse Donor Portal</h1>
            </div>
            
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <div className="text-right mr-2">
                <div className="text-sm text-gray-600">Donor ID</div>
                <div className="font-mono text-xs text-gray-500">{donorProfile.id}</div>
              </div>
              <button
                onClick={() => setIsDonorIDOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors border border-white/30"
                title="View Donor ID Card"
              >
                <CreditCard className="w-5 h-5" />
                <span className="text-sm font-semibold">View ID Card</span>
              </button>
            </div>
          </div>

          {/* Mobile Actions Row */}
          <div className="md:hidden mt-3 flex items-center justify-between">
            <button
              onClick={() => setIsDonorIDOpen(true)}
              className="flex items-center gap-2 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm"
            >
              <CreditCard className="w-4 h-4" />
              <span className="font-semibold">ID Card</span>
            </button>
            <div className="text-right">
              <div className="text-xs text-red-100">Donor ID</div>
              <div className="font-mono text-xs">{donorProfile.id.slice(-8)}</div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="relative">
            <button 
              className="p-2 hover:bg-red-700 rounded-lg relative"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowSettings(false); // Close settings when opening notifications
              }}
              title="Notifications"
            >
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full"></span>
            </button>
            
            {/* Notifications Dropdown */}
            {showNotifications && (
              <>
                {/* Backdrop for mobile */}
                <div 
                  className="fixed inset-0 bg-black/20 z-40 sm:hidden" 
                  onClick={() => setShowNotifications(false)}
                ></div>
                
                {/* Dropdown */}
                <div className="fixed sm:absolute inset-x-0 bottom-0 sm:inset-auto sm:right-0 sm:top-full sm:mt-2 w-full sm:w-80 bg-white rounded-t-2xl sm:rounded-lg shadow-2xl border-t sm:border border-gray-200 z-50 max-h-[80vh] sm:max-h-96 flex flex-col">
                  <div className="p-4 border-b flex-shrink-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-gray-900">Notifications</h3>
                      <button onClick={() => setShowNotifications(false)}>
                        <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                      </button>
                    </div>
                  </div>
                  <div className="overflow-y-auto flex-1">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-4 border-b hover:bg-gray-50 cursor-pointer ${
                          notif.unread ? 'bg-blue-50' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-semibold text-gray-900 text-sm">{notif.title}</div>
                            <div className="text-sm text-gray-600 mt-1">{notif.message}</div>
                            <div className="text-xs text-gray-500 mt-1">{notif.time}</div>
                          </div>
                          {notif.unread && <div className="w-2 h-2 bg-blue-600 rounded-full mt-1 flex-shrink-0"></div>}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t flex-shrink-0">
                    <button className="text-sm text-red-600 font-semibold hover:text-red-700">
                      Mark all as read
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
          
          <div className="relative">
            <button 
              className="p-2 hover:bg-red-700 rounded-lg"
              onClick={() => {
                setShowSettings(!showSettings);
                setShowNotifications(false); // Close notifications when opening settings
              }}
              title="Settings"
            >
              <Settings className="w-6 h-6" />
            </button>
            
            {/* Settings Dropdown */}
            {showSettings && (
              <>
                {/* Backdrop for mobile */}
                <div 
                  className="fixed inset-0 bg-black/20 z-40 sm:hidden" 
                  onClick={() => setShowSettings(false)}
                ></div>
                
                {/* Dropdown */}
                <div className="fixed sm:absolute inset-x-0 bottom-0 sm:inset-auto sm:right-0 sm:top-full sm:mt-2 w-full sm:w-56 bg-white rounded-t-2xl sm:rounded-lg shadow-2xl border-t sm:border border-gray-200 z-50">
                  <div className="p-2">
                    <button 
                      className="w-full text-left px-4 py-3 sm:py-2 hover:bg-gray-100 rounded-lg text-sm text-gray-700"
                      onClick={() => {
                        setShowSettings(false);
                        setShowProfileEditor(true);
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Edit Profile
                      </div>
                    </button>
                    <button 
                      className="w-full text-left px-4 py-3 sm:py-2 hover:bg-gray-100 rounded-lg text-sm text-gray-700"
                      onClick={() => {
                        setShowSettings(false);
                        setShowNotificationSettings(true);
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4" />
                        Notification Settings
                      </div>
                    </button>
                    <button className="w-full text-left px-4 py-3 sm:py-2 hover:bg-gray-100 rounded-lg text-sm text-gray-700">
                      <div className="flex items-center gap-2">
                        <Settings className="w-4 h-4" />
                        Account Settings
                      </div>
                    </button>
                    <div className="border-t my-2"></div>
                    <Link to="/" className="block w-full text-left px-4 py-3 sm:py-2 hover:bg-gray-100 rounded-lg text-sm text-red-600">
                      <div className="flex items-center gap-2">
                        <LogOut className="w-4 h-4" />
                        Logout
                      </div>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
          
          <Link to="/" className="p-2 hover:bg-red-700 rounded-lg">
            <LogOut className="w-6 h-6" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Summary */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-red-600" fill="currentColor" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{donorProfile.name}</h2>
                <div className="flex items-center gap-4 mt-1 text-gray-600">
                  <span className="font-semibold text-red-600 text-lg">{donorProfile.bloodType}</span>
                  <span className="text-sm">•</span>
                  <span className="text-sm flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    {donorProfile.cluster}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Availability Status</span>
              <button
                onClick={() => setAvailability(!availability)}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                  availability ? 'bg-green-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    availability ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`font-semibold ${availability ? 'text-green-600' : 'text-gray-500'}`}>
                {availability ? 'Available' : 'Unavailable'}
              </span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Donations</span>
              <Heart className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{donorProfile.donationCount}</div>
            <div className="text-xs text-green-600 mt-1">+2 this year</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Response Rate</span>
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{donorProfile.responseRate}%</div>
            <div className="text-xs text-gray-500 mt-1">Above average</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Last Donation</span>
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-lg font-bold text-gray-900">
              {new Date(donorProfile.lastDonation).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
            <div className="text-xs text-gray-500 mt-1">94 days ago</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Next Eligible</span>
              <Clock className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-lg font-bold text-green-600">Ready Now</div>
            <div className="text-xs text-gray-500 mt-1">8+ weeks passed</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Blood Requests - Only show when available */}
          {availability && (
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Nearby Blood Requests</h3>
                <span className="text-sm text-red-600 font-semibold">
                  {recentRequests.length} Active
                </span>
              </div>

              <div className="space-y-4">
                {recentRequests.map((request) => (
                  <div
                    key={request.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-red-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-lg">{request.hospitalName}</span>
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
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {request.location.address}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-600">{request.bloodType}</div>
                        <div className="text-sm text-gray-600">{request.quantity} units</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        Needed by {new Date(request.neededBy).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                      </div>
                      <button 
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-semibold"
                        onClick={() => handleRespondToRequest(request.id)}
                      >
                        Respond to Request
                      </button>
                    </div>
                  </div>
                ))}

                <button 
                  className="w-full py-3 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 font-semibold"
                  onClick={() => setShowAllRequests(true)}
                >
                  View All Requests
                </button>
              </div>
            </div>
          )}

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Impact Summary */}
            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-6 border border-red-100">
              <h3 className="font-bold text-lg mb-4">Your Impact</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-3xl font-bold text-red-600 mb-1">36</div>
                  <div className="text-sm text-gray-600">Lives potentially saved</div>
                  <div className="text-xs text-gray-500 mt-1">Based on donation history</div>
                </div>
                <div className="pt-4 border-t border-red-200">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Award className="w-4 h-4 text-yellow-600" />
                    <span className="font-semibold">Gold Donor Badge</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">10+ donations milestone</div>
                </div>
              </div>
            </div>

            {/* Behavioral Profile */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold mb-4">Behavioral Profile</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Response Rate</span>
                    <span className="font-semibold">{donorProfile.responseRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${donorProfile.responseRate}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Avg Response Time</span>
                    <span className="font-semibold">8 min</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <div className="text-sm text-gray-600 mb-2">ML Classification</div>
                  <div className="px-3 py-2 bg-green-100 text-green-700 rounded-lg text-center font-semibold">
                    Reliable Donor Cluster
                  </div>
                  <div className="text-xs text-gray-500 mt-2 text-center">
                    Top 20% of donors by reliability
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button 
                  className="w-full py-2 text-left px-4 hover:bg-gray-50 rounded-lg text-sm"
                  onClick={() => setIsDonorIDOpen(true)}
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    View Donor ID Card
                  </div>
                </button>
                <button 
                  className="w-full py-2 text-left px-4 hover:bg-gray-50 rounded-lg text-sm"
                  onClick={() => setShowBloodBanks(true)}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    Find Nearby Blood Banks
                  </div>
                </button>
                <button 
                  className="w-full py-2 text-left px-4 hover:bg-gray-50 rounded-lg text-sm"
                  onClick={() => setShowDonationHistory(true)}
                >
                  View Donation History
                </button>
                <button 
                  className="w-full py-2 text-left px-4 hover:bg-gray-50 rounded-lg text-sm"
                  onClick={() => setShowAddDonation(true)}
                >
                  <div className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Donation Record
                  </div>
                </button>
                <button 
                  className="w-full py-2 text-left px-4 hover:bg-gray-50 rounded-lg text-sm"
                  onClick={() => setShowProfileEditor(true)}
                >
                  Update Profile
                </button>
                <button 
                  className="w-full py-2 text-left px-4 hover:bg-gray-50 rounded-lg text-sm"
                  onClick={() => setShowNotificationSettings(true)}
                >
                  Notification Settings
                </button>
                <button
                  className="w-full py-2 text-left px-4 hover:bg-gray-50 rounded-lg text-sm"
                  onClick={() => setIsCertificateOpen(true)}
                >
                  Download Certificate
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Chat Button */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-4 right-4 bg-gradient-to-r from-red-500 to-pink-500 text-white p-4 rounded-full shadow-2xl hover:from-red-600 hover:to-pink-600 transition-all hover:scale-110 z-50"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* AI Chatbot */}
      <AIChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* Donation Certificate */}
      <DonationCertificate
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        donorName={donorProfile.name}
        donationCount={donationHistory.length}
        bloodType={donorProfile.bloodType}
        lastDonationDate={donorProfile.lastDonation}
      />

      {/* Donor ID Card */}
      <DonorIDCard
        isOpen={isDonorIDOpen}
        onClose={() => setIsDonorIDOpen(false)}
        donorData={{
          id: donorProfile.id,
          name: donorProfile.name,
          bloodType: donorProfile.bloodType,
          donationCount: donationHistory.length,
          firstDonationDate: donorProfile.firstDonation,
          lastDonationDate: donationHistory[0]?.date || donorProfile.lastDonation,
          address: donorProfile.address,
          phone: donorProfile.phone,
          emergencyContact: donorProfile.emergencyContact,
          isFirstTimeDonor: donationHistory.length === 0,
        }}
      />

      {/* All Requests Modal */}
      {showAllRequests && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-gradient-to-r from-red-600 to-red-700 text-white">
              <h2 className="text-2xl font-bold">All Blood Requests</h2>
              <button onClick={() => setShowAllRequests(false)} className="p-2 hover:bg-red-800 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="space-y-4">
                {allRequests.map((request) => (
                  <div key={request.id} className="border border-gray-200 rounded-lg p-4 hover:border-red-300 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-lg">{request.hospitalName}</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                            request.urgency === 'critical' ? 'bg-red-100 text-red-700' :
                            request.urgency === 'urgent' ? 'bg-orange-100 text-orange-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {request.urgency.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {request.location.address}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-600">{request.bloodType}</div>
                        <div className="text-sm text-gray-600">{request.quantity} units</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="text-sm text-gray-600">
                        Posted {new Date(request.requestedAt).toLocaleString()}
                      </div>
                      <button 
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-semibold"
                        onClick={() => {
                          handleRespondToRequest(request.id);
                          setShowAllRequests(false);
                        }}
                      >
                        Respond
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Donation History Modal */}
      {showDonationHistory && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-gradient-to-r from-red-600 to-red-700 text-white">
              <h2 className="text-2xl font-bold">Donation History</h2>
              <button onClick={() => setShowDonationHistory(false)} className="p-2 hover:bg-red-800 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="mb-6 bg-red-50 rounded-xl p-6 border border-red-200">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-red-600">{donationHistory.length}</div>
                    <div className="text-sm text-gray-600 mt-1">Total Donations</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-red-600">{donationHistory.length * 3}</div>
                    <div className="text-sm text-gray-600 mt-1">Lives Saved</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-red-600">{donorProfile.responseRate}%</div>
                    <div className="text-sm text-gray-600 mt-1">Response Rate</div>
                  </div>
                </div>
              </div>
              
              <div className="mb-4 flex items-center justify-between">
                <h4 className="font-semibold text-gray-900">Donation Records</h4>
                <button
                  onClick={() => {
                    setShowDonationHistory(false);
                    setShowAddDonation(true);
                  }}
                  className="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-semibold flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  Add Record
                </button>
              </div>
              
              <div className="space-y-3">
                {donationHistory.map((donation) => (
                  <div key={donation.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-gray-900">{donation.location}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          {new Date(donation.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-red-600">{donation.bloodType}</div>
                        <div className="text-sm text-gray-600">{donation.units} unit(s)</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile Editor Modal */}
      {showProfileEditor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-gradient-to-r from-red-600 to-red-700 text-white">
              <h2 className="text-2xl font-bold">Edit Profile</h2>
              <button onClick={() => setShowProfileEditor(false)} className="p-2 hover:bg-red-800 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    defaultValue={donorProfile.name}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue={donorProfile.email}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      defaultValue={donorProfile.phone}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    defaultValue={donorProfile.address}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Blood Type</label>
                    <select 
                      defaultValue={donorProfile.bloodType}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    >
                      <option>A+</option>
                      <option>A-</option>
                      <option>B+</option>
                      <option>B-</option>
                      <option>AB+</option>
                      <option>AB-</option>
                      <option>O+</option>
                      <option>O-</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                    <input
                      type="number"
                      defaultValue="65"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      alert('Profile updated successfully!');
                      setShowProfileEditor(false);
                    }}
                    className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 font-semibold"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowProfileEditor(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Notification Settings Modal */}
      {showNotificationSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-2xl w-full max-h-[98vh] sm:max-h-[90vh] overflow-hidden my-2 sm:my-4">
            <div className="p-4 sm:p-6 border-b flex items-center justify-between bg-gradient-to-r from-red-600 to-red-700 text-white">
              <h2 className="text-lg sm:text-2xl font-bold truncate pr-2">Notification Settings</h2>
              <button 
                onClick={() => setShowNotificationSettings(false)} 
                className="p-2 hover:bg-red-800 rounded-lg flex-shrink-0"
                aria-label="Close"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(98vh-140px)] sm:max-h-[calc(90vh-80px)]">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Blood Request Alerts</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">Get notified when blood requests match your profile</div>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 rounded flex-shrink-0" />
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">SMS Notifications</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">Receive text messages for urgent requests</div>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 rounded flex-shrink-0" />
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Email Notifications</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">Get email updates about blood requests</div>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 rounded flex-shrink-0" />
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Push Notifications</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">Receive push notifications on your device</div>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 rounded flex-shrink-0" />
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Donation Reminders</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">Remind me when I'm eligible to donate again</div>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 rounded flex-shrink-0" />
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Weekly Summary</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">Receive weekly impact reports</div>
                  </div>
                  <input type="checkbox" className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 rounded flex-shrink-0" />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-6">
                <button
                  onClick={() => {
                    alert('Notification preferences saved!');
                    setShowNotificationSettings(false);
                  }}
                  className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 font-semibold text-sm sm:text-base"
                >
                  Save Preferences
                </button>
                <button
                  onClick={() => setShowNotificationSettings(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold text-sm sm:text-base"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Donation Modal */}
      {showAddDonation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-gradient-to-r from-red-600 to-red-700 text-white">
              <h2 className="text-2xl font-bold">Add Donation Record</h2>
              <button onClick={() => setShowAddDonation(false)} className="p-2 hover:bg-red-800 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">📝</div>
                  <div>
                    <div className="font-semibold text-blue-900 mb-1">Track Your Donation History</div>
                    <div className="text-sm text-blue-800">
                      Keep an accurate record of your blood donations. This helps us maintain your donor profile and eligibility status.
                    </div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleAddDonation} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Donation Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={newDonation.date}
                    onChange={(e) => setNewDonation({ ...newDonation, date: e.target.value })}
                    max={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Donation Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={newDonation.location}
                    onChange={(e) => setNewDonation({ ...newDonation, location: e.target.value })}
                    placeholder="e.g., Batangas Medical Center, Red Cross Batangas"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  <div className="mt-2 text-xs text-gray-500">
                    Common locations:
                    <div className="mt-1 flex flex-wrap gap-2">
                      {['Batangas Medical Center', 'Philippine Red Cross Batangas', 'Mary Mediatrix Medical Center', 'Bauan Doctors Hospital'].map((loc) => (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => setNewDonation({ ...newDonation, location: loc })}
                          className="px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-xs"
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Blood Type
                  </label>
                  <input
                    type="text"
                    value={donorProfile.bloodType}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Units Donated
                  </label>
                  <select
                    value={newDonation.units}
                    onChange={(e) => setNewDonation({ ...newDonation, units: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="1">1 unit (450 mL)</option>
                    <option value="2">2 units (900 mL)</option>
                  </select>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
                    ⚠️ Important Reminder
                  </div>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>• Whole blood donors must wait 8 weeks between donations</li>
                    <li>• Only add verified donations from authorized centers</li>
                    <li>• Keep donation certificates for record verification</li>
                  </ul>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 font-semibold"
                  >
                    Add Donation Record
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddDonation(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Nearby Blood Banks Modal */}
      {showBloodBanks && (
        <NearbyBloodBanksModal
          isOpen={showBloodBanks}
          onClose={() => setShowBloodBanks(false)}
          donorLocation={{ lat: 13.7565, lng: 121.0583 }}
          donorBloodType={donorProfile.bloodType as any}
        />
      )}
    </div>
  );
}