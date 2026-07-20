import { useState } from 'react';
import type React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Stethoscope, Droplets, Users, Calendar, FileText, TrendingUp, Bell, LogOut, Settings,
  Search, Plus, X, AlertTriangle, CheckCircle, Clock, ArrowUpRight, ChevronRight,
  Heart, MapPin, Phone, Mail, Activity, BarChart3, Package, Syringe, ClipboardList,
  Shield, Send, Printer, Download, RefreshCw, Filter, Eye, Edit, Trash2,
  Building2, ExternalLink, ArrowRight, Star, UserCheck, Home, Baby, Pill,
  FlaskConical, ShieldAlert, Leaf, TreeDeciduous, FileCheck, Thermometer,
  TestTube, BookOpen, AlertCircle, ChevronDown, ChevronUp, Microscope,
  HeartPulse, Clipboard, Beaker, Scale
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line
} from 'recharts';
import {
  mockDonors, mockBloodRequests, mockRHUInventory, mockBloodDrives,
  mockPatients, mockTransfusions, mockReferrals, mockBHWs, mockDOHReports, mockRHUStaff,
  mockDemandForecast, RHU_INFO,
  mockOPDConsultations, mockImmunizations, mockMaternalCases, mockFPClients,
  mockTBCases, mockNutritionCases, mockDiseaseReports, mockVitalRecords,
  mockMedicineInventory, mockHealthCertificates, mockSanitationInspections
} from '../utils/mockData';
import { BloodType, UrgencyLevel } from '../types';

const TABS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'opd', label: 'OPD / Consultations', icon: Stethoscope },
  { id: 'patients', label: 'Patient Records', icon: ClipboardList },
  { id: 'blood_inventory', label: 'Blood Inventory', icon: Droplets },
  { id: 'donors', label: 'Donor Registry', icon: Users },
  { id: 'requests', label: 'Blood Requests', icon: Activity },
  { id: 'drives', label: 'Blood Drives', icon: Calendar },
  { id: 'transfusions', label: 'Transfusion Log', icon: Syringe },
  { id: 'referrals', label: 'Referrals', icon: Send },
  { id: 'immunization', label: 'Immunization', icon: TestTube },
  { id: 'maternal', label: 'Maternal Health', icon: Baby },
  { id: 'fp', label: 'Family Planning', icon: Heart },
  { id: 'tb_dots', label: 'TB-DOTS', icon: Microscope },
  { id: 'nutrition', label: 'Nutrition', icon: Scale },
  { id: 'disease', label: 'Disease Surveillance', icon: ShieldAlert },
  { id: 'vital', label: 'Vital Statistics', icon: FileText },
  { id: 'medicine', label: 'Medicine Inventory', icon: Pill },
  { id: 'sanitation', label: 'Sanitation', icon: Shield },
  { id: 'certificates', label: 'Health Certificates', icon: FileCheck },
  { id: 'bhw', label: 'BHW Management', icon: UserCheck },
  { id: 'staff', label: 'Staff', icon: Stethoscope },
  { id: 'reports', label: 'DOH Reports', icon: BarChart3 },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
];

const urgencyColors: Record<UrgencyLevel, string> = {
  critical: 'bg-red-100 text-red-700 border-red-200',
  urgent: 'bg-orange-100 text-orange-700 border-orange-200',
  moderate: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  scheduled: 'bg-green-100 text-green-700 border-green-200',
};
const stockColors: Record<string, string> = {
  critical: 'text-red-600 bg-red-50 border-red-200',
  low: 'text-orange-600 bg-orange-50 border-orange-200',
  adequate: 'text-yellow-600 bg-yellow-50 border-yellow-200',
  good: 'text-green-600 bg-green-50 border-green-200',
};
const PIE_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6'];

