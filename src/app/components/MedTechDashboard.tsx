import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FlaskConical, Home, LogOut, Plus, Eye,
  AlertTriangle, Calendar, ClipboardList, Activity,
  HeartPulse, Download, TestTube, CheckCircle,
  FileText, Package, Send, AlertCircle
} from 'lucide-react';
import { RHU_INFO } from '../utils/mockData';

const TABS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'rapid', label: 'Rapid Tests', icon: TestTube },
  { id: 'referrals', label: 'Specimen Referrals', icon: Send },
  { id: 'supplies', label: 'Test Supplies', icon: Package },
  { id: 'reports', label: 'Reports', icon: FileText },
];

// Rapid Diagnostic Tests done at RHU level (no equipment needed)
const MOCK_RAPID_TESTS = [
  { id: 'RDT-2026-041', patient: 'Lourdes Bautista', age: 42, barangay: 'Halang', test: 'Blood Glucose (Glucometer)', result: '9.2 mmol/L', flag: 'high', referenceRange: '3.9–5.5 mmol/L', requestedBy: 'Dr. Maria C. Santos', date: '2026-06-10', status: 'released' },
  { id: 'RDT-2026-040', patient: 'Cristina Magpayo', age: 28, barangay: 'San Jose', test: 'HBsAg Rapid Test', result: 'Non-reactive', flag: 'normal', referenceRange: 'Non-reactive', requestedBy: 'Midwife Rosario Peralta', date: '2026-06-10', status: 'released' },
  { id: 'RDT-2026-039', patient: 'Cristina Magpayo', age: 28, barangay: 'San Jose', test: 'VDRL Rapid Test', result: 'Non-reactive', flag: 'normal', referenceRange: 'Non-reactive', requestedBy: 'Midwife Rosario Peralta', date: '2026-06-10', status: 'released' },
  { id: 'RDT-2026-038', patient: 'Jasmin Villafuerte', age: 17, barangay: 'Poblacion', test: 'Pregnancy Test (HCG Urine)', result: 'Positive', flag: 'notable', referenceRange: 'N/A', requestedBy: 'Midwife Rosario Peralta', date: '2026-06-10', status: 'released' },
  { id: 'RDT-2026-037', patient: 'Maricel Sta. Cruz', age: 19, barangay: 'San Jose', test: 'Urinalysis Dipstick', result: 'Nitrite +, WBC +', flag: 'abnormal', referenceRange: 'Negative all', requestedBy: 'Dr. Maria C. Santos', date: '2026-06-09', status: 'released' },
  { id: 'RDT-2026-036', patient: 'Carlos Soriano', age: 38, barangay: 'Halang', test: 'Dengue NS1 Antigen', result: 'Positive', flag: 'abnormal', referenceRange: 'Negative', requestedBy: 'Dr. Joseph T. Ramos', date: '2026-06-09', status: 'released' },
  { id: 'RDT-2026-035', patient: 'Pedro Reyes', age: 52, barangay: 'Mabini', test: 'HIV Rapid Test', result: 'Non-reactive', flag: 'normal', referenceRange: 'Non-reactive', requestedBy: 'Dr. Maria C. Santos', date: '2026-06-09', status: 'released' },
  { id: 'RDT-2026-034', patient: 'Danilo Espiritu', age: 44, barangay: 'Poblacion', test: 'TB Sputum (for referral)', result: 'Collected — pending GeneXpert', flag: 'pending', referenceRange: 'N/A', requestedBy: 'Dr. Maria C. Santos', date: '2026-06-08', status: 'for-referral' },
];

