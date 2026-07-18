import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Shield, Users, Settings, BarChart3, LogOut, Bell, Home,
  Activity, FileText, Database, Lock, UserCheck, AlertTriangle,
  CheckCircle, Clock, TrendingUp, ChevronRight, Eye, Edit,
  Trash2, Plus, Download, RefreshCw, Server, Heart, HeartPulse,
  Stethoscope, Building2, Key, Globe, Mail, Phone, Calendar, ArrowRight
} from 'lucide-react';
import { mockRHUStaff, mockBHWs, RHU_INFO } from '../utils/mockData';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from 'recharts';

const TABS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'staff', label: 'Staff Accounts', icon: Stethoscope },
  { id: 'residents', label: 'Resident Registry', icon: UserCheck },
  { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
  { id: 'audit', label: 'Audit Logs', icon: Database },
  { id: 'system', label: 'System Settings', icon: Settings },
  { id: 'security', label: 'Security', icon: Lock },
];

// MHO clinical program tiles for quick access
const CLINICAL_PROGRAMS = [
  { label: 'OPD / Consultations', color: 'bg-blue-600', desc: 'Patient records, ICD-10, prescriptions' },
  { label: 'Patient Records', color: 'bg-purple-600', desc: 'Admitted & discharged patients' },
  { label: 'Blood Inventory', color: 'bg-red-600', desc: 'Stock levels, expiry, resupply' },
  { label: 'Donor Registry', color: 'bg-rose-600', desc: 'Donor profiles & availability' },
  { label: 'Blood Drives', color: 'bg-orange-600', desc: 'Schedule & manage drives' },
  { label: 'Immunization (EPI)', color: 'bg-indigo-600', desc: 'Vaccine schedules & coverage' },
  { label: 'Maternal Health', color: 'bg-pink-600', desc: 'Prenatal, FP, postnatal' },
  { label: 'TB-DOTS', color: 'bg-amber-600', desc: 'Case management & adherence' },
  { label: 'Nutrition (OPT+)', color: 'bg-yellow-600', desc: 'SAM/MAM classification' },
  { label: 'Disease Surveillance', color: 'bg-red-700', desc: 'PIDSR notifiable diseases' },
  { label: 'Medicine Inventory', color: 'bg-teal-600', desc: 'Drug stock & expiry' },
  { label: 'DOH Reports', color: 'bg-gray-600', desc: 'FHSIS, PIDSR, NTP submissions' },
];

const MOCK_AUDIT_LOGS = [
  { id: 'AL001', user: 'Dr. Maria C. Santos', role: 'MHO', action: 'Viewed patient record: Ricardo Dimayuga', module: 'Patient Records', timestamp: '2026-06-10 14:32:15', ip: '192.168.1.45', status: 'success' },
  { id: 'AL002', user: 'Midwife Rosario Peralta', role: 'Midwife', action: 'Created maternal health record: Cristina Magpayo', module: 'Maternal Health', timestamp: '2026-06-10 11:15:08', ip: '192.168.1.47', status: 'success' },
  { id: 'AL003', user: 'admin@nasugbu.rhu.gov.ph', role: 'Admin', action: 'Exported FHSIS Monthly Report — May 2026', module: 'DOH Reports', timestamp: '2026-06-10 09:05:44', ip: '192.168.1.10', status: 'success' },
  { id: 'AL004', user: 'unknown@external.com', role: 'Unknown', action: 'Failed login attempt — 3 retries', module: 'Authentication', timestamp: '2026-06-10 08:44:21', ip: '203.177.55.12', status: 'failed' },
  { id: 'AL005', user: 'RN Clara Mendez', role: 'Nurse', action: 'Recorded blood transfusion: Ricardo Dimayuga', module: 'Transfusion Log', timestamp: '2026-06-10 07:58:10', ip: '192.168.1.48', status: 'success' },
  { id: 'AL006', user: 'Dr. Joseph T. Ramos', role: 'Physician', action: 'Issued medical certificate: HC-2026-004', module: 'Health Certificates', timestamp: '2026-06-09 15:22:33', ip: '192.168.1.46', status: 'success' },
  { id: 'AL007', user: 'Ramon Villareal', role: 'Sanitary Inspector', action: 'Submitted inspection report: SI001', module: 'Sanitation', timestamp: '2026-06-09 12:10:05', ip: '192.168.1.50', status: 'success' },
  { id: 'AL008', user: 'Natividad Puno', role: 'BHW', action: 'Updated immunization record: Baby Reyes', module: 'Immunization', timestamp: '2026-06-09 10:45:19', ip: '192.168.1.55', status: 'success' },
];

