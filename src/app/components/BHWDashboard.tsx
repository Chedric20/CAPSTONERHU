import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Users, MapPin, Calendar, Heart, Bell, LogOut, Plus, X, CheckCircle,
  Phone, ClipboardList, Droplets, Home, Send, AlertTriangle, ChevronRight,
  UserCheck, Camera, Search
} from 'lucide-react';
import { mockBHWs, mockDonors, mockBloodDrives, RHU_INFO } from '../utils/mockData';
import { BloodType } from '../types';

const BHW_INFO = mockBHWs[0];

const TABS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'donors', label: 'My Donors', icon: Users },
  { id: 'drives', label: 'Blood Drives', icon: Calendar },
  { id: 'report', label: 'Report Need', icon: Send },
];

export function BHWDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddDonor, setShowAddDonor] = useState(false);
  const [showReportNeed, setShowReportNeed] = useState(false);
  const [newDonor, setNewDonor] = useState({
    name: '', bloodType: '' as BloodType | '', age: '', gender: 'Male', contactNumber: '',
    address: '', occupation: '', weight: '', philhealthId: '',
  });
  const [bloodNeed, setBloodNeed] = useState({ bloodType: '' as BloodType | '', urgency: 'urgent', description: '', patientName: '' });

  const myBarangay = 'Mabini';
  const myDonors = mockDonors.filter(d => d.location.barangay === myBarangay);
  const myDrives = mockBloodDrives.filter(d => d.barangay === myBarangay);
  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const activities = [
    { id: 1, text: 'Submitted donor Juan Santos to RHU registry', time: '2 hours ago', type: 'donor' },
    { id: 2, text: 'Confirmed blood drive venue: Mabini Barangay Hall', time: 'Yesterday', type: 'drive' },
    { id: 3, text: 'Reported blood need: O+ for household #45', time: '2 days ago', type: 'report' },
    { id: 4, text: 'House-to-house donor recruitment: 12 households', time: '3 days ago', type: 'recruitment' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-700 to-green-800 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-full px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5" fill="currentColor" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base font-bold">RedPulse RHU</h1>
                  <span className="hidden sm:block text-xs bg-green-600 px-2 py-0.5 rounded-full text-green-100">BHW Portal</span>
                </div>
                <p className="text-xs text-green-200">Barangay {myBarangay} — {BHW_INFO.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative p-2 hover:bg-green-600 rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full"></span>
              </button>
              <button onClick={() => navigate('/')} className="p-2 hover:bg-green-600 rounded-lg">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
          {/* Desktop tab bar */}
          <div className="hidden sm:flex mt-2 gap-1 overflow-x-auto pb-0.5 scrollbar-hide">
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-white text-green-700 shadow-sm' : 'text-green-100 hover:bg-green-600'}`}>
                  <Icon className="w-3.5 h-3.5" />{tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Bottom Tab Bar — mobile only */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
        <div className="flex items-stretch">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${active ? 'text-green-600' : 'text-gray-400'}`}>
                {active && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-green-500 rounded-full" />}
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 pb-28 sm:pb-6">
        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-5">
            {/* BHW Profile Card */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-xl font-bold text-green-700">{BHW_INFO.name[0]}</div>
                <div className="flex-1">
                  <h2 className="font-bold text-gray-900 text-lg">{BHW_INFO.name}</h2>
                  <p className="text-sm text-gray-600">Barangay Health Worker • Barangay {BHW_INFO.barangay}</p>
                  <p className="text-xs text-gray-400 font-mono">{BHW_INFO.certificationNumber}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">Active</span>
                  <p className="text-xs text-gray-400 mt-1">{BHW_INFO.assignedHouseholds} Households</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-xl font-bold text-green-700">{myDonors.length}</p>
                  <p className="text-xs text-gray-500">Donors in Registry</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-blue-700">{BHW_INFO.donorsReferred}</p>
                  <p className="text-xs text-gray-500">Total Referred</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-orange-600">{myDrives.length}</p>
                  <p className="text-xs text-gray-500">Drives Managed</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => setShowAddDonor(true)} className="bg-green-600 text-white rounded-xl p-4 flex items-center gap-3 hover:bg-green-700 transition-colors shadow-sm">
                <Plus className="w-6 h-6 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-bold text-sm">Refer Donor</p>
                  <p className="text-xs text-green-100">Submit new donor to RHU</p>
                </div>
              </button>
              <button onClick={() => setShowReportNeed(true)} className="bg-red-600 text-white rounded-xl p-4 flex items-center gap-3 hover:bg-red-700 transition-colors shadow-sm">
                <AlertTriangle className="w-6 h-6 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-bold text-sm">Report Blood Need</p>
                  <p className="text-xs text-red-100">Alert RHU of urgent need</p>
                </div>
              </button>
              <button onClick={() => setActiveTab('drives')} className="bg-blue-600 text-white rounded-xl p-4 flex items-center gap-3 hover:bg-blue-700 transition-colors shadow-sm">
                <Calendar className="w-6 h-6 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-bold text-sm">Blood Drive</p>
                  <p className="text-xs text-blue-100">View upcoming drives</p>
                </div>
              </button>
              <Link to="/rhu/dashboard" className="bg-gray-700 text-white rounded-xl p-4 flex items-center gap-3 hover:bg-gray-800 transition-colors shadow-sm">
                <Send className="w-6 h-6 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-bold text-sm">Contact RHU</p>
                  <p className="text-xs text-gray-300">Message RHU staff</p>
                </div>
              </Link>
            </div>

            {/* Upcoming Drive Alert */}
            {myDrives.filter(d => d.status === 'scheduled').length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-bold text-blue-900">Upcoming Blood Drive</p>
                    {myDrives.filter(d => d.status === 'scheduled').map(drive => (
                      <div key={drive.id} className="mt-1">
                        <p className="text-sm text-blue-800 font-semibold">{drive.title}</p>
                        <p className="text-xs text-blue-700">{new Date(drive.scheduledDate).toLocaleDateString('en-PH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • {drive.startTime} – {drive.endTime}</p>
                        <p className="text-xs text-blue-700">{drive.venue} • Target: {drive.targetDonors} donors</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Recent Activity */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {activities.map(act => (
                  <div key={act.id} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${act.type === 'donor' ? 'bg-green-500' : act.type === 'drive' ? 'bg-blue-500' : act.type === 'report' ? 'bg-red-500' : 'bg-purple-500'}`}></div>
                    <div>
                      <p className="text-sm text-gray-800">{act.text}</p>
                      <p className="text-xs text-gray-400">{act.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RHU Contact */}
            <div className="bg-gray-800 rounded-xl p-4 text-white">
              <p className="text-xs text-gray-400 mb-1">Supervising RHU</p>
              <p className="font-bold">{RHU_INFO.name}</p>
              <p className="text-sm text-gray-300">{RHU_INFO.mho} (MHO)</p>
              <div className="flex items-center gap-2 mt-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-sm">{RHU_INFO.contactNumber}</span>
              </div>
            </div>
          </div>
        )}

        {/* MY DONORS TAB */}
        {activeTab === 'donors' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">My Referred Donors</h2>
              <button onClick={() => setShowAddDonor(true)} className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700">
                <Plus className="w-4 h-4" /> Refer Donor
              </button>
            </div>
            <div className="space-y-3">
              {myDonors.map(donor => (
                <div key={donor.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center font-bold text-red-700">{donor.bloodType}</div>
                      <div>
                        <p className="font-bold text-gray-900">{donor.name}</p>
                        <p className="text-xs text-gray-500">{donor.age}y • {donor.gender} • {donor.contactNumber}</p>
                        <p className="text-xs text-gray-400">{donor.donationHistory} donations • {donor.cluster}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${donor.availability ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {donor.availability ? 'Available' : 'Unavailable'}
                      </span>
                      {donor.verified && (
                        <div className="flex items-center gap-1 mt-1 justify-end">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span className="text-xs text-green-600">Verified</span>
                        </div>
                      )}
                    </div>
                  </div>
                  {donor.nextEligibleDate && (
                    <p className="text-xs text-blue-600 mt-2 bg-blue-50 px-3 py-1 rounded-lg">
                      Next eligible: {new Date(donor.nextEligibleDate).toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BLOOD DRIVES TAB */}
        {activeTab === 'drives' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Blood Drives — Barangay {myBarangay}</h2>
            {myDrives.length === 0 ? (
              <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-gray-100">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No drives scheduled for your barangay yet.</p>
                <p className="text-sm text-gray-400 mt-1">Contact RHU to schedule a blood drive.</p>
              </div>
            ) : (
              myDrives.map(drive => (
                <div key={drive.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-900">{drive.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${drive.status === 'scheduled' ? 'bg-blue-100 text-blue-700' : drive.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{drive.status}</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400" />{drive.venue}</div>
                    <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-gray-400" />{new Date(drive.scheduledDate).toLocaleDateString('en-PH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                    <div className="flex items-center gap-2"><Users className="w-4 h-4 text-gray-400" />Target: {drive.targetDonors} donors {drive.actualDonors !== undefined ? `• Actual: ${drive.actualDonors}` : ''}</div>
                  </div>
                  {drive.notes && (
                    <div className="mt-3 p-2 bg-amber-50 rounded-lg border border-amber-100">
                      <p className="text-xs text-amber-700">{drive.notes}</p>
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {drive.bloodTypesNeeded.map(bt => <span key={bt} className="text-xs px-2 py-0.5 bg-red-50 text-red-700 rounded-full">{bt}</span>)}
                  </div>
                  {drive.status === 'scheduled' && (
                    <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-xs text-green-800 font-semibold mb-2">Your Action Items:</p>
                      <ul className="text-xs text-green-700 space-y-1">
                        <li className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Inform households in your assigned area</li>
                        <li className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Confirm venue availability with barangay captain</li>
                        <li className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Coordinate with PRC mobile unit (if applicable)</li>
                        <li className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Recruit target donors from registry</li>
                      </ul>
                    </div>
                  )}
                </div>
              ))
            )}

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-sm font-bold text-blue-900 mb-1">Want to organize a blood drive?</p>
              <p className="text-xs text-blue-700">Contact RHU to schedule a blood donation drive for your barangay. They will coordinate with the Philippine Red Cross for mobile blood collection.</p>
              <a href={`tel:${RHU_INFO.contactNumber}`} className="mt-2 inline-flex items-center gap-1 text-xs text-blue-700 font-semibold hover:underline">
                <Phone className="w-3 h-3" /> {RHU_INFO.contactNumber}
              </a>
            </div>
          </div>
        )}

        {/* REPORT NEED TAB */}
        {activeTab === 'report' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Report Blood Need</h2>
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-red-900">Emergency Blood Need?</p>
                  <p className="text-sm text-red-700">For life-threatening emergencies, call RHU immediately: <strong>{RHU_INFO.contactNumber}</strong></p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Submit Blood Need Report</h3>
              <form onSubmit={e => { e.preventDefault(); alert('Blood need reported to RHU. Staff will respond shortly.'); }} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Patient Name</label>
                  <input type="text" value={bloodNeed.patientName} onChange={e => setBloodNeed({ ...bloodNeed, patientName: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Patient's full name" required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Blood Type Needed</label>
                    <select value={bloodNeed.bloodType} onChange={e => setBloodNeed({ ...bloodNeed, bloodType: e.target.value as BloodType })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" required>
                      <option value="">Select</option>
                      {bloodTypes.map(bt => <option key={bt} value={bt}>{bt}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Urgency</label>
                    <select value={bloodNeed.urgency} onChange={e => setBloodNeed({ ...bloodNeed, urgency: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                      <option value="critical">Critical</option>
                      <option value="urgent">Urgent</option>
                      <option value="moderate">Moderate</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                  <textarea rows={3} value={bloodNeed.description} onChange={e => setBloodNeed({ ...bloodNeed, description: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Describe the situation and location..." required />
                </div>
                <button type="submit" className="w-full py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Report to RHU
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Add Donor Modal */}
      {showAddDonor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><UserCheck className="w-5 h-5 text-green-600" /> Refer New Donor</h2>
              <button onClick={() => setShowAddDonor(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form className="p-5 space-y-4" onSubmit={e => { e.preventDefault(); setShowAddDonor(false); alert('Donor referred to RHU successfully! They will be contacted for screening.'); }}>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                <input type="text" required value={newDonor.name} onChange={e => setNewDonor({ ...newDonor, name: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="First Middle Last" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Blood Type</label>
                  <select value={newDonor.bloodType} onChange={e => setNewDonor({ ...newDonor, bloodType: e.target.value as BloodType })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option value="">Select</option>
                    {bloodTypes.map(bt => <option key={bt} value={bt}>{bt}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Age</label>
                  <input type="number" min="17" max="65" required value={newDonor.age} onChange={e => setNewDonor({ ...newDonor, age: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Gender</label>
                  <select value={newDonor.gender} onChange={e => setNewDonor({ ...newDonor, gender: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Weight (kg)</label>
                  <input type="number" min="50" value={newDonor.weight} onChange={e => setNewDonor({ ...newDonor, weight: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Min. 50 kg" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Contact Number</label>
                  <input type="tel" required value={newDonor.contactNumber} onChange={e => setNewDonor({ ...newDonor, contactNumber: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="09XXXXXXXXX" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Home Address in Barangay {myBarangay}</label>
                <input type="text" required value={newDonor.address} onChange={e => setNewDonor({ ...newDonor, address: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Purok/Street, House No." />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Occupation</label>
                <input type="text" value={newDonor.occupation} onChange={e => setNewDonor({ ...newDonor, occupation: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">PhilHealth ID (optional)</label>
                <input type="text" value={newDonor.philhealthId} onChange={e => setNewDonor({ ...newDonor, philhealthId: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="XXXX-XXXX-XXXX" />
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-xs text-yellow-800 font-semibold mb-1">Eligibility Reminder</p>
                <ul className="text-xs text-yellow-700 space-y-0.5">
                  <li>• Age: 17–65 years old</li>
                  <li>• Weight: At least 50 kg</li>
                  <li>• No fever or illness in the last 14 days</li>
                  <li>• No blood donation in the past 56 days</li>
                  <li>• Not pregnant or breastfeeding</li>
                </ul>
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setShowAddDonor(false)} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700">Submit Referral</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