// Specimens collected at RHU and referred to higher facilities
const MOCK_REFERRALS = [
  { id: 'SPR-2026-012', patient: 'Danilo Espiritu', age: 44, test: 'TB Sputum — GeneXpert MTB/RIF', referredTo: 'Batangas Provincial Hospital DOTS Center', date: '2026-06-08', status: 'pending', result: 'Awaiting', notes: 'Suspected PTB, smear negative' },
  { id: 'SPR-2026-011', patient: 'Carmelita Pascua', age: 38, test: 'TB Sputum — Drug Sensitivity Test', referredTo: 'Batangas Provincial Hospital', date: '2026-06-01', status: 'result-received', result: 'GeneXpert: MTB detected, Rifampicin sensitive', notes: 'TB Relapse case' },
  { id: 'SPR-2026-010', patient: 'Ricardo Dimayuga', age: 65, test: 'Troponin I & 12-lead ECG', referredTo: 'Batangas Provincial Hospital — Cardiology', date: '2026-06-10', status: 'pending', result: 'Awaiting', notes: 'Chest pain, rule out ACS' },
  { id: 'SPR-2026-009', patient: 'Natividad Soriano', age: 55, test: 'HbA1c, Lipid Profile, Creatinine', referredTo: 'CHD IV-A Reference Lab', date: '2026-06-05', status: 'result-received', result: 'HbA1c: 8.4%, LDL: 4.1 mmol/L', notes: 'DM monitoring' },
  { id: 'SPR-2026-008', patient: 'Florencia Ramos', age: 35, test: 'Pap Smear', referredTo: 'Batangas Provincial Hospital — OB-GYN', date: '2026-05-28', status: 'result-received', result: 'NILM — Normal', notes: 'Routine prenatal screening' },
];

// Test kits and supplies (no machines — just consumables)
const MOCK_SUPPLIES = [
  { id: 'SUP-001', name: 'HBsAg Rapid Test Kit', category: 'Serology RDT', stock: 12, unit: 'kits', reorderLevel: 20, expiryDate: '2026-08-15', status: 'low', source: 'DOH' },
  { id: 'SUP-002', name: 'HIV Rapid Test (Determine)', category: 'Serology RDT', stock: 20, unit: 'kits', reorderLevel: 10, expiryDate: '2027-01-31', status: 'adequate', source: 'DOH' },
  { id: 'SUP-003', name: 'VDRL Rapid Test', category: 'Serology RDT', stock: 5, unit: 'kits', reorderLevel: 10, expiryDate: '2026-07-31', status: 'critical', source: 'DOH' },
  { id: 'SUP-004', name: 'Dengue NS1 Rapid Test', category: 'Serology RDT', stock: 18, unit: 'kits', reorderLevel: 10, expiryDate: '2026-10-31', status: 'adequate', source: 'DOH' },
  { id: 'SUP-005', name: 'Pregnancy Test (HCG Urine)', category: 'Immunology RDT', stock: 35, unit: 'kits', reorderLevel: 15, expiryDate: '2026-12-31', status: 'adequate', source: 'DOH' },
  { id: 'SUP-006', name: 'Malaria RDT', category: 'Parasitology RDT', stock: 8, unit: 'kits', reorderLevel: 10, expiryDate: '2026-09-30', status: 'low', source: 'DOH' },
  { id: 'SUP-007', name: 'Urinalysis Dipsticks', category: 'Urinalysis', stock: 180, unit: 'strips', reorderLevel: 50, expiryDate: '2026-09-30', status: 'adequate', source: 'CHD IV-A' },
  { id: 'SUP-008', name: 'Blood Glucose Strips (Glucometer)', category: 'Clinical Chem', stock: 220, unit: 'strips', reorderLevel: 100, expiryDate: '2026-11-30', status: 'adequate', source: 'CHD IV-A' },
  { id: 'SUP-009', name: 'Lancets (finger prick)', category: 'Specimen', stock: 500, unit: 'pcs', reorderLevel: 200, expiryDate: '2028-01-01', status: 'adequate', source: 'CHD IV-A' },
  { id: 'SUP-010', name: 'Sputum Collection Cups', category: 'TB / Specimen', stock: 30, unit: 'cups', reorderLevel: 20, expiryDate: '2028-01-01', status: 'adequate', source: 'NTP / CHD' },
  { id: 'SUP-011', name: 'Blood Collection Tubes (EDTA)', category: 'Specimen', stock: 45, unit: 'tubes', reorderLevel: 30, expiryDate: '2026-12-31', status: 'adequate', source: 'CHD IV-A' },
  { id: 'SUP-012', name: 'Specimen Transport Medium', category: 'Specimen', stock: 6, unit: 'sets', reorderLevel: 10, expiryDate: '2026-08-31', status: 'critical', source: 'CHD IV-A' },
];

const MONTHLY_TESTS = [
  { test: 'Pregnancy (HCG)', count: 28 },
  { test: 'Urinalysis', count: 38 },
  { test: 'Blood Glucose', count: 45 },
  { test: 'HBsAg', count: 22 },
  { test: 'HIV Rapid', count: 15 },
  { test: 'VDRL', count: 20 },
  { test: 'Dengue NS1', count: 8 },
  { test: 'Sputum Collect', count: 6 },
];