const MOCK_RESIDENTS = [
  { id: 'RES-001', name: 'Maria Clara Santos', barangay: 'Halang', philhealthNo: 'PH-123456789', registeredDate: '2026-01-15', lastLogin: '2026-06-10', status: 'active' },
  { id: 'RES-002', name: 'Pedro Reyes Jr.', barangay: 'Mabini', philhealthNo: 'PH-234567890', registeredDate: '2026-02-20', lastLogin: '2026-06-08', status: 'active' },
  { id: 'RES-003', name: 'Gloria Santiago', barangay: 'San Jose', philhealthNo: '', registeredDate: '2026-03-05', lastLogin: '2026-05-30', status: 'active' },
  { id: 'RES-004', name: 'Ramon Flores', barangay: 'Poblacion', philhealthNo: 'PH-345678901', registeredDate: '2026-04-12', lastLogin: '2026-04-20', status: 'inactive' },
  { id: 'RES-005', name: 'Corazon dela Cruz', barangay: 'Kumintang Ilaya', philhealthNo: 'PH-456789012', registeredDate: '2026-01-28', lastLogin: '2026-06-09', status: 'active' },
];

const systemMetrics = [
  { month: 'Jan', residents: 12, staff: 6, bhw: 47, consultations: 288 },
  { month: 'Feb', residents: 28, staff: 6, bhw: 47, consultations: 261 },
  { month: 'Mar', residents: 45, staff: 6, bhw: 47, consultations: 312 },
  { month: 'Apr', residents: 67, staff: 6, bhw: 47, consultations: 295 },
  { month: 'May', residents: 89, staff: 6, bhw: 47, consultations: 340 },
  { month: 'Jun', residents: 104, staff: 6, bhw: 47, consultations: 178 },
];

const moduleUsage = [
  { module: 'OPD', sessions: 480 },
  { module: 'Maternal', sessions: 210 },
  { module: 'Immunization', sessions: 185 },
  { module: 'TB-DOTS', sessions: 95 },
  { module: 'Nutrition', sessions: 120 },
  { module: 'FP', sessions: 88 },
  { module: 'Disease', sessions: 145 },
  { module: 'Certs', sessions: 67 },
];