export function RHUDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [showNewDrive, setShowNewDrive] = useState(false);
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedOPD, setExpandedOPD] = useState<string | null>(null);
  const [expandedImmunization, setExpandedImmunization] = useState<string | null>(null);
  const [expandedTB, setExpandedTB] = useState<string | null>(null);
  const [newRequest, setNewRequest] = useState({ bloodType: '' as BloodType | '', quantity: 1, urgency: 'urgent' as UrgencyLevel, patientInfo: '', patientId: '' });
  const [newDrive, setNewDrive] = useState({ title: '', barangay: '', venue: '', date: '', startTime: '', endTime: '', targetDonors: 30, coordinator: '', contact: '' });
  const [newReferral, setNewReferral] = useState({ patientId: '', referredTo: '', reason: '', urgency: 'urgent' as UrgencyLevel, unitsNeeded: 1 });

  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const notifications = [
    { id: 1, title: 'Critical Stock Alert', message: 'Metformin & Folic Acid critically low', time: '5 min ago', unread: true, type: 'critical' },
    { id: 2, title: 'Dengue Cluster Alert', message: '4 dengue cases in Halang & Mabini this week', time: '1 hour ago', unread: true, type: 'critical' },
    { id: 3, title: 'Overdue Immunization', message: '3 children with overdue vaccines', time: '2 hours ago', unread: true, type: 'warning' },
    { id: 4, title: 'High-Risk Prenatal', message: 'Florencia Ramos — HBsAg reactive, needs referral', time: '3 hours ago', unread: true, type: 'critical' },
    { id: 5, title: 'Blood Drive Confirmed', message: 'Barangay Mabini drive confirmed for June 15', time: '1 day ago', unread: false, type: 'info' },
    { id: 6, title: 'DOH Report Due', message: 'Monthly June report due in 5 days', time: '1 day ago', unread: false, type: 'warning' },
  ];

  const totalInventory = mockRHUInventory.reduce((sum, inv) => sum + inv.units, 0);
  const criticalStock = mockRHUInventory.filter(inv => inv.status === 'critical').length;
  const criticalMeds = mockMedicineInventory.filter(m => m.status === 'critical').length;
  const lowMeds = mockMedicineInventory.filter(m => m.status === 'low').length;
  const pendingRequests = mockBloodRequests.filter(r => r.status === 'pending' || r.status === 'matching').length;
  const activeDonors = mockDonors.filter(d => d.availability).length;
  const overdueVaccines = mockImmunizations.filter(i => i.status === 'overdue').length;
  const dueVaccines = mockImmunizations.filter(i => i.status === 'due').length;
  const activeTB = mockTBCases.filter(t => t.outcome === 'on_treatment').length;
  const samCases = mockNutritionCases.filter(n => n.classification === 'SAM').length;
  const mamCases = mockNutritionCases.filter(n => n.classification === 'MAM').length;
  const dengueCases = mockDiseaseReports.find(d => d.disease === 'Dengue Fever')?.cases || 0;
  const highRiskMom = mockMaternalCases.filter(m => m.riskLevel === 'high').length;
  const todayOPD = mockOPDConsultations.filter(c => c.date === '2026-06-10').length;

  const filteredDonors = mockDonors.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.bloodType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const weeklyOPDData = [
    { day: 'Mon', consultations: 24, referred: 2 },
    { day: 'Tue', consultations: 31, referred: 3 },
    { day: 'Wed', consultations: 18, referred: 1 },
    { day: 'Thu', consultations: 27, referred: 4 },
    { day: 'Fri', consultations: 35, referred: 2 },
    { day: 'Sat', consultations: 15, referred: 1 },
    { day: 'Sun', consultations: 8, referred: 0 },
  ];

  const diagnosisData = [
    { name: 'Hypertension', value: 28 },
    { name: 'Respiratory', value: 22 },
    { name: 'Diabetes', value: 15 },
    { name: 'GI Disorders', value: 12 },
    { name: 'Skin Conditions', value: 9 },
    { name: 'Others', value: 14 },
  ];

  const monthlyBloodData = [
    { month: 'Jan', donations: 112, transfusions: 38, referrals: 7 },
    { month: 'Feb', donations: 98, transfusions: 32, referrals: 5 },
    { month: 'Mar', donations: 135, transfusions: 45, referrals: 10 },
    { month: 'Apr', donations: 125, transfusions: 38, referrals: 6 },
    { month: 'May', donations: 145, transfusions: 42, referrals: 8 },
    { month: 'Jun', donations: 62, transfusions: 18, referrals: 3 },
  ];

  const inventoryPieData = mockRHUInventory.map(inv => ({ name: inv.bloodType, value: inv.units }));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* MARKER-MAKE-KIT-INVOKED */}

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-xl sticky top-0 z-40">
        <div className="px-4 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <HeartPulse className="w-6 h-6 text-red-300" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg font-bold tracking-tight">RedPulse RHU</h1>
                  <span className="hidden sm:block text-xs bg-blue-600 px-2 py-0.5 rounded-full text-blue-100 border border-blue-500">Integrated Health System</span>
                </div>
                <p className="text-xs text-blue-200">{RHU_INFO.name} — {RHU_INFO.code} | {RHU_INFO.municipality}, {RHU_INFO.province}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden lg:flex flex-col items-end mr-1">
                <span className="text-sm font-semibold">Dr. Maria C. Santos</span>
                <span className="text-xs text-blue-200">Municipal Health Officer</span>
              </div>
              <div className="relative">
                <button className="relative p-2 hover:bg-blue-600 rounded-lg transition-colors" onClick={() => setShowNotifications(!showNotifications)}>
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-400 rounded-full border border-blue-700 animate-pulse"></span>
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-72 max-w-[90vw] bg-white rounded-xl shadow-2xl border border-gray-200 z-50 text-gray-900">
                    <div className="p-4 border-b flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-gray-900">Notifications</h3>
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-semibold">{notifications.filter(n => n.unread).length} new</span>
                      <button onClick={() => setShowNotifications(false)}><X className="w-4 h-4 text-gray-400" /></button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map(n => (
                        <div key={n.id} className={`p-3 border-b hover:bg-gray-50 ${n.unread ? 'bg-blue-50/50' : ''}`}>
                          <div className="flex items-start gap-2">
                            <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${n.type === 'critical' ? 'bg-red-500' : n.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'}`}></div>
                            <div>
                              <p className="text-sm font-semibold text-gray-900">{n.title}</p>
                              <p className="text-xs text-gray-600">{n.message}</p>
                              <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <button onClick={() => navigate('/rhu/admin/dashboard')} className="hidden sm:flex items-center gap-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-lg transition-all" title="Admin Panel">
                <Shield className="w-3.5 h-3.5" /> Admin Panel
              </button>
              <button onClick={() => navigate('/')} className="p-2 hover:bg-blue-600 rounded-lg transition-colors" title="Logout">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mt-3 flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
                    activeTab === tab.id ? 'bg-white text-blue-700 shadow-sm' : 'text-blue-100 hover:bg-blue-600'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Bottom Tab Bar — mobile only (top 5 most-used tabs) */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
        <div className="flex items-stretch">
          {([
            { id: 'overview', label: 'Overview', Icon: Home },
            { id: 'opd', label: 'OPD', Icon: Stethoscope },
            { id: 'patients', label: 'Patients', Icon: ClipboardList },
            { id: 'disease', label: 'Disease', Icon: ShieldAlert },
            { id: 'analytics', label: 'Analytics', Icon: TrendingUp },
          ] as { id: string; label: string; Icon: React.ElementType }[]).map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === id ? 'text-blue-600' : 'text-gray-400'}`}>
              {activeTab === id && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-blue-500 rounded-full" />}
              <Icon className={`w-5 h-5 ${activeTab === id ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
              <span className="text-[10px] font-semibold leading-none mt-0.5">{label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="px-4 sm:px-6 py-5 pb-28 sm:pb-5">

        {/* ==================== OVERVIEW TAB ==================== */}
        {activeTab === 'overview' && (
          <div className="space-y-4 sm:space-y-5">
            {/* Alert Banner */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-bold text-red-800">Active Alerts ({notifications.filter(n => n.type === 'critical').length})</p>
                <p className="text-sm text-red-700">Dengue cluster in Halang/Mabini • {criticalMeds + lowMeds} medicine items need resupply • {highRiskMom} high-risk pregnant patients</p>
              </div>
              <button className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 whitespace-nowrap">View All</button>
            </div>

            {/* Primary KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: "Today's OPD", value: todayOPD, sub: 'consultations', icon: Stethoscope, color: 'bg-blue-600', tab: 'opd' },
                { label: 'Blood Units', value: totalInventory, sub: `${criticalStock} types critical`, icon: Droplets, color: 'bg-red-600', tab: 'blood_inventory' },
                { label: 'Active TB Cases', value: activeTB, sub: 'on treatment', icon: Microscope, color: 'bg-orange-500', tab: 'tb_dots' },
                { label: 'Malnourished', value: samCases + mamCases, sub: `${samCases} SAM / ${mamCases} MAM`, icon: Scale, color: 'bg-yellow-500', tab: 'nutrition' },
                { label: 'Dengue Cases', value: dengueCases, sub: 'This week', icon: ShieldAlert, color: 'bg-purple-600', tab: 'disease' },
                { label: 'Medicine Alerts', value: criticalMeds + lowMeds, sub: `${criticalMeds} critical`, icon: Pill, color: 'bg-teal-600', tab: 'medicine' },
              ].map((kpi, i) => {
                const Icon = kpi.icon;
                return (
                  <button key={i} onClick={() => setActiveTab(kpi.tab)} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all text-left">
                    <div className={`w-8 h-8 ${kpi.color} rounded-lg flex items-center justify-center mb-2`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-2xl font-black text-gray-900">{kpi.value}</p>
                    <p className="text-xs font-bold text-gray-700">{kpi.label}</p>
                    <p className="text-xs text-gray-400">{kpi.sub}</p>
                  </button>
                );
              })}
            </div>

            {/* Secondary KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {[
                { label: 'Total Donors', value: mockDonors.length, sub: `${activeDonors} available`, tab: 'donors', color: 'text-blue-600' },
                { label: 'Active Patients', value: mockPatients.filter(p => p.status === 'admitted').length, sub: 'Admitted', tab: 'patients', color: 'text-purple-600' },
                { label: 'Prenatal Cases', value: mockMaternalCases.filter(m => m.status === 'active_prenatal').length, sub: `${highRiskMom} high-risk`, tab: 'maternal', color: 'text-pink-600' },
                { label: 'FP Clients', value: mockFPClients.length, sub: 'Active acceptors', tab: 'fp', color: 'text-rose-600' },
                { label: 'Overdue Vaccines', value: overdueVaccines + dueVaccines, sub: 'Need visit', tab: 'immunization', color: 'text-orange-600' },
                { label: 'Blood Drives', value: mockBloodDrives.filter(d => d.status === 'scheduled').length, sub: 'Scheduled', tab: 'drives', color: 'text-green-600' },
                { label: 'Referrals', value: mockReferrals.filter(r => r.status === 'pending').length, sub: 'Pending', tab: 'referrals', color: 'text-indigo-600' },
                { label: 'Active BHWs', value: mockBHWs.filter(b => b.activeStatus).length, sub: `of ${mockBHWs.length}`, tab: 'bhw', color: 'text-teal-600' },
              ].map((kpi, i) => (
                <button key={i} onClick={() => setActiveTab(kpi.tab)} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 hover:shadow-md text-center transition-all">
                  <p className={`text-xl font-black ${kpi.color}`}>{kpi.value}</p>
                  <p className="text-xs font-bold text-gray-700 leading-tight">{kpi.label}</p>
                  <p className="text-xs text-gray-400">{kpi.sub}</p>
                </button>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><BarChart3 className="w-4 h-4 text-blue-600" /> Weekly OPD Consultations</h3>
                <ResponsiveContainer width="100%" height={170}>
                  <BarChart data={weeklyOPDData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar key="consultations" dataKey="consultations" fill="#3b82f6" name="Consultations" radius={[3,3,0,0]} />
                    <Bar key="referred" dataKey="referred" fill="#f97316" name="Referred" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Activity className="w-4 h-4 text-red-600" /> Top Diagnoses (June 2026)</h3>
                <ResponsiveContainer width="100%" height={170}>
                  <PieChart>
                    <Pie data={diagnosisData} cx="50%" cy="50%" outerRadius={60} dataKey="value" label={({ name, value }) => `${name}: ${value}%`} labelLine={false} fontSize={9}>
                      {diagnosisData.map((_, idx) => <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick Actions + Events + Alerts */}
            <div className="grid md:grid-cols-3 gap-4">
              {/* Quick Actions */}
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  {[
                    { label: 'New OPD Consultation', icon: Stethoscope, color: 'bg-blue-600', action: () => setActiveTab('opd') },
                    { label: 'Record Immunization', icon: TestTube, color: 'bg-indigo-600', action: () => setActiveTab('immunization') },
                    { label: 'Prenatal Check-up', icon: Baby, color: 'bg-pink-500', action: () => setActiveTab('maternal') },
                    { label: 'Issue Health Certificate', icon: FileCheck, color: 'bg-green-600', action: () => setActiveTab('certificates') },
                    { label: 'Create Referral', icon: Send, color: 'bg-purple-600', action: () => setShowReferralModal(true) },
                    { label: 'PIDSR Report', icon: ShieldAlert, color: 'bg-orange-600', action: () => setActiveTab('disease') },
                    { label: 'Nutrition Assessment', icon: Scale, color: 'bg-yellow-500', action: () => setActiveTab('nutrition') },
                    { label: 'TB-DOTS Entry', icon: Microscope, color: 'bg-red-600', action: () => setActiveTab('tb_dots') },
                  ].map((action, i) => {
                    const Icon = action.icon;
                    return (
                      <button key={i} onClick={action.action} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left">
                        <div className={`w-7 h-7 ${action.color} rounded-lg flex items-center justify-center flex-shrink-0`}><Icon className="w-3.5 h-3.5 text-white" /></div>
                        <span className="text-xs font-semibold text-gray-700">{action.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-gray-400 ml-auto" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Upcoming Events & Activities — all RHU programs */}
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2"><Calendar className="w-4 h-4 text-blue-600" /> Upcoming Events</h3>
                  <span className="text-xs text-gray-400">June 2026</span>
                </div>
                <div className="space-y-2.5">
                  {[
                    { date: 'Jun 10', label: 'OPD — Regular Clinic', detail: 'Mon–Fri, 8AM–5PM', type: 'opd', color: 'bg-blue-500', tab: 'opd' },
                    { date: 'Jun 10', label: 'Maribel Quisumbing — Prenatal', detail: '36 wks AOG · Gestational HPN', type: 'maternal', color: 'bg-pink-500', tab: 'maternal' },
                    { date: 'Jun 11', label: 'Florencia Ramos — Prenatal', detail: 'Referral: Batangas Prov. Hospital', type: 'referral', color: 'bg-purple-500', tab: 'referrals' },
                    { date: 'Jun 12', label: 'Dengue Case Investigation', detail: 'Halang/Mabini cluster · Fogging', type: 'disease', color: 'bg-red-500', tab: 'disease' },
                    { date: 'Jun 15', label: 'Baby Buenaventura — Immunization', detail: 'DPT-HepB-Hib due (overdue)', type: 'immunization', color: 'bg-indigo-500', tab: 'immunization' },
                    { date: 'Jun 15', label: 'TB-DOTS Drug Collection', detail: 'Ernesto Valdez & Danilo Espiritu', type: 'tb', color: 'bg-orange-500', tab: 'tb_dots' },
                    { date: 'Jun 15', label: 'Nutrition Follow-up', detail: 'Angelo Lim & Jayson Mendoza (SAM)', type: 'nutrition', color: 'bg-yellow-500', tab: 'nutrition' },
                    { date: 'Jun 17', label: 'Cristina Magpayo — Prenatal', detail: '28 wks AOG · Next check-up', type: 'maternal', color: 'bg-pink-500', tab: 'maternal' },
                    { date: 'Jun 20', label: 'Blood Drive — City Hall', detail: 'Target: 50 units · 38 registered', type: 'blood', color: 'bg-red-600', tab: 'drives' },
                    { date: 'Jun 21', label: 'San Jose Barbershop Re-inspection', detail: 'Sanitation follow-up visit', type: 'sanitation', color: 'bg-teal-500', tab: 'sanitation' },
                    { date: 'Jun 22', label: 'Mabini Carinderia Re-inspection', detail: 'Failed prior inspection', type: 'sanitation', color: 'bg-teal-500', tab: 'sanitation' },
                    { date: 'Jun 28', label: 'FP Supply — Loida Manalo', detail: 'Injectable DMPA (overdue)', type: 'fp', color: 'bg-rose-500', tab: 'fp' },
                    { date: 'Jul 5', label: 'FHSIS Monthly Report Due', detail: 'Submit to CHD IV-A', type: 'report', color: 'bg-gray-500', tab: 'reports' },
                    { date: 'Jul 15', label: 'Blood Drive — BatStateU', detail: 'Target: 80 units', type: 'blood', color: 'bg-red-600', tab: 'drives' },
                  ].map((ev, i) => (
                    <button key={i} onClick={() => setActiveTab(ev.tab)} className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-gray-50 transition-colors text-left">
                      <div className={`w-1.5 h-1.5 rounded-full ${ev.color} mt-1.5 flex-shrink-0`}></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-gray-400 font-mono whitespace-nowrap">{ev.date}</span>
                          <span className="text-xs font-bold text-gray-800 truncate">{ev.label}</span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">{ev.detail}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Today's OPD + Health Alerts */}
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-gray-900">Today's OPD</h3>
                    <button onClick={() => setActiveTab('opd')} className="text-xs text-blue-600 hover:underline">View all</button>
                  </div>
                  <div className="space-y-2">
                    {mockOPDConsultations.filter(c => c.date === '2026-06-10').slice(0, 4).map(c => (
                      <div key={c.id} className="flex items-start gap-2.5 p-2 rounded-lg border border-gray-100">
                        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${c.disposition === 'referred' ? 'bg-orange-500' : 'bg-green-500'}`}></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-gray-900 truncate">{c.patientName}</p>
                          <p className="text-xs text-gray-500 truncate">{c.diagnosis}</p>
                        </div>
                        <span className={`text-xs px-1.5 py-0.5 rounded font-semibold flex-shrink-0 ${c.disposition === 'referred' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{c.disposition}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3">Health Alerts</h3>
                  <div className="space-y-2">
                    {[
                      { label: 'Dengue Cluster (Wk 23)', value: `${dengueCases} cases`, color: 'red', tab: 'disease' },
                      { label: 'Overdue Immunization', value: `${overdueVaccines} children`, color: 'orange', tab: 'immunization' },
                      { label: 'High-Risk Prenatal', value: `${highRiskMom} mothers`, color: 'pink', tab: 'maternal' },
                      { label: 'SAM/MAM Nutrition', value: `${samCases + mamCases} children`, color: 'yellow', tab: 'nutrition' },
                      { label: 'Medicine Critical', value: `${criticalMeds} items`, color: 'red', tab: 'medicine' },
                      { label: 'FP Overdue Supply', value: '1 client', color: 'rose', tab: 'fp' },
                    ].map((alert, i) => (
                      <button key={i} onClick={() => setActiveTab(alert.tab)} className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${alert.color === 'red' ? 'bg-red-500' : alert.color === 'orange' ? 'bg-orange-500' : alert.color === 'yellow' ? 'bg-yellow-500' : alert.color === 'pink' ? 'bg-pink-500' : 'bg-rose-500'}`}></div>
                          <span className="text-xs font-semibold text-gray-700">{alert.label}</span>
                        </div>
                        <span className={`text-xs font-bold ${alert.color === 'red' ? 'text-red-600' : alert.color === 'orange' ? 'text-orange-600' : alert.color === 'yellow' ? 'text-yellow-600' : 'text-pink-600'}`}>{alert.value}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RHU Info Bar */}
            <div className="bg-blue-800 rounded-xl p-4 text-white">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div><p className="text-blue-200 text-xs">Municipality</p><p className="font-semibold text-sm">{RHU_INFO.municipality}, {RHU_INFO.province}</p></div>
                <div><p className="text-blue-200 text-xs">Population Served</p><p className="font-semibold text-sm">{RHU_INFO.totalPopulation.toLocaleString()}</p></div>
                <div><p className="text-blue-200 text-xs">Total Barangays</p><p className="font-semibold text-sm">{RHU_INFO.catchmentBarangays.length} barangays</p></div>
                <div><p className="text-blue-200 text-xs">Municipal Health Officer</p><p className="font-semibold text-sm">{RHU_INFO.chiefMHO}</p></div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== OPD CONSULTATIONS TAB ==================== */}
        {activeTab === 'opd' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Stethoscope className="w-5 h-5 text-blue-600" /> OPD / Consultation Log</h2>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700">
                  <Plus className="w-4 h-4" /> New Consultation
                </button>
                <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-600 hover:bg-gray-50">
                  <Download className="w-4 h-4" /> Export
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Today's Consultations", value: todayOPD, color: 'blue' },
                { label: 'Referred Out', value: mockOPDConsultations.filter(c => c.disposition === 'referred').length, color: 'orange' },
                { label: 'PhilHealth Charged', value: mockOPDConsultations.filter(c => c.philhealthCharged).length, color: 'green' },
                { label: 'Total This Week', value: mockOPDConsultations.length, color: 'purple' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'blue' ? 'text-blue-600' : s.color === 'orange' ? 'text-orange-600' : s.color === 'green' ? 'text-green-600' : 'text-purple-600'}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-600 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {mockOPDConsultations.map(c => (
                <div key={c.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <button
                    onClick={() => setExpandedOPD(expandedOPD === c.id ? null : c.id)}
                    className="w-full flex items-start justify-between gap-3 p-4"
                  >
                    <div className="flex items-start gap-3 flex-1 min-w-0 text-left">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-700 font-bold text-xs">{c.patientName.split(' ').map(n => n[0]).join('').slice(0, 2)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{c.id}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${c.disposition === 'referred' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{c.disposition}</span>
                          {c.philhealthCharged && <span className="text-xs bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-semibold">PhilHealth</span>}
                        </div>
                        <p className="font-bold text-gray-900 mt-1">{c.patientName} <span className="font-normal text-gray-500 text-sm">• {c.age}y {c.gender}</span></p>
                        <p className="text-sm text-gray-700 mt-0.5">{c.diagnosis}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{c.barangay} • {c.physician} • {c.date}</p>
                      </div>
                    </div>
                    {expandedOPD === c.id ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />}
                  </button>
                  {expandedOPD === c.id && (
                    <div className="border-t border-gray-100 p-4 bg-gray-50 rounded-b-xl">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Vital Signs</p>
                          <div className="space-y-1 text-sm">
                            <p><span className="text-gray-500">BP:</span> <strong>{c.vitals.bp}</strong></p>
                            <p><span className="text-gray-500">Temp:</span> <strong>{c.vitals.temp}°C</strong></p>
                            <p><span className="text-gray-500">Weight:</span> <strong>{c.vitals.weight}</strong></p>
                            <p><span className="text-gray-500">RR:</span> <strong>{c.vitals.rr} cpm</strong></p>
                            <p><span className="text-gray-500">HR:</span> <strong>{c.vitals.hr} bpm</strong></p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Chief Complaint</p>
                          <p className="text-sm text-gray-700">{c.chiefComplaint}</p>
                          <p className="text-xs font-bold text-gray-500 uppercase mb-2 mt-3">ICD-10 Code</p>
                          <span className="text-xs font-mono bg-blue-100 text-blue-800 px-2 py-0.5 rounded">{c.icd10}</span>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Medications Prescribed</p>
                          <div className="flex flex-wrap gap-1">
                            {c.medications.map((med, idx) => (
                              <span key={idx} className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{med}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200">
                        <button className="text-xs text-blue-600 hover:underline font-semibold flex items-center gap-1"><Eye className="w-3 h-3" /> View Full Record</button>
                        <button className="text-xs text-green-600 hover:underline font-semibold flex items-center gap-1"><Printer className="w-3 h-3" /> Print Prescription</button>
                        {c.disposition === 'referred' && <button className="text-xs text-purple-600 hover:underline font-semibold flex items-center gap-1"><Send className="w-3 h-3" /> View Referral</button>}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== PATIENT RECORDS TAB ==================== */}
        {activeTab === 'patients' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><ClipboardList className="w-5 h-5 text-purple-600" /> Patient Records</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700">
                <Plus className="w-4 h-4" /> Admit Patient
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['admitted', 'outpatient', 'discharged', 'referred'].map(status => (
                <div key={status} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className="text-2xl font-black text-gray-900">{mockPatients.filter(p => p.status === status).length}</p>
                  <p className="text-xs text-gray-600 font-semibold capitalize mt-0.5">{status}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50">
                    <tr>{['Patient ID', 'Name', 'Age/Sex', 'Blood Type', 'Barangay', 'Diagnosis', 'Admission', 'PhilHealth', 'Status', 'Actions'].map(h => (
                      <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}</tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockPatients.map(patient => (
                      <tr key={patient.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{patient.id}</td>
                        <td className="px-4 py-3"><p className="font-semibold text-gray-900 whitespace-nowrap">{patient.name}</p>{patient.philhealthNo && <p className="text-xs text-gray-400">PhilHealth: {patient.philhealthNo}</p>}</td>
                        <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{patient.age}y / {patient.gender}</td>
                        <td className="px-4 py-3"><span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">{patient.bloodType}</span></td>
                        <td className="px-3 py-2.5 text-gray-600">{patient.barangay}</td>
                        <td className="px-4 py-3 text-gray-700 max-w-[150px] truncate">{patient.diagnosis || '—'}</td>
                        <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{patient.admissionDate ? new Date(patient.admissionDate).toLocaleDateString('en-PH') : '—'}</td>
                        <td className="px-4 py-3">{patient.philhealthNo ? <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">Enrolled</span> : <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">None</span>}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${patient.status === 'admitted' ? 'bg-blue-100 text-blue-700' : patient.status === 'discharged' ? 'bg-green-100 text-green-700' : patient.status === 'referred' ? 'bg-purple-100 text-purple-700' : 'bg-yellow-100 text-yellow-700'}`}>{patient.status}</span></td>
                        <td className="px-4 py-3"><div className="flex gap-1"><button className="p-1 hover:bg-blue-50 rounded"><Eye className="w-4 h-4 text-blue-600" /></button><button onClick={() => setShowReferralModal(true)} className="p-1 hover:bg-purple-50 rounded"><Send className="w-4 h-4 text-purple-600" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== BLOOD INVENTORY TAB ==================== */}
        {activeTab === 'blood_inventory' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Droplets className="w-5 h-5 text-red-600" /> Blood Inventory Management</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700"><RefreshCw className="w-4 h-4" /> Request Resupply</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {mockRHUInventory.map(inv => (
                <div key={inv.bloodType} className={`bg-white rounded-xl p-4 shadow-sm border-2 ${inv.status === 'critical' ? 'border-red-300' : inv.status === 'low' ? 'border-orange-200' : 'border-gray-100'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xl font-black text-gray-900">{inv.bloodType}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${stockColors[inv.status]}`}>{inv.status}</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{inv.units} <span className="text-sm font-normal text-gray-500">units</span></p>
                  {inv.expiringUnits > 0 && <p className="text-xs text-red-600 mt-1 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> {inv.expiringUnits} expiring</p>}
                  <p className="text-xs text-gray-400 mt-1">Source: {inv.source}</p>
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5"><div className={`h-1.5 rounded-full ${inv.status === 'critical' ? 'bg-red-500' : inv.status === 'low' ? 'bg-orange-400' : inv.status === 'adequate' ? 'bg-yellow-400' : 'bg-green-500'}`} style={{ width: `${Math.min(100, (inv.units / 25) * 100)}%` }}></div></div>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b"><h3 className="font-bold text-gray-900">Detailed Inventory</h3><p className="text-sm text-gray-500 mt-0.5">Last updated: {new Date().toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' })}</p></div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>{['Blood Type', 'Units', 'Status', 'Expiring', 'Expiry Date', 'Source', 'Action'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockRHUInventory.map(inv => (
                      <tr key={inv.bloodType} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-black text-gray-900">{inv.bloodType}</td>
                        <td className="px-4 py-3 font-bold">{inv.units}</td>
                        <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${stockColors[inv.status]}`}>{inv.status.toUpperCase()}</span></td>
                        <td className="px-4 py-3">{inv.expiringUnits > 0 ? <span className="text-red-600 font-bold">{inv.expiringUnits}</span> : '—'}</td>
                        <td className="px-3 py-2.5 text-gray-600">{inv.expiryDate ? new Date(inv.expiryDate).toLocaleDateString('en-PH') : '—'}</td>
                        <td className="px-3 py-2.5 text-gray-600">{inv.source}</td>
                        <td className="px-4 py-3"><button className="text-xs text-blue-600 hover:underline font-semibold">Request More</button></td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50"><tr><td className="px-4 py-3 font-bold">TOTAL</td><td className="px-4 py-3 font-bold text-blue-700">{totalInventory} units</td><td colSpan={5}></td></tr></tfoot>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== DONORS TAB ==================== */}
        {activeTab === 'donors' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Users className="w-5 h-5 text-blue-600" /> Donor Registry</h2>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Search donors..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full sm:w-56 pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <button className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700"><Plus className="w-4 h-4" /> Add Donor</button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[{ label: 'Total Registered', value: mockDonors.length, color: 'blue' }, { label: 'Available Now', value: activeDonors, color: 'green' }, { label: 'BHW Referred', value: mockDonors.filter(d => d.bhwSubmitted).length, color: 'purple' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'blue' ? 'text-blue-600' : s.color === 'green' ? 'text-green-600' : 'text-purple-600'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>{['ID', 'Name', 'Blood Type', 'Barangay', 'Age/Sex', 'Donations', 'Cluster', 'Status', 'Actions'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredDonors.map(d => (
                      <tr key={d.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{d.id}</td>
                        <td className="px-4 py-3"><p className="font-semibold text-gray-900 whitespace-nowrap">{d.name}</p><p className="text-xs text-gray-500">{d.contactNumber}</p></td>
                        <td className="px-4 py-3"><span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">{d.bloodType}</span></td>
                        <td className="px-3 py-2.5 text-gray-600">{d.location?.address?.split(',')[0] || '—'}</td>
                        <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{d.age || '—'}y / {d.gender || '—'}</td>
                        <td className="px-4 py-3 font-bold text-gray-900">{d.donationHistory}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${d.cluster === 'reliable' ? 'bg-blue-100 text-blue-700' : d.cluster === 'moderate' ? 'bg-yellow-100 text-yellow-700' : 'bg-purple-100 text-purple-700'}`}>{d.cluster}</span></td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${d.availability ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{d.availability ? 'Available' : 'Unavailable'}</span></td>
                        <td className="px-4 py-3"><div className="flex gap-1"><button className="p-1 hover:bg-blue-50 rounded"><Eye className="w-4 h-4 text-blue-600" /></button><button className="p-1 hover:bg-green-50 rounded"><Edit className="w-4 h-4 text-green-600" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== BLOOD REQUESTS TAB ==================== */}
        {activeTab === 'requests' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Activity className="w-5 h-5 text-orange-600" /> Blood Requests</h2>
              <button onClick={() => setShowNewRequest(true)} className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700"><Plus className="w-4 h-4" /> New Request</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['pending', 'matching', 'fulfilled', 'referred'].map(status => (
                <div key={status} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className="text-2xl font-black text-gray-900">{mockBloodRequests.filter(r => r.status === status).length}</p>
                  <p className="text-xs text-gray-600 font-semibold capitalize mt-0.5">{status}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {mockBloodRequests.map(req => (
                <div key={req.id} className={`bg-white rounded-xl p-4 shadow-sm border-l-4 ${req.urgency === 'critical' ? 'border-red-500' : req.urgency === 'urgent' ? 'border-orange-400' : 'border-yellow-400'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-mono text-xs text-gray-400">{req.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${urgencyColors[req.urgency]}`}>{req.urgency.toUpperCase()}</span>
                      </div>
                      <p className="font-bold text-gray-900">{req.patientInfo}</p>
                      <p className="text-sm text-gray-600 mt-0.5">Blood Type: <strong className="text-red-600">{req.bloodType}</strong> • {req.quantity} unit(s)</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${req.status === 'fulfilled' ? 'bg-green-100 text-green-700' : req.status === 'matching' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>{req.status}</span>
                      {req.status !== 'fulfilled' && <button className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700">Match Donors</button>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== BLOOD DRIVES TAB ==================== */}
        {activeTab === 'drives' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Calendar className="w-5 h-5 text-green-600" /> Blood Drive Management</h2>
              <button onClick={() => setShowNewDrive(true)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700"><Plus className="w-4 h-4" /> Schedule Drive</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Scheduled', count: mockBloodDrives.filter(d => d.status === 'scheduled').length, color: 'blue' }, { label: 'Ongoing', count: mockBloodDrives.filter(d => d.status === 'ongoing').length, color: 'green' }, { label: 'Completed', count: mockBloodDrives.filter(d => d.status === 'completed').length, color: 'gray' }, { label: 'Units Collected', count: mockBloodDrives.reduce((s, d) => s + (d.unitsCollected || 0), 0), color: 'red' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'blue' ? 'text-blue-600' : s.color === 'green' ? 'text-green-600' : s.color === 'red' ? 'text-red-600' : 'text-gray-700'}`}>{s.count}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {mockBloodDrives.map(drive => (
                <div key={drive.id} className={`bg-white rounded-xl p-5 shadow-sm border-2 ${drive.status === 'scheduled' ? 'border-blue-200' : drive.status === 'ongoing' ? 'border-green-300' : 'border-gray-200'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div><div className="flex items-center gap-2"><h3 className="font-bold text-gray-900">{drive.title}</h3><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${drive.status === 'scheduled' ? 'bg-blue-100 text-blue-700' : drive.status === 'completed' ? 'bg-gray-100 text-gray-700' : 'bg-green-100 text-green-700'}`}>{drive.status}</span></div></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600"><MapPin className="w-4 h-4 text-gray-400" /><span>{drive.venue}, {drive.barangay}</span></div>
                    <div className="flex items-center gap-2 text-gray-600"><Calendar className="w-4 h-4 text-gray-400" /><span>{drive.date}</span></div>
                    <div className="flex items-center gap-2 text-gray-600"><Users className="w-4 h-4 text-gray-400" /><span>Target: {drive.targetUnits} units</span></div>
                    <div className="flex items-center gap-2 text-gray-600"><Activity className="w-4 h-4 text-gray-400" /><span>Registered: {drive.registeredDonors} donors</span></div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1"><span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full border border-blue-100">{drive.organizer}</span>{drive.unitsCollected > 0 && <span className="text-xs px-2 py-0.5 bg-green-50 text-green-700 rounded-full border border-green-100">{drive.unitsCollected} units collected</span>}</div>
                  <div className="mt-3 flex gap-2">
                    <button className="flex-1 text-xs py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 font-semibold">View Details</button>
                    {drive.status === 'scheduled' && <button className="flex-1 text-xs py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">Edit Drive</button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TRANSFUSION LOG TAB ==================== */}
        {activeTab === 'transfusions' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Syringe className="w-5 h-5 text-red-600" /> Transfusion Log</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700"><Plus className="w-4 h-4" /> Record Transfusion</button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>{['Record ID', 'Patient', 'Blood Type', 'Units', 'Date', 'Ordered By', 'Indication', 'Outcome'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockTransfusions.map(tr => (
                      <tr key={tr.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{tr.id}</td>
                        <td className="px-3 py-2.5 font-semibold text-gray-900 whitespace-nowrap">{tr.patientName}</td>
                        <td className="px-4 py-3"><span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">{tr.bloodType}</span></td>
                        <td className="px-4 py-3 font-bold">{tr.units}</td>
                        <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{tr.date}</td>
                        <td className="px-3 py-2.5 text-gray-600">{tr.transfusedBy}</td>
                        <td className="px-4 py-3 text-gray-700 max-w-[180px] truncate">{tr.component}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${tr.reaction === 'None' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{tr.reaction === 'None' ? 'No reaction' : tr.reaction}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== REFERRALS TAB ==================== */}
        {activeTab === 'referrals' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Send className="w-5 h-5 text-purple-600" /> Referral Management</h2>
              <button onClick={() => setShowReferralModal(true)} className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700"><Plus className="w-4 h-4" /> New Referral</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Pending', count: mockReferrals.filter(r => r.status === 'pending').length, color: 'yellow' }, { label: 'Accepted', count: mockReferrals.filter(r => r.status === 'accepted').length, color: 'blue' }, { label: 'Completed', count: mockReferrals.filter(r => r.status === 'completed').length, color: 'green' }, { label: 'Total', count: mockReferrals.length, color: 'gray' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'yellow' ? 'text-yellow-600' : s.color === 'blue' ? 'text-blue-600' : s.color === 'green' ? 'text-green-600' : 'text-gray-700'}`}>{s.count}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 sm:space-y-4">
              {mockReferrals.map(ref => (
                <div key={ref.id} className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-mono text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{ref.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${urgencyColors[ref.urgency]}`}>{ref.urgency.toUpperCase()}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${ref.status === 'accepted' ? 'bg-blue-100 text-blue-700' : ref.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{ref.status}</span>
                      </div>
                      <h3 className="font-bold text-gray-900">{ref.patientName}, {ref.age} y/o {ref.gender}</h3>
                      <p className="text-sm text-gray-600"><strong>Dx:</strong> {ref.diagnosis}</p>
                    </div>
                    <div className="text-right"><p className="text-sm font-bold text-gray-900">{ref.referredTo}</p><p className="text-xs text-gray-500">{ref.referralDate}</p></div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-sm text-gray-600"><strong>Reason:</strong> {ref.reason}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-gray-500">By: {ref.referringMD} • {ref.referralDate}</p>
                      <div className="flex gap-2">
                        <button className="text-xs text-blue-600 hover:underline font-semibold flex items-center gap-1"><Printer className="w-3 h-3" /> Print</button>
                        <button className="text-xs text-green-600 hover:underline font-semibold flex items-center gap-1"><Eye className="w-3 h-3" /> View</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== IMMUNIZATION TAB ==================== */}
        {activeTab === 'immunization' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><TestTube className="w-5 h-5 text-teal-600" /> Immunization Program (EPI)</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-semibold hover:bg-teal-700"><Plus className="w-4 h-4" /> Add Child</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Total Children', value: mockImmunizations.length, color: 'teal' }, { label: 'On Schedule', value: mockImmunizations.filter(i => i.status === 'on_schedule').length, color: 'green' }, { label: 'Due This Month', value: dueVaccines, color: 'yellow' }, { label: 'Overdue', value: overdueVaccines, color: 'red' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'teal' ? 'text-teal-600' : s.color === 'green' ? 'text-green-600' : s.color === 'yellow' ? 'text-yellow-600' : 'text-red-600'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {mockImmunizations.map(child => (
                <div key={child.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <button onClick={() => setExpandedImmunization(expandedImmunization === child.id ? null : child.id)} className="w-full flex items-start justify-between gap-3 p-4 text-left">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0"><Baby className="w-4 h-4 text-teal-700" /></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${child.status === 'on_schedule' ? 'bg-green-100 text-green-700' : child.status === 'due' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{child.status.replace('_', ' ')}</span>
                          <span className="text-xs text-gray-500">{child.age}</span>
                        </div>
                        <p className="font-bold text-gray-900 mt-1">{child.childName}</p>
                        <p className="text-xs text-gray-500">Mother: {child.motherName} • {child.barangay} • BHW: {child.bhw}</p>
                        <p className="text-xs text-gray-500">DOB: {child.dob} • Next Visit: <strong className="text-teal-700">{child.nextVisit}</strong></p>
                      </div>
                    </div>
                    {expandedImmunization === child.id ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />}
                  </button>
                  {expandedImmunization === child.id && (
                    <div className="border-t border-gray-100 p-4 bg-gray-50 rounded-b-xl">
                      <p className="text-xs font-bold text-gray-500 uppercase mb-3">Vaccination Record</p>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm min-w-[600px]">
                          <thead className="bg-white"><tr>{['Vaccine', 'Date Given', 'Lot No.', 'Status'].map(h => <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-gray-500">{h}</th>)}</tr></thead>
                          <tbody className="divide-y divide-gray-100">
                            {child.vaccines.map((v, idx) => (
                              <tr key={idx} className="hover:bg-white">
                                <td className="px-3 py-2 font-semibold text-gray-800">{v.name}</td>
                                <td className="px-3 py-2 text-gray-600">{v.date}</td>
                                <td className="px-3 py-2 font-mono text-xs text-gray-500">{v.lot || '—'}</td>
                                <td className="px-3 py-2"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${v.status === 'given' ? 'bg-green-100 text-green-700' : v.status === 'due' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{v.status}</span></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== MATERNAL HEALTH TAB ==================== */}
        {activeTab === 'maternal' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Baby className="w-5 h-5 text-pink-600" /> Maternal Health Program</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-semibold hover:bg-pink-700"><Plus className="w-4 h-4" /> Register Mother</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Active Prenatal', value: mockMaternalCases.filter(m => m.status === 'active_prenatal').length, color: 'pink' }, { label: 'High Risk', value: highRiskMom, color: 'red' }, { label: 'Postpartum', value: mockMaternalCases.filter(m => m.status === 'postpartum').length, color: 'purple' }, { label: 'PhilHealth Enrolled', value: mockMaternalCases.filter(m => m.philhealthStatus === 'enrolled').length, color: 'green' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'pink' ? 'text-pink-600' : s.color === 'red' ? 'text-red-600' : s.color === 'purple' ? 'text-purple-600' : 'text-green-600'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 sm:space-y-4">
              {mockMaternalCases.map(mom => (
                <div key={mom.id} className={`bg-white rounded-xl p-5 shadow-sm border-l-4 ${mom.riskLevel === 'high' ? 'border-red-400' : mom.riskLevel === 'moderate' ? 'border-yellow-400' : 'border-green-400'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${mom.riskLevel === 'high' ? 'bg-red-100 text-red-700' : mom.riskLevel === 'moderate' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{mom.riskLevel.toUpperCase()} RISK</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${mom.status === 'active_prenatal' ? 'bg-pink-100 text-pink-700' : 'bg-purple-100 text-purple-700'}`}>{mom.status.replace('_', ' ')}</span>
                        {mom.philhealthStatus === 'enrolled' && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">PhilHealth</span>}
                      </div>
                      <h3 className="font-bold text-gray-900">{mom.name} <span className="font-normal text-gray-500 text-sm">• {mom.age}y • G{mom.gravida}P{mom.para}</span></h3>
                      <p className="text-sm text-gray-600 mt-1">AOG: <strong>{mom.aog}</strong> • LMP: {mom.lmp} • EDC: <strong className="text-pink-700">{mom.edc}</strong></p>
                      <p className="text-sm text-gray-600">Blood Type: <strong className="text-red-600">{mom.bloodType}</strong> • {mom.prenatalVisits} prenatal visits • Midwife: {mom.midwife}</p>
                      <p className="text-sm text-gray-700 mt-1">Delivery Plan: <strong>{mom.deliveryPlan}</strong></p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Last: {mom.lastVisit}</p>
                      <p className="text-xs font-bold text-pink-700">Next: {mom.nextVisit}</p>
                    </div>
                  </div>
                  {mom.risks.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs font-bold text-red-700 mb-1">Risk Factors:</p>
                      <div className="flex flex-wrap gap-1">{mom.risks.map((r, i) => <span key={i} className="text-xs bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-full">{r}</span>)}</div>
                    </div>
                  )}
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-2">Lab Results</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {Object.entries(mom.labResults).map(([key, val]) => (
                        <div key={key} className={`text-xs px-2 py-1 rounded ${key === 'HBsAg' && val === 'Reactive' ? 'bg-red-100 text-red-800 font-bold' : 'bg-gray-100 text-gray-700'}`}>
                          <strong>{key}:</strong> {val}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {mom.supplements.map((s, i) => <span key={i} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-full">{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== FAMILY PLANNING TAB ==================== */}
        {activeTab === 'fp' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Heart className="w-5 h-5 text-rose-600" /> Family Planning Program</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-semibold hover:bg-rose-700"><Plus className="w-4 h-4" /> New FP Client</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Active Acceptors', value: mockFPClients.filter(f => f.status === 'active').length, color: 'rose' }, { label: 'Overdue Follow-up', value: mockFPClients.filter(f => f.status === 'overdue').length, color: 'orange' }, { label: 'Permanent Methods', value: mockFPClients.filter(f => f.acceptorType === 'permanent').length, color: 'purple' }, { label: 'New Acceptors', value: mockFPClients.filter(f => f.acceptorType === 'new').length, color: 'green' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'rose' ? 'text-rose-600' : s.color === 'orange' ? 'text-orange-600' : s.color === 'purple' ? 'text-purple-600' : 'text-green-600'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>{['ID', 'Name', 'Age', 'Barangay', 'Method', 'Type', 'Last Supply', 'Next Visit', 'Status', 'Actions'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockFPClients.map(fp => (
                      <tr key={fp.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{fp.id}</td>
                        <td className="px-3 py-2.5 font-semibold text-gray-900 whitespace-nowrap">{fp.name}</td>
                        <td className="px-3 py-2.5 text-gray-600">{fp.age}</td>
                        <td className="px-3 py-2.5 text-gray-600">{fp.barangay}</td>
                        <td className="px-4 py-3 text-gray-700">{fp.method}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${fp.acceptorType === 'new' ? 'bg-green-100 text-green-700' : fp.acceptorType === 'permanent' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>{fp.acceptorType}</span></td>
                        <td className="px-4 py-3 text-xs text-gray-600">{fp.lastSupply}</td>
                        <td className="px-4 py-3 text-xs font-semibold text-rose-700">{fp.nextVisit}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${fp.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>{fp.status}</span></td>
                        <td className="px-4 py-3"><div className="flex gap-1"><button className="p-1 hover:bg-blue-50 rounded"><Eye className="w-4 h-4 text-blue-600" /></button><button className="p-1 hover:bg-green-50 rounded"><Edit className="w-4 h-4 text-green-600" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TB-DOTS TAB ==================== */}
        {activeTab === 'tb_dots' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Microscope className="w-5 h-5 text-orange-600" /> TB-DOTS Program (NTP)</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-semibold hover:bg-orange-700"><Plus className="w-4 h-4" /> Enroll Patient</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'On Treatment', value: activeTB, color: 'orange' }, { label: 'Treatment Completed', value: mockTBCases.filter(t => t.outcome === 'treatment_completed').length, color: 'green' }, { label: 'New Cases (2026)', value: mockTBCases.filter(t => t.caseType === 'New').length, color: 'blue' }, { label: 'Relapse Cases', value: mockTBCases.filter(t => t.caseType === 'Relapse').length, color: 'red' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'orange' ? 'text-orange-600' : s.color === 'green' ? 'text-green-600' : s.color === 'blue' ? 'text-blue-600' : 'text-red-600'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 sm:space-y-4">
              {mockTBCases.map(tb => (
                <div key={tb.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <button onClick={() => setExpandedTB(expandedTB === tb.id ? null : tb.id)} className="w-full flex items-start justify-between gap-3 p-4 text-left">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${tb.outcome === 'on_treatment' ? 'bg-orange-100' : 'bg-green-100'}`}>
                        <Microscope className={`w-4 h-4 ${tb.outcome === 'on_treatment' ? 'text-orange-700' : 'text-green-700'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${tb.outcome === 'on_treatment' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{tb.outcome.replace('_', ' ')}</span>
                          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-semibold">{tb.caseType}</span>
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Phase: {tb.phase}</span>
                        </div>
                        <p className="font-bold text-gray-900 mt-1">{tb.name} <span className="font-normal text-gray-500 text-sm">• {tb.age}y {tb.gender}</span></p>
                        <p className="text-sm text-gray-700 mt-0.5">{tb.classification}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{tb.barangay} • Supporter: {tb.supporter}</p>
                        <div className="mt-2">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-gray-500">Treatment Progress:</span>
                            <span className="text-xs font-bold text-orange-700">{tb.monthsCompleted}/{tb.totalMonths} months</span>
                            <span className="text-xs text-gray-500">Adherence: <strong className={`${tb.adherence >= 90 ? 'text-green-700' : 'text-orange-700'}`}>{tb.adherence}%</strong></span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5"><div className="h-1.5 rounded-full bg-orange-500" style={{ width: `${(tb.monthsCompleted / tb.totalMonths) * 100}%` }}></div></div>
                        </div>
                      </div>
                    </div>
                    {expandedTB === tb.id ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />}
                  </button>
                  {expandedTB === tb.id && (
                    <div className="border-t border-gray-100 p-4 bg-gray-50 rounded-b-xl">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div><p className="text-xs font-bold text-gray-500 uppercase mb-2">Treatment Details</p>
                          <div className="space-y-1 text-sm">
                            <p><span className="text-gray-500">Regimen:</span> <strong>{tb.treatmentRegimen}</strong></p>
                            <p><span className="text-gray-500">Start Date:</span> <strong>{tb.treatmentStartDate}</strong></p>
                            <p><span className="text-gray-500">Weight:</span> <strong>{tb.weight}</strong></p>
                            <p><span className="text-gray-500">Next Collection:</span> <strong className="text-orange-700">{tb.nextCollection}</strong></p>
                          </div>
                        </div>
                        <div><p className="text-xs font-bold text-gray-500 uppercase mb-2">Sputum Results</p>
                          {tb.sputumResults.length > 0 ? (
                            <div className="space-y-1">{tb.sputumResults.map((sr, idx) => (
                              <div key={idx} className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">{sr.date}</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${sr.result.includes('Negative') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{sr.result}</span>
                              </div>
                            ))}</div>
                          ) : <p className="text-sm text-gray-500">No sputum results (EPTB)</p>}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== NUTRITION TAB ==================== */}
        {activeTab === 'nutrition' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Scale className="w-5 h-5 text-yellow-600" /> Nutrition Program (Operation Timbang Plus)</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg text-sm font-semibold hover:bg-yellow-700"><Plus className="w-4 h-4" /> Add Child</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'SAM Cases', value: samCases, color: 'red', desc: 'Severely Acute Malnourished' }, { label: 'MAM Cases', value: mamCases, color: 'orange', desc: 'Moderately Acute Malnourished' }, { label: 'Normal', value: mockNutritionCases.filter(n => n.classification === 'Normal').length, color: 'green', desc: 'Normal nutritional status' }, { label: 'Total Monitored', value: mockNutritionCases.length, color: 'blue', desc: '0–59 months old' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <p className={`text-2xl font-black ${s.color === 'red' ? 'text-red-600' : s.color === 'orange' ? 'text-orange-600' : s.color === 'green' ? 'text-green-600' : 'text-blue-600'}`}>{s.value}</p>
                  <p className="text-sm font-bold text-gray-700">{s.label}</p>
                  <p className="text-xs text-gray-400">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 sm:space-y-4">
              {mockNutritionCases.map(child => (
                <div key={child.id} className={`bg-white rounded-xl p-5 shadow-sm border-l-4 ${child.classification === 'SAM' ? 'border-red-500' : child.classification === 'MAM' ? 'border-orange-400' : 'border-green-400'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${child.classification === 'SAM' ? 'bg-red-100 text-red-700' : child.classification === 'MAM' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{child.classification}</span>
                        <span className="text-xs text-gray-500">{child.age} years old • {child.gender}</span>
                      </div>
                      <h3 className="font-bold text-gray-900">{child.name}</h3>
                      <p className="text-sm text-gray-600">Mother: {child.motherName} • {child.barangay} • BHW: {child.bhw}</p>
                      <div className="flex flex-wrap gap-4 mt-2 text-sm">
                        <span><strong>Weight:</strong> {child.weight} kg</span>
                        <span><strong>Height:</strong> {child.height} cm</span>
                        <span><strong>MUAC:</strong> {child.muac} cm</span>
                        <span><strong>BMI:</strong> {child.bmi}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Last: {child.lastVisit}</p>
                      <p className="text-xs font-bold text-yellow-700">Next: {child.nextVisit}</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-1">Interventions</p>
                    <div className="flex flex-wrap gap-1">{child.interventions.map((intv, i) => <span key={i} className="text-xs bg-yellow-50 text-yellow-800 border border-yellow-200 px-2 py-0.5 rounded-full">{intv}</span>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== DISEASE SURVEILLANCE TAB ==================== */}
        {activeTab === 'disease' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-red-600" /> Disease Surveillance (PIDSR)</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700"><Plus className="w-4 h-4" /> Report Disease</button>
            </div>
            {mockDiseaseReports.filter(d => d.alert).length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2"><AlertTriangle className="w-5 h-5 text-red-600" /><p className="font-bold text-red-800">ACTIVE ALERT: Dengue Cluster Detected</p></div>
                <p className="text-sm text-red-700">{dengueCases} dengue cases reported in Week 23 across Halang and Mabini barangays. Fogging operations initiated. Contact tracing ongoing.</p>
              </div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Active Alerts', value: mockDiseaseReports.filter(d => d.alert).length, color: 'red' }, { label: 'Total Cases (Wk 23)', value: mockDiseaseReports.filter(d => d.reportingWeek === '2026-W23').reduce((s, d) => s + d.cases, 0), color: 'orange' }, { label: 'Diseases Reported', value: mockDiseaseReports.length, color: 'blue' }, { label: 'Deaths', value: mockDiseaseReports.reduce((s, d) => s + d.deaths, 0), color: 'gray' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'red' ? 'text-red-600' : s.color === 'orange' ? 'text-orange-600' : s.color === 'blue' ? 'text-blue-600' : 'text-gray-700'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>{['Disease', 'ICD-10', 'Week', 'Cases', 'Deaths', 'Barangays Affected', 'Action Taken', 'Status'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockDiseaseReports.map(dr => (
                      <tr key={dr.id} className={`hover:bg-gray-50 ${dr.alert ? 'bg-red-50/30' : ''}`}>
                        <td className="px-4 py-3"><div className="flex items-center gap-2">{dr.alert && <AlertTriangle className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />}<span className="font-semibold text-gray-900">{dr.disease}</span></div></td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{dr.icd10}</td>
                        <td className="px-3 py-2.5 text-gray-600">{dr.reportingWeek}</td>
                        <td className="px-4 py-3 font-bold text-gray-900">{dr.cases}</td>
                        <td className="px-4 py-3 font-semibold">{dr.deaths > 0 ? <span className="text-red-600">{dr.deaths}</span> : <span className="text-gray-400">0</span>}</td>
                        <td className="px-3 py-2.5 text-gray-600">{dr.barangays.join(', ')}</td>
                        <td className="px-4 py-3 text-gray-700 max-w-[200px] truncate" title={dr.actionTaken}>{dr.actionTaken}</td>
                        <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">{dr.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== VITAL STATISTICS TAB ==================== */}
        {activeTab === 'vital' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><FileText className="w-5 h-5 text-indigo-600" /> Vital Statistics</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700"><Plus className="w-4 h-4" /> Register Record</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Live Births', value: mockVitalRecords.filter(v => v.type === 'Birth').length, color: 'green' }, { label: 'Deaths', value: mockVitalRecords.filter(v => v.type === 'Death').length, color: 'gray' }, { label: 'Fetal Deaths', value: mockVitalRecords.filter(v => v.type === 'Fetal Death').length, color: 'red' }, { label: 'Pending Registration', value: mockVitalRecords.filter(v => v.registrationStatus === 'pending').length, color: 'yellow' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'green' ? 'text-green-600' : s.color === 'gray' ? 'text-gray-700' : s.color === 'red' ? 'text-red-600' : 'text-yellow-600'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {mockVitalRecords.map(vr => (
                <div key={vr.id} className={`bg-white rounded-xl p-5 shadow-sm border-l-4 ${vr.type === 'Birth' ? 'border-green-400' : vr.type === 'Death' ? 'border-gray-400' : 'border-red-400'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${vr.type === 'Birth' ? 'bg-green-100 text-green-700' : vr.type === 'Death' ? 'bg-gray-100 text-gray-700' : 'bg-red-100 text-red-700'}`}>{vr.type.toUpperCase()}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${vr.registrationStatus === 'registered' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>{vr.registrationStatus}</span>
                      </div>
                      <h3 className="font-bold text-gray-900">{vr.name}</h3>
                      {vr.type === 'Birth' && <p className="text-sm text-gray-600 mt-0.5">Mother: {vr.motherName} • Father: {vr.fatherName} • {vr.barangay}</p>}
                      {vr.type !== 'Birth' && vr.type !== 'Fetal Death' && <p className="text-sm text-gray-600 mt-0.5">Cause: <strong>{vr.causeOfDeath}</strong> • {vr.barangay}</p>}
                      <p className="text-xs text-gray-500 mt-1">Date: {vr.date} • Attendant: {vr.attendant}</p>
                      {vr.lncrn && <p className="text-xs font-mono text-indigo-700 mt-0.5">LNCRN: {vr.lncrn}</p>}
                      {vr.deathrn && <p className="text-xs font-mono text-indigo-700 mt-0.5">Death RN: {vr.deathrn}</p>}
                    </div>
                    <div className="flex gap-2">
                      <button className="text-xs text-blue-600 hover:underline font-semibold flex items-center gap-1"><Eye className="w-3 h-3" /> View</button>
                      <button className="text-xs text-green-600 hover:underline font-semibold flex items-center gap-1"><Printer className="w-3 h-3" /> Print</button>
                    </div>
                  </div>
                  {vr.remarks && <p className="mt-2 text-xs text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">{vr.remarks}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== MEDICINE INVENTORY TAB ==================== */}
        {activeTab === 'medicine' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Pill className="w-5 h-5 text-violet-600" /> Medicine & Supply Inventory</h2>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 px-4 py-2 bg-violet-600 text-white rounded-lg text-sm font-semibold hover:bg-violet-700"><Plus className="w-4 h-4" /> Add Item</button>
                <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-600 hover:bg-gray-50"><RefreshCw className="w-4 h-4" /> Request Resupply</button>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Total Items', value: mockMedicineInventory.length, color: 'violet' }, { label: 'Critical Stock', value: criticalMeds, color: 'red' }, { label: 'Low Stock', value: lowMeds, color: 'orange' }, { label: 'Adequate/Good', value: mockMedicineInventory.filter(m => m.status === 'adequate' || m.status === 'good').length, color: 'green' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'violet' ? 'text-violet-600' : s.color === 'red' ? 'text-red-600' : s.color === 'orange' ? 'text-orange-600' : 'text-green-600'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>{['Item', 'Form', 'Category', 'Stock', 'Reorder Level', 'Status', 'Expiry', 'Batch No.', 'Source', '30-Day Usage', 'Actions'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockMedicineInventory.map(med => (
                      <tr key={med.id} className={`hover:bg-gray-50 ${med.status === 'critical' ? 'bg-red-50/30' : med.status === 'low' ? 'bg-orange-50/30' : ''}`}>
                        <td className="px-4 py-3"><p className="font-semibold text-gray-900">{med.genericName}</p><p className="text-xs text-gray-400">{med.brandName}</p></td>
                        <td className="px-3 py-2.5 text-gray-600">{med.form}</td>
                        <td className="px-4 py-3"><span className="text-xs bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full font-semibold">{med.category}</span></td>
                        <td className="px-4 py-3 font-bold text-gray-900">{med.stock.toLocaleString()} <span className="text-xs font-normal text-gray-500">{med.unit}</span></td>
                        <td className="px-3 py-2.5 text-gray-600">{med.reorderLevel}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${med.status === 'critical' ? 'bg-red-100 text-red-700 border-red-200' : med.status === 'low' ? 'bg-orange-100 text-orange-700 border-orange-200' : med.status === 'adequate' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : 'bg-green-100 text-green-700 border-green-200'}`}>{med.status.toUpperCase()}</span></td>
                        <td className="px-4 py-3 text-xs text-gray-600">{med.expiryDate}</td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{med.batchNo}</td>
                        <td className="px-3 py-2.5 text-gray-600">{med.source}</td>
                        <td className="px-4 py-3 text-gray-700">{med.usage30days}</td>
                        <td className="px-4 py-3"><div className="flex gap-1"><button className="p-1 hover:bg-blue-50 rounded"><Eye className="w-3.5 h-3.5 text-blue-600" /></button><button className="p-1 hover:bg-violet-50 rounded"><Edit className="w-3.5 h-3.5 text-violet-600" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== SANITATION TAB ==================== */}
        {activeTab === 'sanitation' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Shield className="w-5 h-5 text-emerald-600" /> Sanitation & Environmental Health</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700"><Plus className="w-4 h-4" /> New Inspection</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Passed', value: mockSanitationInspections.filter(s => s.status === 'passed').length, color: 'green' }, { label: 'Conditional', value: mockSanitationInspections.filter(s => s.status === 'conditional').length, color: 'yellow' }, { label: 'Failed', value: mockSanitationInspections.filter(s => s.status === 'failed').length, color: 'red' }, { label: 'Total Inspected', value: mockSanitationInspections.length, color: 'blue' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'green' ? 'text-green-600' : s.color === 'yellow' ? 'text-yellow-600' : s.color === 'red' ? 'text-red-600' : 'text-blue-600'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 sm:space-y-4">
              {mockSanitationInspections.map(insp => (
                <div key={insp.id} className={`bg-white rounded-xl p-5 shadow-sm border-l-4 ${insp.status === 'passed' ? 'border-green-400' : insp.status === 'conditional' ? 'border-yellow-400' : 'border-red-400'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${insp.status === 'passed' ? 'bg-green-100 text-green-700' : insp.status === 'conditional' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{insp.status.toUpperCase()}</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{insp.type}</span>
                      </div>
                      <h3 className="font-bold text-gray-900">{insp.establishment}</h3>
                      <p className="text-sm text-gray-600">{insp.barangay} • Inspector: {insp.inspector}</p>
                      <p className="text-xs text-gray-500 mt-1">Inspected: {insp.inspectionDate} • Next: <strong className="text-emerald-700">{insp.nextInspection}</strong></p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-gray-900">{insp.complianceRate}%</p>
                      <p className="text-xs text-gray-500">Compliance</p>
                    </div>
                  </div>
                  {insp.findings.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs font-bold text-gray-500 uppercase mb-1">Findings ({insp.violations} violation{insp.violations !== 1 ? 's' : ''})</p>
                      <ul className="space-y-1">{insp.findings.map((f, i) => <li key={i} className={`text-xs flex items-start gap-1.5 ${insp.status === 'failed' ? 'text-red-700' : 'text-yellow-700'}`}><span className="mt-0.5">•</span>{f}</li>)}</ul>
                    </div>
                  )}
                  <div className="mt-3 flex gap-2">
                    <button className="text-xs text-blue-600 hover:underline font-semibold flex items-center gap-1"><Eye className="w-3 h-3" /> View Report</button>
                    <button className="text-xs text-green-600 hover:underline font-semibold flex items-center gap-1"><Printer className="w-3 h-3" /> Print</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== HEALTH CERTIFICATES TAB ==================== */}
        {activeTab === 'certificates' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><FileCheck className="w-5 h-5 text-blue-600" /> Health Certificates & Civil Documents</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700"><Plus className="w-4 h-4" /> Issue Certificate</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'Medical Certificates', value: mockHealthCertificates.filter(c => c.type === 'Medical Certificate').length, color: 'blue' }, { label: 'Health Certificates', value: mockHealthCertificates.filter(c => c.type.includes('Health Certificate')).length, color: 'green' }, { label: 'Birth Records', value: mockHealthCertificates.filter(c => c.type === 'Certificate of Live Birth').length, color: 'teal' }, { label: 'Death Records', value: mockHealthCertificates.filter(c => c.type === 'Certificate of Death').length, color: 'gray' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'blue' ? 'text-blue-600' : s.color === 'green' ? 'text-green-600' : s.color === 'teal' ? 'text-teal-600' : 'text-gray-700'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>{['Cert No.', 'Type', 'Recipient', 'Age', 'Barangay', 'Purpose', 'Issued By', 'Issued Date', 'Valid Until', 'Fee', 'Actions'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockHealthCertificates.map(cert => (
                      <tr key={cert.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-xs text-blue-700">{cert.certNo}</td>
                        <td className="px-4 py-3"><span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">{cert.type}</span></td>
                        <td className="px-3 py-2.5 font-semibold text-gray-900 whitespace-nowrap">{cert.recipientName}</td>
                        <td className="px-3 py-2.5 text-gray-600">{cert.age}</td>
                        <td className="px-3 py-2.5 text-gray-600">{cert.barangay}</td>
                        <td className="px-4 py-3 text-gray-700">{cert.purpose}</td>
                        <td className="px-3 py-2.5 text-gray-600">{cert.issuedBy.replace('Dr. ', 'Dr.').replace('Midwife ', '')}</td>
                        <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{cert.issuedDate}</td>
                        <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{cert.validUntil}</td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{cert.fee > 0 ? `₱${cert.fee}` : 'FREE'}</td>
                        <td className="px-4 py-3"><div className="flex gap-1"><button className="p-1 hover:bg-blue-50 rounded"><Eye className="w-3.5 h-3.5 text-blue-600" /></button><button className="p-1 hover:bg-green-50 rounded"><Printer className="w-3.5 h-3.5 text-green-600" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== BHW MANAGEMENT TAB ==================== */}
        {activeTab === 'bhw' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><UserCheck className="w-5 h-5 text-teal-600" /> BHW Management</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-semibold hover:bg-teal-700"><Plus className="w-4 h-4" /> Register BHW</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[{ label: 'Total BHWs', value: mockBHWs.length, color: 'teal' }, { label: 'Active', value: mockBHWs.filter(b => b.activeStatus).length, color: 'green' }, { label: 'Total Donors Referred', value: mockBHWs.reduce((s, b) => s + b.donorsReferred, 0), color: 'blue' }].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color === 'teal' ? 'text-teal-600' : s.color === 'green' ? 'text-green-600' : 'text-blue-600'}`}>{s.value}</p>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>{['BHW ID', 'Name', 'Barangay', 'Contact', 'Cert No.', 'Households', 'Donors Referred', 'Last Active', 'Status', 'Actions'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockBHWs.map(bhw => (
                      <tr key={bhw.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{bhw.id}</td>
                        <td className="px-3 py-2.5 font-semibold text-gray-900 whitespace-nowrap">{bhw.name}</td>
                        <td className="px-3 py-2.5 text-gray-600">{bhw.barangay}</td>
                        <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{bhw.contactNo}</td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{bhw.trainingLevel}</td>
                        <td className="px-4 py-3 text-gray-700">{bhw.householdsAssigned}</td>
                        <td className="px-4 py-3 font-bold text-teal-700">{bhw.donorsReferred}</td>
                        <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">{bhw.lastTraining}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${bhw.activeStatus ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{bhw.activeStatus ? 'Active' : 'Inactive'}</span></td>
                        <td className="px-4 py-3"><div className="flex gap-1"><button className="p-1 hover:bg-blue-50 rounded"><Eye className="w-4 h-4 text-blue-600" /></button><button className="p-1 hover:bg-green-50 rounded"><Edit className="w-4 h-4 text-green-600" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== STAFF TAB ==================== */}
        {activeTab === 'staff' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Stethoscope className="w-5 h-5 text-blue-600" /> RHU Staff Directory</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700"><Plus className="w-4 h-4" /> Add Staff</button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockRHUStaff.map(staff => (
                <div key={staff.id} className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-700">{staff.name.split(' ').slice(-1)[0][0]}</div>
                    <div className="flex-1 min-w-0"><p className="font-bold text-gray-900 text-sm truncate">{staff.name}</p><span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{staff.position}</span></div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold flex-shrink-0 ${staff.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{staff.status}</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-gray-600">
                    <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-400" />{staff.contactNo}</div>
                    <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-400" />{staff.email}</div>
                    <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-gray-400" />{staff.schedule}</div>
                    {staff.licenseNo && <div className="flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-gray-400" />{staff.licenseNo}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== DOH REPORTS TAB ==================== */}
        {activeTab === 'reports' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-orange-600" /> DOH Reports & Compliance</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-semibold hover:bg-orange-700"><Plus className="w-4 h-4" /> Generate Report</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[{ label: 'RA 7719 Compliant', status: true, desc: 'National Blood Services Act' }, { label: 'Data Privacy Act', status: true, desc: 'Republic Act 10173' }, { label: 'DOH Monthly Report', status: true, desc: 'June report submitted' }, { label: 'PRC Accredited', status: true, desc: 'PRC partnership active' }].map((badge, i) => (
                <div key={i} className={`bg-white rounded-xl p-3 shadow-sm border ${badge.status ? 'border-green-200' : 'border-red-200'}`}>
                  <div className="flex items-center gap-2 mb-1"><CheckCircle className={`w-4 h-4 ${badge.status ? 'text-green-500' : 'text-red-500'}`} /><span className={`text-xs font-bold ${badge.status ? 'text-green-700' : 'text-red-700'}`}>{badge.status ? 'Compliant' : 'Non-Compliant'}</span></div>
                  <p className="text-sm font-semibold text-gray-900">{badge.label}</p>
                  <p className="text-xs text-gray-500">{badge.desc}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b bg-gray-50"><h3 className="font-bold text-gray-900">Generated Reports</h3></div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[600px]">
                  <thead className="bg-gray-50"><tr>{['Report ID', 'Type', 'Period', 'Generated', 'Donations', 'Units', 'Transfusions', 'Referrals', 'Drives', 'Status', 'Actions'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockDOHReports.map(report => (
                      <tr key={report.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-xs text-gray-500">{report.id}</td>
                        <td className="px-4 py-3 capitalize"><span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-semibold">{report.reportType}</span></td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{report.period}</td>
                        <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{new Date(report.generatedDate).toLocaleDateString('en-PH')}</td>
                        <td className="px-4 py-3 text-gray-700">{report.totalDonations}</td>
                        <td className="px-4 py-3 text-gray-700">{report.totalUnitsCollected}</td>
                        <td className="px-4 py-3 text-gray-700">{report.totalTransfusions}</td>
                        <td className="px-4 py-3 text-gray-700">{report.totalReferrals}</td>
                        <td className="px-4 py-3 text-gray-700">{report.bloodDrivesConducted}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${report.status === 'approved' ? 'bg-green-100 text-green-700' : report.status === 'submitted' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>{report.status}</span></td>
                        <td className="px-4 py-3"><div className="flex gap-1"><button className="p-1 hover:bg-blue-50 rounded" title="Download"><Download className="w-4 h-4 text-blue-600" /></button><button className="p-1 hover:bg-green-50 rounded" title="Print"><Printer className="w-4 h-4 text-green-600" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== ANALYTICS TAB ==================== */}
        {activeTab === 'analytics' && (
          <div className="space-y-4 sm:space-y-5">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-blue-600" /> Analytics & Forecasting Dashboard</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Monthly Trends (Jan–Jun 2026)</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={monthlyBloodData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Line key="donations" type="monotone" dataKey="donations" stroke="#3b82f6" strokeWidth={2} name="Donations" />
                    <Line key="transfusions" type="monotone" dataKey="transfusions" stroke="#ef4444" strokeWidth={2} name="Transfusions" />
                    <Line key="referrals" type="monotone" dataKey="referrals" stroke="#8b5cf6" strokeWidth={2} name="Referrals" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">10-Day Blood Demand Forecast (O+)</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={mockDemandForecast}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 9 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area key="predicted" type="monotone" dataKey="predicted" stroke="#3b82f6" fill="#dbeafe" name="Predicted" />
                    <Area key="actual" type="monotone" dataKey="actual" stroke="#22c55e" fill="#dcfce7" name="Actual" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Weekly OPD Consultations</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={weeklyOPDData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Bar key="consultations" dataKey="consultations" fill="#3b82f6" name="OPD" radius={[3,3,0,0]} />
                    <Bar key="referred" dataKey="referred" fill="#f97316" name="Referred" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Disease Surveillance (Wk 23)</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={mockDiseaseReports.map(d => ({ name: d.disease.split(' ').slice(0,2).join(' '), cases: d.cases }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" tick={{ fontSize: 9 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="cases" fill="#ef4444" name="Cases" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Health Program Summary */}
            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Health Program Indicators (June 2026)</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Immunization Coverage', value: '78%', target: '95%', status: 'below', color: 'orange' },
                  { label: 'Prenatal Coverage (4+ visits)', value: '82%', target: '90%', status: 'below', color: 'yellow' },
                  { label: 'FP Prevalence Rate', value: '64%', target: '60%', status: 'met', color: 'green' },
                  { label: 'TB Treatment Success', value: '91%', target: '85%', status: 'met', color: 'green' },
                  { label: 'SAM Beneficiaries Covered', value: '100%', target: '100%', status: 'met', color: 'green' },
                  { label: 'Blood Adequacy Rate', value: '65%', target: '80%', status: 'below', color: 'red' },
                  { label: 'Facility-Based Delivery', value: '88%', target: '90%', status: 'below', color: 'yellow' },
                  { label: 'Sanitation Compliance', value: '79%', target: '85%', status: 'below', color: 'orange' },
                ].map((ind, i) => (
                  <div key={i} className="p-3 rounded-xl border border-gray-100 bg-gray-50">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${ind.status === 'met' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>{ind.status === 'met' ? 'Target Met' : 'Below Target'}</span>
                    </div>
                    <p className={`text-2xl font-black ${ind.color === 'green' ? 'text-green-600' : ind.color === 'yellow' ? 'text-yellow-600' : ind.color === 'orange' ? 'text-orange-600' : 'text-red-600'}`}>{ind.value}</p>
                    <p className="text-xs font-semibold text-gray-700">{ind.label}</p>
                    <p className="text-xs text-gray-400">Target: {ind.target}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ML Model Performance */}
            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Activity className="w-4 h-4 text-purple-600" /> ML Model Performance Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[{ model: 'Random Forest', metric: 'Donor Response Prediction', accuracy: '87.3%', f1: 'F1: 0.84', color: 'blue' }, { model: 'K-Means Clustering', metric: 'Donor Behavioral Segmentation', accuracy: '3 clusters', f1: 'Silhouette: 0.72', color: 'green' }, { model: 'Prophet/ARIMA', metric: 'Blood Demand Forecasting', accuracy: 'MAE: 2.1', f1: 'MAPE: 8.4%', color: 'orange' }, { model: 'OSRM Routing', metric: 'ETA Estimation', accuracy: '±4 min', f1: 'Avg: 25 km/h', color: 'purple' }].map((m, i) => (
                  <div key={i} className="p-3 rounded-xl border border-gray-100 bg-gray-50">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${m.color === 'blue' ? 'bg-blue-100 text-blue-700' : m.color === 'green' ? 'bg-green-100 text-green-700' : m.color === 'orange' ? 'bg-orange-100 text-orange-700' : 'bg-purple-100 text-purple-700'}`}>{m.model}</span>
                    <p className="font-semibold text-gray-900 text-sm mt-2">{m.metric}</p>
                    <p className="text-xs text-gray-500">Accuracy: <strong>{m.accuracy}</strong></p>
                    <p className="text-xs text-gray-500">{m.f1}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* New Blood Request Modal */}
      {showNewRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Activity className="w-5 h-5 text-red-600" /> New Blood Request</h2>
              <button onClick={() => setShowNewRequest(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form className="p-5 space-y-4" onSubmit={e => { e.preventDefault(); setShowNewRequest(false); }}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Blood Type</label>
                  <select value={newRequest.bloodType} onChange={e => setNewRequest({ ...newRequest, bloodType: e.target.value as BloodType })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500" required>
                    <option value="">Select</option>
                    {bloodTypes.map(bt => <option key={bt} value={bt}>{bt}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Quantity (units)</label>
                  <input type="number" min="1" max="10" value={newRequest.quantity} onChange={e => setNewRequest({ ...newRequest, quantity: parseInt(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Urgency Level</label>
                <select value={newRequest.urgency} onChange={e => setNewRequest({ ...newRequest, urgency: e.target.value as UrgencyLevel })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500">
                  {(['critical', 'urgent', 'moderate', 'scheduled'] as UrgencyLevel[]).map(u => <option key={u} value={u}>{u.charAt(0).toUpperCase() + u.slice(1)}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Select Patient</label>
                <select value={newRequest.patientId} onChange={e => setNewRequest({ ...newRequest, patientId: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500">
                  <option value="">Select patient</option>
                  {mockPatients.filter(p => p.status === 'admitted').map(p => <option key={p.id} value={p.id}>{p.name} ({p.bloodType})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Clinical Indication</label>
                <textarea rows={2} value={newRequest.patientInfo} onChange={e => setNewRequest({ ...newRequest, patientInfo: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500" placeholder="Describe the medical reason..." required />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowNewRequest(false)} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Blood Drive Modal */}
      {showNewDrive && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Calendar className="w-5 h-5 text-green-600" /> Schedule Blood Drive</h2>
              <button onClick={() => setShowNewDrive(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form className="p-5 space-y-4" onSubmit={e => { e.preventDefault(); setShowNewDrive(false); }}>
              <div><label className="block text-sm font-semibold text-gray-700 mb-1">Drive Title</label><input type="text" value={newDrive.title} onChange={e => setNewDrive({ ...newDrive, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="e.g. Barangay X Community Blood Drive" required /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Barangay</label><select value={newDrive.barangay} onChange={e => setNewDrive({ ...newDrive, barangay: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" required><option value="">Select</option>{RHU_INFO.catchmentBarangays.map(b => <option key={b} value={b}>{b}</option>)}</select></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Target Donors</label><input type="number" min="10" value={newDrive.targetDonors} onChange={e => setNewDrive({ ...newDrive, targetDonors: parseInt(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              </div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-1">Venue</label><input type="text" value={newDrive.venue} onChange={e => setNewDrive({ ...newDrive, venue: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Barangay Hall, Chapel, School" required /></div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Date</label><input type="date" value={newDrive.date} onChange={e => setNewDrive({ ...newDrive, date: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" required /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Start</label><input type="time" value={newDrive.startTime} onChange={e => setNewDrive({ ...newDrive, startTime: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">End</label><input type="time" value={newDrive.endTime} onChange={e => setNewDrive({ ...newDrive, endTime: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              </div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-1">Coordinator</label><input type="text" value={newDrive.coordinator} onChange={e => setNewDrive({ ...newDrive, coordinator: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="BHW or Staff coordinator" required /></div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowNewDrive(false)} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700">Schedule Drive</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Referral Modal */}
      {showReferralModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Send className="w-5 h-5 text-purple-600" /> Create Referral</h2>
              <button onClick={() => setShowReferralModal(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <form className="p-5 space-y-4" onSubmit={e => { e.preventDefault(); setShowReferralModal(false); }}>
              <div><label className="block text-sm font-semibold text-gray-700 mb-1">Patient</label><select value={newReferral.patientId} onChange={e => setNewReferral({ ...newReferral, patientId: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" required><option value="">Select patient</option>{mockPatients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.bloodType})</option>)}</select></div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-1">Refer To</label><select value={newReferral.referredTo} onChange={e => setNewReferral({ ...newReferral, referredTo: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" required><option value="">Select facility</option><option value="Nasugbu District Hospital">Nasugbu District Hospital</option><option value="Batangas Provincial Hospital">Batangas Provincial Hospital</option><option value="Philippine Red Cross - Batangas">PRC Batangas Chapter (Blood)</option><option value="San Pablo City General Hospital">San Pablo City General Hospital</option></select></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Urgency</label><select value={newReferral.urgency} onChange={e => setNewReferral({ ...newReferral, urgency: e.target.value as UrgencyLevel })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">{(['critical', 'urgent', 'moderate', 'scheduled'] as UrgencyLevel[]).map(u => <option key={u} value={u}>{u.charAt(0).toUpperCase() + u.slice(1)}</option>)}</select></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-1">Units Needed</label><input type="number" min="1" value={newReferral.unitsNeeded} onChange={e => setNewReferral({ ...newReferral, unitsNeeded: parseInt(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" /></div>
              </div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-1">Reason for Referral</label><textarea rows={3} value={newReferral.reason} onChange={e => setNewReferral({ ...newReferral, reason: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" placeholder="Clinical reason for referring this patient..." required /></div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowReferralModal(false)} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700">Send Referral</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