export function MedTechDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const todayTests = MOCK_RAPID_TESTS.filter(r => r.date === '2026-06-10').length;
  const abnormalResults = MOCK_RAPID_TESTS.filter(r => r.flag === 'abnormal' || r.flag === 'notable').length;
  const pendingReferrals = MOCK_REFERRALS.filter(r => r.status === 'pending').length;
  const criticalSupplies = MOCK_SUPPLIES.filter(s => s.status === 'critical').length;
  const lowSupplies = MOCK_SUPPLIES.filter(s => s.status === 'low').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-violet-700 to-purple-800 text-white shadow-xl sticky top-0 z-40">
        <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold">Medical Technologist Portal</h1>
              <p className="text-xs text-violet-200">{RHU_INFO?.name ?? 'Nasugbu RHU'} — Rapid Diagnostics</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
              <HeartPulse className="w-4 h-4 text-violet-200" />
              <span className="text-sm font-semibold">RHU Med Tech</span>
            </div>
            <button onClick={() => navigate('/rhu/login')} className="p-2 rounded-lg hover:bg-white/10">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="hidden sm:flex px-4 gap-1 overflow-x-auto pb-0.5 scrollbar-hide">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg whitespace-nowrap flex-shrink-0 transition-all ${activeTab === tab.id ? 'bg-white text-violet-700' : 'text-violet-100 hover:bg-white/10'}`}>
                <Icon className="w-3.5 h-3.5" />{tab.label}
              </button>
            );
          })}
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
                className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${active ? 'text-violet-600' : 'text-gray-400'}`}>
                {active && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-violet-500 rounded-full" />}
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="max-w-6xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-28 sm:pb-6">

        {/* ======== OVERVIEW ======== */}
        {activeTab === 'overview' && (
          <div className="space-y-4 sm:space-y-5">
            {(criticalSupplies > 0) && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-red-800 text-sm">{criticalSupplies} test kit(s) critically low — request resupply immediately</p>
                  <p className="text-sm text-red-700">{MOCK_SUPPLIES.filter(s => s.status === 'critical').map(s => s.name).join(' · ')}</p>
                </div>
                <button onClick={() => setActiveTab('supplies')} className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg whitespace-nowrap ml-auto">View</button>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Today's RDTs", value: todayTests, sub: 'tests performed', color: 'text-violet-600' },
                { label: 'Abnormal Results', value: abnormalResults, sub: 'need follow-up', color: 'text-orange-600' },
                { label: 'Pending Referrals', value: pendingReferrals, sub: 'specimen referrals', color: 'text-blue-600' },
                { label: 'Low/Critical Kits', value: criticalSupplies + lowSupplies, sub: `${criticalSupplies} critical`, color: 'text-red-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-sm font-bold text-gray-800">{s.label}</p>
                  <p className="text-xs text-gray-400">{s.sub}</p>
                </div>
              ))}
            </div>

            {/* Available RDTs info */}
            <div className="bg-violet-50 border border-violet-100 rounded-xl p-4">
              <p className="text-sm font-bold text-violet-900 mb-2 flex items-center gap-2"><TestTube className="w-4 h-4" /> Available Rapid Diagnostic Tests at this RHU</p>
              <div className="flex flex-wrap gap-2">
                {['Blood Glucose (Glucometer)', 'Urinalysis Dipstick', 'Pregnancy Test (HCG)', 'HBsAg Rapid', 'HIV Rapid Test', 'VDRL Rapid', 'Dengue NS1 RDT', 'Malaria RDT', 'TB Sputum Collection'].map((t, i) => (
                  <span key={i} className="text-xs bg-white border border-violet-200 text-violet-700 px-2.5 py-1 rounded-full font-semibold">{t}</span>
                ))}
              </div>
              <p className="text-xs text-violet-600 mt-2">* Samples requiring CBC, culture, or advanced chemistry are collected and referred to higher facilities.</p>
            </div>

            {/* Today's results */}
            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900 flex items-center gap-2"><ClipboardList className="w-4 h-4 text-violet-600" /> Today's Rapid Tests</h3>
                <button onClick={() => setActiveTab('rapid')} className="text-xs text-violet-600 hover:underline">View all →</button>
              </div>
              <div className="space-y-2">
                {MOCK_RAPID_TESTS.filter(r => r.date === '2026-06-10').map(rdt => (
                  <div key={rdt.id} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${rdt.flag === 'abnormal' || rdt.flag === 'notable' ? 'bg-orange-500' : rdt.flag === 'pending' ? 'bg-blue-400' : 'bg-green-500'}`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">{rdt.patient}</p>
                      <p className="text-xs text-gray-500 truncate">{rdt.test}</p>
                    </div>
                    <span className={`text-xs font-bold flex-shrink-0 ${rdt.flag === 'abnormal' ? 'text-orange-600' : rdt.flag === 'notable' ? 'text-blue-600' : 'text-green-600'}`}>{rdt.result}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======== RAPID TESTS ======== */}
        {activeTab === 'rapid' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><TestTube className="w-5 h-5 text-violet-600" /> Rapid Diagnostic Test Log</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-violet-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-violet-700">
                <Plus className="w-4 h-4" /> Record RDT
              </button>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">Critical/abnormal results must be reported immediately to the requesting physician. Document corrective actions for invalid results.</p>
            </div>
            <div className="space-y-3">
              {MOCK_RAPID_TESTS.map(rdt => (
                <div key={rdt.id} className={`bg-white rounded-xl p-4 shadow-sm border ${rdt.flag === 'abnormal' ? 'border-orange-200' : rdt.flag === 'notable' ? 'border-blue-200' : 'border-gray-100'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-mono text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{rdt.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${rdt.flag === 'normal' ? 'bg-green-100 text-green-700' : rdt.flag === 'notable' ? 'bg-blue-100 text-blue-700' : rdt.flag === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-orange-100 text-orange-700'}`}>
                          {rdt.flag === 'normal' ? 'Normal' : rdt.flag === 'notable' ? 'Notable' : rdt.flag === 'pending' ? 'For Referral' : 'Abnormal'}
                        </span>
                      </div>
                      <p className="font-bold text-gray-900">{rdt.patient}, {rdt.age}y · {rdt.barangay}</p>
                      <p className="text-xs text-violet-600 font-semibold mt-0.5">{rdt.test}</p>
                      <div className="flex items-center gap-3 mt-1 text-sm">
                        <span className={`font-bold ${rdt.flag !== 'normal' && rdt.flag !== 'pending' ? 'text-orange-600' : 'text-gray-800'}`}>{rdt.result}</span>
                        {rdt.referenceRange !== 'N/A' && <span className="text-xs text-gray-400">Ref: {rdt.referenceRange}</span>}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">By: {rdt.requestedBy} · {rdt.date}</p>
                    </div>
                    <button className="p-1.5 hover:bg-gray-50 rounded flex-shrink-0"><Eye className="w-4 h-4 text-gray-500" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======== SPECIMEN REFERRALS ======== */}
        {activeTab === 'referrals' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Send className="w-5 h-5 text-blue-600" /> Specimen Referrals</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700">
                <Plus className="w-4 h-4" /> New Referral
              </button>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-sm font-bold text-blue-900 mb-1">Specimen Referral Flow</p>
              <p className="text-xs text-blue-700">Specimens requiring CBC, culture, HbA1c, lipid profile, and other tests not doable at RHU level are collected here and sent to higher facilities (CHD IV-A Reference Lab, Batangas Provincial Hospital).</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Pending', value: pendingReferrals, color: 'text-yellow-600' },
                { label: 'Result Received', value: MOCK_REFERRALS.filter(r => r.status === 'result-received').length, color: 'text-green-600' },
                { label: 'Total (June)', value: MOCK_REFERRALS.length, color: 'text-blue-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {MOCK_REFERRALS.map(ref => (
                <div key={ref.id} className={`bg-white rounded-xl p-4 shadow-sm border ${ref.status === 'pending' ? 'border-yellow-200 bg-yellow-50/20' : 'border-gray-100'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-mono text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{ref.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${ref.status === 'result-received' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {ref.status === 'result-received' ? '✓ Result Received' : '⏳ Pending'}
                        </span>
                      </div>
                      <p className="font-bold text-gray-900">{ref.patient}, {ref.age}y</p>
                      <p className="text-xs text-blue-600 font-semibold mt-0.5">{ref.test}</p>
                      <p className="text-xs text-gray-500 mt-0.5">→ {ref.referredTo}</p>
                      {ref.status === 'result-received' && (
                        <p className="text-xs text-green-700 mt-1 font-semibold">Result: {ref.result}</p>
                      )}
                      <p className="text-xs text-gray-400 mt-1">{ref.notes} · {ref.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======== TEST SUPPLIES ======== */}
        {activeTab === 'supplies' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Package className="w-5 h-5 text-teal-600" /> Test Kit & Supply Inventory</h2>
              <button className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-600 hover:bg-gray-50">
                <Download className="w-4 h-4" /> Request Resupply
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Critical', value: criticalSupplies, color: 'text-red-600', bg: 'bg-red-50' },
                { label: 'Low Stock', value: lowSupplies, color: 'text-orange-600', bg: 'bg-orange-50' },
                { label: 'Adequate', value: MOCK_SUPPLIES.filter(s => s.status === 'adequate').length, color: 'text-green-600', bg: 'bg-green-50' },
              ].map((s, i) => (
                <div key={i} className={`${s.bg} rounded-xl p-3 sm:p-4 border border-white shadow-sm`}>
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-700 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
              <table className="w-full text-sm min-w-[560px]">
                <thead className="bg-gray-50"><tr>
                  {['Test Kit / Supply', 'Category', 'Stock', 'Reorder At', 'Expiry', 'Status'].map(h => (
                    <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {MOCK_SUPPLIES.map(s => (
                    <tr key={s.id} className={`hover:bg-gray-50 ${s.status === 'critical' ? 'bg-red-50/30' : s.status === 'low' ? 'bg-orange-50/30' : ''}`}>
                      <td className="px-3 py-2.5 font-semibold text-gray-900">{s.name}</td>
                      <td className="px-3 py-2.5 text-xs text-gray-600">{s.category}</td>
                      <td className="px-3 py-2.5 font-bold text-gray-900">{s.stock} <span className="text-xs font-normal text-gray-400">{s.unit}</span></td>
                      <td className="px-3 py-2.5 text-xs text-gray-500">{s.reorderLevel} {s.unit}</td>
                      <td className="px-3 py-2.5 text-xs text-gray-500">{s.expiryDate}</td>
                      <td className="px-3 py-2.5">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${s.status === 'critical' ? 'bg-red-100 text-red-700' : s.status === 'low' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                          {s.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ======== REPORTS ======== */}
        {activeTab === 'reports' && (
          <div className="space-y-4">
            <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><FileText className="w-5 h-5 text-gray-600" /> RDT Monthly Reports</h2>
            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Tests Performed — June 2026</h3>
              <div className="space-y-3">
                {MONTHLY_TESTS.map((t, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm text-gray-700 w-40 flex-shrink-0">{t.test}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-2.5">
                      <div className="h-2.5 bg-violet-500 rounded-full" style={{ width: `${(t.count / 50) * 100}%` }}></div>
                    </div>
                    <span className="text-sm font-bold text-gray-800 w-8 text-right">{t.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100 space-y-3">
                <h3 className="font-bold text-gray-900">Monthly Summary</h3>
                {[
                  { label: 'Total RDTs Performed', value: MONTHLY_TESTS.reduce((s, t) => s + t.count, 0) },
                  { label: 'Specimens Referred', value: MOCK_REFERRALS.length },
                  { label: 'Abnormal Results Flagged', value: abnormalResults },
                  { label: 'Test Kits Used (est.)', value: 182 },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-gray-600">{s.label}</span>
                    <span className="text-sm font-bold text-gray-900">{s.value}</span>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100 space-y-3">
                <h3 className="font-bold text-gray-900">Referral Facilities</h3>
                {[
                  { facility: 'CHD IV-A Reference Lab', count: 2, note: 'HbA1c, Lipid Profile' },
                  { facility: 'Batangas Provincial Hospital', count: 2, note: 'GeneXpert, Cardiology' },
                  { facility: 'OB-GYN Dept (BMC)', count: 1, note: 'Pap Smear' },
                ].map((r, i) => (
                  <div key={i} className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-semibold text-gray-800">{r.facility}</p>
                    <div className="flex items-center justify-between mt-0.5">
                      <p className="text-xs text-gray-500">{r.note}</p>
                      <span className="text-xs font-bold text-blue-600">{r.count} referrals</span>
                    </div>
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