export function RHUAdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotifs, setShowNotifs] = useState(false);

  const adminNotifs = [
    { id: 1, msg: 'Failed login attempt detected from external IP (203.177.55.12)', type: 'alert', time: '2h ago', unread: true },
    { id: 2, msg: "Dr. Ramos' PRC license expires June 30, 2026. Renewal needed.", type: 'warning', time: '1 day ago', unread: true },
    { id: 3, msg: 'FHSIS May 2026 report successfully submitted to CHD IV-A.', type: 'info', time: '5 days ago', unread: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 to-purple-900 text-white shadow-xl sticky top-0 z-40">
        <div className="px-4 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-purple-700 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-200" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base font-bold">MHO / Admin Panel</h1>
                  <span className="hidden sm:block text-xs bg-purple-700 px-2 py-0.5 rounded-full text-purple-200 border border-purple-600">Municipal Health Officer</span>
                </div>
                <p className="text-xs text-purple-300">{RHU_INFO?.name ?? 'Nasugbu RHU'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <button onClick={() => setShowNotifs(!showNotifs)} className="relative p-2 rounded-lg hover:bg-white/10">
                  <Bell className="w-5 h-5" />
                  {adminNotifs.filter(n => n.unread).length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full"></span>
                  )}
                </button>
                {showNotifs && (
                  <div className="absolute right-0 top-10 w-72 max-w-[90vw] bg-white rounded-xl shadow-2xl border border-gray-100 z-50">
                    <div className="p-3 border-b border-gray-100"><p className="font-bold text-gray-900 text-sm">Admin Notifications</p></div>
                    {adminNotifs.map(n => (
                      <div key={n.id} className={`p-3 border-b border-gray-50 ${n.unread ? 'bg-purple-50/60' : ''}`}>
                        <div className="flex items-start gap-2">
                          {n.type === 'alert' ? <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" /> : n.type === 'warning' ? <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" /> : <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />}
                          <p className="text-xs text-gray-800">{n.msg}</p>
                        </div>
                        <p className="text-xs text-gray-400 mt-1 ml-6">{n.time}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <Link to="/rhu/dashboard" className="hidden sm:flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all">
                <Stethoscope className="w-3.5 h-3.5" /> Clinical Dashboard
              </Link>
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
                <div className="w-7 h-7 bg-purple-500 rounded-full flex items-center justify-center">
                  <Shield className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-sm font-semibold hidden sm:block">MHO</span>
              </div>
              <button onClick={() => navigate('/')} className="p-2 rounded-lg hover:bg-white/10">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="hidden sm:flex px-4 gap-1 overflow-x-auto pb-0.5">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg transition-all whitespace-nowrap flex-shrink-0 ${activeTab === tab.id ? 'bg-white text-purple-800' : 'text-purple-200 hover:bg-white/10'}`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>      </header>


      {/* Bottom Tab Bar — mobile only */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
        <div className="flex items-stretch">
              <button key="overview" onClick={() => setActiveTab('overview')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'overview' ? 'text-purple-600' : 'text-gray-400'}`}>
                {activeTab === 'overview' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-purple-500 rounded-full" />}
                <Home className={`w-5 h-5 ${activeTab === 'overview' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Overview</span>
              </button>
              <button key="users" onClick={() => setActiveTab('users')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'users' ? 'text-purple-600' : 'text-gray-400'}`}>
                {activeTab === 'users' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-purple-500 rounded-full" />}
                <Users className={`w-5 h-5 ${activeTab === 'users' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Users</span>
              </button>
              <button key="staff" onClick={() => setActiveTab('staff')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'staff' ? 'text-purple-600' : 'text-gray-400'}`}>
                {activeTab === 'staff' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-purple-500 rounded-full" />}
                <Stethoscope className={`w-5 h-5 ${activeTab === 'staff' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Staff</span>
              </button>
              <button key="residents" onClick={() => setActiveTab('residents')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'residents' ? 'text-purple-600' : 'text-gray-400'}`}>
                {activeTab === 'residents' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-purple-500 rounded-full" />}
                <UserCheck className={`w-5 h-5 ${activeTab === 'residents' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Residents</span>
              </button>
              <button key="reports" onClick={() => setActiveTab('reports')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'reports' ? 'text-purple-600' : 'text-gray-400'}`}>
                {activeTab === 'reports' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-purple-500 rounded-full" />}
                <BarChart3 className={`w-5 h-5 ${activeTab === 'reports' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Reports</span>
              </button>
              <button key="audit" onClick={() => setActiveTab('audit')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'audit' ? 'text-purple-600' : 'text-gray-400'}`}>
                {activeTab === 'audit' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-purple-500 rounded-full" />}
                <Database className={`w-5 h-5 ${activeTab === 'audit' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Audit</span>
              </button>
              <button key="system" onClick={() => setActiveTab('system')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'system' ? 'text-purple-600' : 'text-gray-400'}`}>
                {activeTab === 'system' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-purple-500 rounded-full" />}
                <Settings className={`w-5 h-5 ${activeTab === 'system' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Settings</span>
              </button>
              <button key="security" onClick={() => setActiveTab('security')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'security' ? 'text-purple-600' : 'text-gray-400'}`}>
                {activeTab === 'security' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-purple-500 rounded-full" />}
                <Lock className={`w-5 h-5 ${activeTab === 'security' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Security</span>
              </button>
        </div>
      </nav>


      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-28 sm:pb-6">

        {/* ======== OVERVIEW ======== */}
        {activeTab === 'overview' && (
          <div className="space-y-4 sm:space-y-5">
            {/* Security Alert */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-red-800 text-sm">Security Alert — Suspicious Login Attempt</p>
                <p className="text-sm text-red-700">Failed login from external IP 203.177.55.12 (3 attempts) at 08:44 today. Account temporarily flagged.</p>
              </div>
              <button className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg whitespace-nowrap">Review</button>
            </div>

            {/* System Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Registered Residents', value: 104, sub: '+15 this month', icon: Users, color: 'bg-blue-600' },
                { label: 'Active Staff', value: mockRHUStaff.filter(s => s.status === 'active').length, sub: `of ${mockRHUStaff.length} total`, icon: Stethoscope, color: 'bg-emerald-600' },
                { label: 'Active BHWs', value: mockBHWs.filter(b => b.activeStatus).length, sub: `of ${mockBHWs.length} total`, icon: UserCheck, color: 'bg-teal-600' },
                { label: 'System Uptime', value: '99.8%', sub: 'Last 30 days', icon: Server, color: 'bg-purple-600' },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <div className={`w-9 h-9 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
                      <Icon className="w-4.5 h-4.5 text-white" />
                    </div>
                    <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                    <p className="text-sm font-bold text-gray-700">{stat.label}</p>
                    <p className="text-xs text-gray-400">{stat.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">System Growth (Jan–Jun 2026)</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={systemMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Line key="residents" type="monotone" dataKey="residents" stroke="#3b82f6" strokeWidth={2} name="Residents" />
                    <Line key="consultations" type="monotone" dataKey="consultations" stroke="#10b981" strokeWidth={2} name="Consultations" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Module Usage (Total Sessions)</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={moduleUsage}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="module" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar key="sessions" dataKey="sessions" fill="#8b5cf6" radius={[3,3,0,0]} name="Sessions" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Clinical Programs Access */}
            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-900">Clinical Programs Dashboard</h3>
                  <p className="text-xs text-gray-500 mt-0.5">As MHO, you have full access to all health programs</p>
                </div>
                <Link to="/rhu/dashboard" className="flex items-center gap-1.5 text-sm font-bold text-white bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors">
                  Open Full Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {CLINICAL_PROGRAMS.map((prog, i) => (
                  <Link key={i} to="/rhu/dashboard" className="flex items-start gap-2.5 p-3 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-100 transition-colors group">
                    <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-0.5 ${prog.color}`}></div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-800 leading-tight">{prog.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5 leading-tight hidden sm:block">{prog.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Admin Actions */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Add New Staff Account', icon: Plus, color: 'bg-blue-600', tab: 'staff' },
                    { label: 'View Audit Logs', icon: Database, color: 'bg-slate-600', tab: 'audit' },
                    { label: 'Export System Report', icon: Download, color: 'bg-green-600', tab: 'reports' },
                    { label: 'Manage Permissions', icon: Lock, color: 'bg-purple-600', tab: 'security' },
                    { label: 'System Settings', icon: Settings, color: 'bg-gray-600', tab: 'system' },
                    { label: 'Resident Registry', icon: UserCheck, color: 'bg-teal-600', tab: 'residents' },
                  ].map((a, i) => {
                    const Icon = a.icon;
                    return (
                      <button key={i} onClick={() => setActiveTab(a.tab)} className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors text-left">
                        <div className={`w-8 h-8 ${a.color} rounded-lg flex items-center justify-center flex-shrink-0`}><Icon className="w-4 h-4 text-white" /></div>
                        <span className="text-sm font-semibold text-gray-700">{a.label}</span>
                        <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3">Recent Audit Log</h3>
                <div className="space-y-2">
                  {MOCK_AUDIT_LOGS.slice(0, 5).map(log => (
                    <div key={log.id} className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-gray-50">
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${log.status === 'success' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-800 truncate">{log.user} <span className="font-normal text-gray-500">— {log.action}</span></p>
                        <p className="text-xs text-gray-400">{log.timestamp}</p>
                      </div>
                    </div>
                  ))}
                  <button onClick={() => setActiveTab('audit')} className="text-xs text-purple-600 hover:underline w-full text-center pt-1">View all logs →</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======== USER MANAGEMENT ======== */}
        {activeTab === 'users' && (
          <div className="space-y-4 sm:space-y-5">
            <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Users className="w-5 h-5 text-blue-600" /> User Management</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Total Users', value: 104 + mockRHUStaff.length + mockBHWs.length, color: 'text-blue-600' },
                { label: 'Residents', value: 104, color: 'text-emerald-600' },
                { label: 'Staff', value: mockRHUStaff.length, color: 'text-purple-600' },
                { label: 'BHWs', value: mockBHWs.length, color: 'text-teal-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-gray-900">User Roles & Access Levels</h3>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700">
                  <Plus className="w-4 h-4" /> Add User
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>
                    {['Role', 'Access Level', 'Modules', 'Active Users', 'Actions'].map(h => (
                      <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { role: 'RHU Admin', level: 'Full Access', modules: 'All modules + system settings', count: 1, color: 'bg-purple-100 text-purple-700' },
                      { role: 'Municipal Health Officer', level: 'Clinical + Reports', modules: 'OPD, Maternal, FP, TB, Disease, Reports', count: 1, color: 'bg-blue-100 text-blue-700' },
                      { role: 'Rural Health Physician', level: 'Clinical', modules: 'OPD, Patients, Certificates, Referrals', count: 1, color: 'bg-blue-100 text-blue-700' },
                      { role: 'Midwife', level: 'Maternal/OB', modules: 'Maternal, Immunization, Vital Statistics', count: 1, color: 'bg-pink-100 text-pink-700' },
                      { role: 'Public Health Nurse', level: 'Clinical + Programs', modules: 'OPD, Immunization, Nutrition, Disease', count: 2, color: 'bg-green-100 text-green-700' },
                      { role: 'Sanitary Inspector', level: 'Environmental', modules: 'Sanitation, Certificates', count: 1, color: 'bg-teal-100 text-teal-700' },
                      { role: 'BHW', level: 'Community', modules: 'Immunization, Nutrition (view), BHW Reports', count: mockBHWs.length, color: 'bg-emerald-100 text-emerald-700' },
                      { role: 'Resident', level: 'Self-service', modules: 'Own records, certificates, events (read)', count: 104, color: 'bg-gray-100 text-gray-700' },
                    ].map((r, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-semibold text-gray-900">{r.role}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full font-bold ${r.color}`}>{r.level}</span></td>
                        <td className="px-4 py-3 text-xs text-gray-600 max-w-[200px] truncate">{r.modules}</td>
                        <td className="px-4 py-3 font-bold text-gray-900">{r.count}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <button className="p-1 hover:bg-blue-50 rounded"><Eye className="w-4 h-4 text-blue-600" /></button>
                            <button className="p-1 hover:bg-green-50 rounded"><Edit className="w-4 h-4 text-green-600" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======== STAFF ACCOUNTS ======== */}
        {activeTab === 'staff' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Stethoscope className="w-5 h-5 text-blue-600" /> Staff Accounts</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700">
                <Plus className="w-4 h-4" /> New Account
              </button>
            </div>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-gray-50"><tr>
                  {['ID', 'Name', 'Position', 'License No.', 'PRC Expiry', 'PhilHealth Accr.', 'Status', 'Actions'].map(h => (
                    <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {mockRHUStaff.map(staff => (
                    <tr key={staff.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{staff.id}</td>
                      <td className="px-4 py-3"><p className="font-semibold text-gray-900 whitespace-nowrap">{staff.name}</p><p className="text-xs text-gray-400">{staff.email}</p></td>
                      <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">{staff.position}</td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-600">{staff.licenseNo}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold ${staff.prcExpiry === '2026-06-30' ? 'text-red-600' : 'text-gray-600'}`}>{staff.prcExpiry}</span>
                        {staff.prcExpiry === '2026-06-30' && <span className="ml-1 text-xs text-red-500">⚠ Expiring</span>}
                      </td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${staff.philhealthAccreditation === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{staff.philhealthAccreditation}</span></td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${staff.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{staff.status}</span></td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button className="p-1 hover:bg-blue-50 rounded" title="View"><Eye className="w-4 h-4 text-blue-600" /></button>
                          <button className="p-1 hover:bg-green-50 rounded" title="Edit"><Edit className="w-4 h-4 text-green-600" /></button>
                          <button className="p-1 hover:bg-purple-50 rounded" title="Reset password"><Key className="w-4 h-4 text-purple-600" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ======== RESIDENT REGISTRY ======== */}
        {activeTab === 'residents' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><UserCheck className="w-5 h-5 text-teal-600" /> Resident Registry</h2>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-600 hover:bg-gray-50">
                  <Download className="w-4 h-4" /> Export
                </button>
              </div>
            </div>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-gray-50"><tr>
                  {['ID', 'Name', 'Barangay', 'PhilHealth No.', 'Registered', 'Last Login', 'Status', 'Actions'].map(h => (
                    <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {MOCK_RESIDENTS.map(r => (
                    <tr key={r.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{r.id}</td>
                      <td className="px-3 py-2.5 font-semibold text-gray-900 whitespace-nowrap">{r.name}</td>
                      <td className="px-3 py-2.5 text-gray-600">{r.barangay}</td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-600">{r.philhealthNo || <span className="text-gray-300">—</span>}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{r.registeredDate}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{r.lastLogin}</td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${r.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{r.status}</span></td>
                      <td className="px-4 py-3"><div className="flex gap-1"><button className="p-1 hover:bg-blue-50 rounded"><Eye className="w-4 h-4 text-blue-600" /></button><button className="p-1 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4 text-red-500" /></button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ======== AUDIT LOGS ======== */}
        {activeTab === 'audit' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Database className="w-5 h-5 text-slate-600" /> Audit Logs</h2>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-600 hover:bg-gray-50">
                  <Download className="w-4 h-4" /> Export CSV
                </button>
                <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-600 hover:bg-gray-50">
                  <RefreshCw className="w-4 h-4" /> Refresh
                </button>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-700">Audit logs are retained for <strong>5 years</strong> per DOH IT Security Policy and Data Privacy Act (RA 10173) requirements. All logs are read-only and tamper-evident.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>
                    {['Log ID', 'User', 'Role', 'Action', 'Module', 'Timestamp', 'IP Address', 'Status'].map(h => (
                      <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {MOCK_AUDIT_LOGS.map(log => (
                      <tr key={log.id} className={`hover:bg-gray-50 ${log.status === 'failed' ? 'bg-red-50/50' : ''}`}>
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{log.id}</td>
                        <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap text-xs">{log.user}</td>
                        <td className="px-4 py-3"><span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{log.role}</span></td>
                        <td className="px-4 py-3 text-xs text-gray-700 max-w-[220px] truncate">{log.action}</td>
                        <td className="px-4 py-3 text-xs text-gray-600">{log.module}</td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-500 whitespace-nowrap">{log.timestamp}</td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{log.ip}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-bold ${log.status === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{log.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======== SYSTEM SETTINGS ======== */}
        {activeTab === 'system' && (
          <div className="space-y-4 sm:space-y-5">
            <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Settings className="w-5 h-5 text-gray-600" /> System Settings</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 space-y-3 sm:space-y-4">
                <h3 className="font-bold text-gray-900 flex items-center gap-2"><Building2 className="w-4 h-4 text-blue-600" /> RHU Information</h3>
                {[
                  { label: 'RHU Name', value: RHU_INFO?.name ?? 'Nasugbu RHU I' },
                  { label: 'RHU Code', value: RHU_INFO?.code ?? 'RHU-NSG-001' },
                  { label: 'Municipality', value: `${RHU_INFO?.municipality}, ${RHU_INFO?.province}` },
                  { label: 'Region', value: RHU_INFO?.region ?? 'Region IV-A' },
                  { label: 'Email', value: RHU_INFO?.email ?? 'rhu1@nasugbu.gov.ph' },
                  { label: 'Contact', value: RHU_INFO?.contactNumber ?? '(043) 416-1234' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-gray-500 font-semibold">{item.label}</span>
                    <span className="text-sm text-gray-900 font-medium text-right">{item.value}</span>
                  </div>
                ))}
                <button className="flex items-center gap-2 text-sm text-blue-600 hover:underline font-semibold">
                  <Edit className="w-4 h-4" /> Edit RHU Info
                </button>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Globe className="w-4 h-4 text-green-600" /> Integrations</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'DOH FHSIS Online', status: 'connected', color: 'green' },
                      { name: 'PhilHealth eClaims', status: 'connected', color: 'green' },
                      { name: 'PIDSR Online (RESU)', status: 'connected', color: 'green' },
                      { name: 'NTP-ITIS (TB Program)', status: 'connected', color: 'green' },
                      { name: 'LCRN (Civil Registry)', status: 'pending', color: 'yellow' },
                    ].map((int, i) => (
                      <div key={i} className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm text-gray-700">{int.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${int.color === 'green' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{int.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Server className="w-4 h-4 text-purple-600" /> System Status</h3>
                  {[
                    { label: 'Database', value: 'Healthy', ok: true },
                    { label: 'Storage Used', value: '2.4 GB / 50 GB', ok: true },
                    { label: 'Last Backup', value: '2026-06-10 01:00 AM', ok: true },
                    { label: 'SSL Certificate', value: 'Valid until Jan 2027', ok: true },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                      <span className="text-sm text-gray-500">{s.label}</span>
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${s.ok ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        <span className="text-xs font-semibold text-gray-700">{s.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======== SECURITY ======== */}
        {activeTab === 'security' && (
          <div className="space-y-4 sm:space-y-5">
            <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Lock className="w-5 h-5 text-red-600" /> Security & Access Control</h2>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                { label: 'Failed Logins (24h)', value: 3, sub: '1 external IP flagged', color: 'text-red-600', bg: 'bg-red-50 border-red-200' },
                { label: 'Active Sessions', value: 4, sub: 'Staff online now', color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
                { label: 'Locked Accounts', value: 0, sub: 'All clear', color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
              ].map((s, i) => (
                <div key={i} className={`rounded-xl border p-4 ${s.bg}`}>
                  <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
                  <p className="font-bold text-gray-800 text-sm mt-1">{s.label}</p>
                  <p className="text-xs text-gray-500">{s.sub}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Security Policies</h3>
              <div className="space-y-3">
                {[
                  { policy: 'Password Complexity', status: 'Enforced', detail: 'Min 8 chars, upper/lower/number/symbol required' },
                  { policy: 'MFA for Admin', status: 'Enabled', detail: 'TOTP or SMS required for all admin logins' },
                  { policy: 'Session Timeout', status: 'Active', detail: 'Auto-logout after 30 minutes of inactivity' },
                  { policy: 'Login Attempt Limit', status: 'Enforced', detail: 'Account locked after 5 failed attempts (15 min)' },
                  { policy: 'reCAPTCHA', status: 'Active', detail: 'Google reCAPTCHA on all login forms' },
                  { policy: 'Data Encryption', status: 'Active', detail: 'AES-256 at rest, TLS 1.3 in transit' },
                  { policy: 'Audit Logging', status: 'Enabled', detail: 'All data access and changes are logged' },
                  { policy: 'IP Allowlist (Admin)', status: 'Pending', detail: 'Restrict admin access to RHU LAN IPs only' },
                ].map((p, i) => (
                  <div key={i} className="flex items-start justify-between gap-3 py-2.5 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-bold text-gray-900">{p.policy}</p>
                      <p className="text-xs text-gray-500">{p.detail}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-bold flex-shrink-0 ${p.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{p.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======== REPORTS ======== */}
        {activeTab === 'reports' && (
          <div className="space-y-4 sm:space-y-5">
            <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-purple-600" /> System Reports & Analytics</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">System Usage Trend</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={systemMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area key="residents" type="monotone" dataKey="residents" stroke="#8b5cf6" fill="#ede9fe" name="Residents" />
                    <Area key="consultations" type="monotone" dataKey="consultations" stroke="#10b981" fill="#d1fae5" name="Consultations" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Module Activity</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={moduleUsage} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} />
                    <YAxis dataKey="module" type="category" tick={{ fontSize: 10 }} width={60} />
                    <Tooltip />
                    <Bar key="sessions" dataKey="sessions" fill="#8b5cf6" radius={[0,3,3,0]} name="Sessions" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Available Reports</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  { title: 'User Activity Report', desc: 'Logins, sessions, module access per user', period: 'Monthly' },
                  { title: 'System Usage Summary', desc: 'Transaction counts per module', period: 'Monthly/Quarterly' },
                  { title: 'Security Audit Report', desc: 'Failed logins, access violations, flagged IPs', period: 'Weekly' },
                  { title: 'Staff Performance Report', desc: 'Consultations, certificates, referrals per staff', period: 'Monthly' },
                  { title: 'Resident Enrollment Report', desc: 'New registrations, active users, barangay breakdown', period: 'Monthly' },
                  { title: 'DOH Compliance Summary', desc: 'FHSIS, PIDSR, NTP submission status', period: 'Quarterly' },
                ].map((r, i) => (
                  <div key={i} className="flex items-start justify-between gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{r.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
                      <span className="text-xs text-purple-600 font-semibold mt-1 inline-block">{r.period}</span>
                    </div>
                    <button className="flex items-center gap-1 text-xs text-blue-600 hover:underline font-semibold flex-shrink-0">
                      <Download className="w-3.5 h-3.5" /> Export
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
