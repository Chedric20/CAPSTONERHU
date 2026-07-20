import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity, Users, Home, LogOut, Plus, Download, Eye,
  AlertTriangle, CheckCircle, ShieldAlert, Scale,
  Microscope, TestTube, UserCheck, ChevronDown, ChevronUp,
  ClipboardList, HeartPulse, Stethoscope
} from 'lucide-react';
import {
  mockOPDConsultations, mockImmunizations, mockNutritionCases,
  mockTBCases, mockDiseaseReports, mockBHWs, mockPatients, RHU_INFO
} from '../utils/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TABS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'opd', label: 'OPD Triage', icon: Stethoscope },
  { id: 'patients', label: 'Patient Records', icon: ClipboardList },
  { id: 'immunization', label: 'Immunization', icon: TestTube },
  { id: 'nutrition', label: 'Nutrition (OPT+)', icon: Scale },
  { id: 'tb', label: 'TB-DOTS', icon: Microscope },
  { id: 'disease', label: 'Disease Surveillance', icon: ShieldAlert },
  { id: 'bhw', label: 'BHW Management', icon: UserCheck },
];

export function NurseDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedTB, setExpandedTB] = useState<string | null>(null);

  const activeTB = mockTBCases.filter(t => t.outcome === 'on_treatment').length;
  const samCases = mockNutritionCases.filter(n => n.classification === 'SAM').length;
  const mamCases = mockNutritionCases.filter(n => n.classification === 'MAM').length;
  const dengueCases = mockDiseaseReports.find(d => d.disease.includes('Dengue'))?.cases ?? 0;
  const overdueVax = mockImmunizations.filter(i => i.status === 'overdue').length;
  const activeBHW = mockBHWs.filter(b => b.activeStatus).length;

  const diseaseChartData = mockDiseaseReports.map(d => ({
    name: d.disease.split(' ').slice(0, 2).join(' '),
    cases: d.cases,
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-green-600 to-teal-700 text-white shadow-xl sticky top-0 z-40">
        <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold">Public Health Nurse Portal</h1>
              <p className="text-xs text-green-200">{RHU_INFO?.name ?? 'Nasugbu RHU'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
              <HeartPulse className="w-4 h-4 text-green-200" />
              <span className="text-sm font-semibold">RN Clara Mendez</span>
            </div>
            <button onClick={() => navigate('/rhu/login')} className="p-2 rounded-lg hover:bg-white/10">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="hidden sm:flex px-4 gap-1 overflow-x-auto pb-0.5">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg whitespace-nowrap flex-shrink-0 transition-all ${activeTab === tab.id ? 'bg-white text-green-700' : 'text-green-100 hover:bg-white/10'}`}>
                <Icon className="w-3.5 h-3.5" />{tab.label}
              </button>
            );
          })}
        </div>      </header>


      {/* Bottom Tab Bar — mobile only */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
        <div className="flex items-stretch">
              <button key="overview" onClick={() => setActiveTab('overview')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'overview' ? 'text-green-600' : 'text-gray-400'}`}>
                {activeTab === 'overview' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-green-500 rounded-full" />}
                <Home className={`w-5 h-5 ${activeTab === 'overview' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Overview</span>
              </button>
              <button key="opd" onClick={() => setActiveTab('opd')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'opd' ? 'text-green-600' : 'text-gray-400'}`}>
                {activeTab === 'opd' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-green-500 rounded-full" />}
                <Stethoscope className={`w-5 h-5 ${activeTab === 'opd' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">OPD</span>
              </button>
              <button key="immunization" onClick={() => setActiveTab('immunization')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'immunization' ? 'text-green-600' : 'text-gray-400'}`}>
                {activeTab === 'immunization' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-green-500 rounded-full" />}
                <TestTube className={`w-5 h-5 ${activeTab === 'immunization' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Immunize</span>
              </button>
              <button key="nutrition" onClick={() => setActiveTab('nutrition')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'nutrition' ? 'text-green-600' : 'text-gray-400'}`}>
                {activeTab === 'nutrition' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-green-500 rounded-full" />}
                <Scale className={`w-5 h-5 ${activeTab === 'nutrition' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Nutrition</span>
              </button>
              <button key="tb" onClick={() => setActiveTab('tb')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'tb' ? 'text-green-600' : 'text-gray-400'}`}>
                {activeTab === 'tb' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-green-500 rounded-full" />}
                <Microscope className={`w-5 h-5 ${activeTab === 'tb' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">TB-DOTS</span>
              </button>
              <button key="disease" onClick={() => setActiveTab('disease')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'disease' ? 'text-green-600' : 'text-gray-400'}`}>
                {activeTab === 'disease' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-green-500 rounded-full" />}
                <ShieldAlert className={`w-5 h-5 ${activeTab === 'disease' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Disease</span>
              </button>
              <button key="bhw" onClick={() => setActiveTab('bhw')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'bhw' ? 'text-green-600' : 'text-gray-400'}`}>
                {activeTab === 'bhw' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-green-500 rounded-full" />}
                <UserCheck className={`w-5 h-5 ${activeTab === 'bhw' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">BHW</span>
              </button>
        </div>
      </nav>


      <main className="max-w-6xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-28 sm:pb-6">

        {activeTab === 'overview' && (
          <div className="space-y-4 sm:space-y-5">
            {dengueCases > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-bold text-red-800 text-sm">Dengue Alert — Active Cluster</p>
                  <p className="text-sm text-red-700">{dengueCases} dengue cases reported in Week 23. Halang and Mabini barangays. Fogging and case investigation ongoing.</p>
                </div>
                <button onClick={() => setActiveTab('disease')} className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg whitespace-nowrap">View PIDSR</button>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Today's OPD", value: mockOPDConsultations.filter(c => c.date === '2026-06-10').length, sub: 'consultations', color: 'text-blue-600', tab: 'opd' },
                { label: 'Admitted Patients', value: mockPatients.filter(p => p.status === 'admitted').length, sub: 'in-ward', color: 'text-purple-600', tab: 'patients' },
                { label: 'Active TB Cases', value: activeTB, sub: 'on DOTS', color: 'text-orange-600', tab: 'tb' },
                { label: 'Malnourished', value: samCases + mamCases, sub: `${samCases} SAM / ${mamCases} MAM`, color: 'text-yellow-600', tab: 'nutrition' },
              ].map((s, i) => (
                <button key={i} onClick={() => setActiveTab(s.tab)} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-left hover:shadow-md transition-all">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-sm font-bold text-gray-800">{s.label}</p>
                  <p className="text-xs text-gray-400">{s.sub}</p>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Dengue Cases (Wk 23)', value: dengueCases, color: 'text-red-600', tab: 'disease' },
                { label: 'Overdue Vaccines', value: overdueVax, color: 'text-orange-600', tab: 'immunization' },
                { label: 'Active BHWs', value: activeBHW, color: 'text-teal-600', tab: 'bhw' },
                { label: 'TB Completed', value: mockTBCases.filter(t => t.outcome === 'treatment_completed').length, color: 'text-green-600', tab: 'tb' },
              ].map((s, i) => (
                <button key={i} onClick={() => setActiveTab(s.tab)} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 text-center hover:shadow-md transition-all">
                  <p className={`text-xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-600">{s.label}</p>
                </button>
              ))}
            </div>

            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Disease Surveillance (Week 23)</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={diseaseChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar key="cases" dataKey="cases" fill="#ef4444" radius={[3,3,0,0]} name="Cases" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'opd' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Stethoscope className="w-5 h-5 text-blue-600" /> OPD Triage & Nursing Log</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700"><Plus className="w-4 h-4" /> New Patient</button>
            </div>
            <div className="space-y-3">
              {mockOPDConsultations.map(c => (
                <div key={c.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-900">{c.patientName}, {c.age}y/{c.gender[0]}</p>
                      <p className="text-sm text-gray-600">{c.chiefComplaint}</p>
                      <p className="text-xs text-gray-400">{c.barangay} · {c.date}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{c.icd10}</span>
                      <div className="mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${c.disposition === 'referred' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{c.disposition}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-50 grid grid-cols-5 gap-2 text-xs">
                    {Object.entries(c.vitals).map(([k, v]) => (
                      <div key={k} className="bg-gray-50 rounded p-1.5 text-center">
                        <p className="text-gray-400 uppercase font-semibold" style={{ fontSize: 9 }}>{k === 'bp' ? 'BP' : k === 'temp' ? 'Temp' : k === 'weight' ? 'Wt' : k === 'rr' ? 'RR' : 'HR'}</p>
                        <p className="font-bold text-gray-800">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {c.medications.map((m, i) => <span key={i} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-full">{m}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><ClipboardList className="w-5 h-5 text-purple-600" /> Patient Records</h2>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-gray-50"><tr>{['ID', 'Patient', 'Age/Sex', 'Blood Type', 'Barangay', 'Diagnosis', 'Admitted', 'Status'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {mockPatients.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{p.id}</td>
                      <td className="px-4 py-3"><p className="font-semibold text-gray-900 whitespace-nowrap">{p.name}</p>{p.philhealthNo && <p className="text-xs text-gray-400">{p.philhealthNo}</p>}</td>
                      <td className="px-3 py-2.5 text-gray-600">{p.age}y / {p.gender[0]}</td>
                      <td className="px-4 py-3"><span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">{p.bloodType}</span></td>
                      <td className="px-3 py-2.5 text-gray-600">{p.barangay}</td>
                      <td className="px-4 py-3 text-xs text-gray-700 max-w-[180px] truncate">{p.diagnosis}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{p.admissionDate}</td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${p.status === 'admitted' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{p.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'immunization' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><TestTube className="w-5 h-5 text-indigo-600" /> EPI Immunization Monitoring</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'On Schedule', value: mockImmunizations.filter(i => i.status === 'on_schedule').length, color: 'text-green-600' },
                { label: 'Due This Month', value: mockImmunizations.filter(i => i.status === 'due').length, color: 'text-yellow-600' },
                { label: 'Overdue', value: overdueVax, color: 'text-red-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {mockImmunizations.map(child => (
                <div key={child.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-gray-900">{child.childName}</p>
                    <p className="text-xs text-gray-500">Mother: {child.motherName} · {child.barangay} · BHW: {child.bhw}</p>
                    <p className="text-xs text-gray-400">Next: <strong className="text-indigo-600">{child.nextVisit}</strong></p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-bold flex-shrink-0 ${child.status === 'on_schedule' ? 'bg-green-100 text-green-700' : child.status === 'due' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{child.status.replace('_', ' ')}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'nutrition' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Scale className="w-5 h-5 text-yellow-600" /> Nutrition Program (OPT+)</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'SAM Cases', value: samCases, color: 'text-red-600' },
                { label: 'MAM Cases', value: mamCases, color: 'text-orange-600' },
                { label: 'Normal', value: mockNutritionCases.filter(n => n.classification === 'Normal').length, color: 'text-green-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {mockNutritionCases.map(n => (
                <div key={n.id} className={`bg-white rounded-xl p-4 shadow-sm border-l-4 ${n.classification === 'SAM' ? 'border-red-400' : n.classification === 'MAM' ? 'border-orange-400' : 'border-green-400'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-900">{n.name}, {n.age}y {n.gender}</p>
                      <p className="text-xs text-gray-500">Mother: {n.motherName} · {n.barangay} · BHW: {n.bhw}</p>
                      <div className="flex gap-3 mt-1 text-xs">
                        <span className="text-gray-600">Weight: <strong>{n.weight}kg</strong></span>
                        <span className="text-gray-600">Height: <strong>{n.height}cm</strong></span>
                        <span className="text-gray-600">MUAC: <strong>{n.muac}cm</strong></span>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-bold flex-shrink-0 ${n.classification === 'SAM' ? 'bg-red-100 text-red-700' : n.classification === 'MAM' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{n.classification}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {n.interventions.map((intv, i) => <span key={i} className="text-xs bg-yellow-50 text-yellow-700 border border-yellow-100 px-2 py-0.5 rounded-full">{intv}</span>)}
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">Next visit: <strong className="text-gray-600">{n.nextVisit}</strong></p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tb' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Microscope className="w-5 h-5 text-orange-600" /> TB-DOTS Case Management</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'On Treatment', value: activeTB, color: 'text-orange-600' },
                { label: 'Treatment Completed', value: mockTBCases.filter(t => t.outcome === 'treatment_completed').length, color: 'text-green-600' },
                { label: 'New Cases', value: mockTBCases.filter(t => t.caseType === 'New').length, color: 'text-blue-600' },
                { label: 'Relapse Cases', value: mockTBCases.filter(t => t.caseType === 'Relapse').length, color: 'text-red-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {mockTBCases.map(tb => (
                <div key={tb.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <button onClick={() => setExpandedTB(expandedTB === tb.id ? null : tb.id)} className="w-full flex items-start justify-between gap-3 p-4 text-left">
                    <div>
                      <p className="font-bold text-gray-900">{tb.name}, {tb.age}y {tb.gender}</p>
                      <p className="text-xs text-gray-500">{tb.classification} · {tb.barangay}</p>
                      <p className="text-xs text-gray-400">Regimen: {tb.treatmentRegimen} · Adherence: <strong className={tb.adherence >= 90 ? 'text-green-600' : 'text-orange-600'}>{tb.adherence}%</strong></p>
                      <div className="mt-1.5 w-full max-w-xs bg-gray-100 rounded-full h-1.5">
                        <div className="h-1.5 bg-orange-500 rounded-full" style={{ width: `${(tb.monthsCompleted / tb.totalMonths) * 100}%` }}></div>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{tb.monthsCompleted}/{tb.totalMonths} months · {tb.phase} phase</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${tb.outcome === 'on_treatment' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{tb.outcome.replace('_', ' ')}</span>
                      {expandedTB === tb.id ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </div>
                  </button>
                  {expandedTB === tb.id && (
                    <div className="px-4 pb-4 space-y-3 border-t border-gray-100 pt-3">
                      <p className="text-xs text-gray-500">Treatment Supporter: {tb.supporter}</p>
                      <p className="text-xs text-gray-500">Next drug collection: <strong className="text-gray-800">{tb.nextCollection}</strong></p>
                      {tb.sputumResults.length > 0 && (
                        <div>
                          <p className="text-xs font-bold text-gray-500 mb-1.5">Sputum Results</p>
                          <div className="flex flex-wrap gap-2">
                            {tb.sputumResults.map((sr, i) => (
                              <span key={i} className={`text-xs px-2 py-1 rounded ${sr.result.includes('Negative') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{sr.date}: {sr.result}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'disease' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-red-600" /> Disease Surveillance (PIDSR)</h2>
            {mockDiseaseReports.filter(d => d.alert).map(d => (
              <div key={d.id} className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-red-800">{d.disease} — ALERT</p>
                  <p className="text-sm text-red-700">{d.cases} cases in {d.barangays.join(', ')} · Week {d.reportingWeek}</p>
                  <p className="text-xs text-red-600 mt-1">{d.actionTaken}</p>
                </div>
              </div>
            ))}
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-gray-50"><tr>{['Disease', 'ICD-10', 'Week', 'Cases', 'Deaths', 'Barangays', 'Action Taken', 'Status'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {mockDiseaseReports.map(dr => (
                    <tr key={dr.id} className={`hover:bg-gray-50 ${dr.alert ? 'bg-red-50/30' : ''}`}>
                      <td className="px-3 py-2.5 font-semibold text-gray-900 whitespace-nowrap">{dr.disease}{dr.alert && <span className="ml-1 text-red-500 text-xs">⚠</span>}</td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{dr.icd10}</td>
                      <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{dr.reportingWeek}</td>
                      <td className="px-4 py-3 font-bold text-gray-900">{dr.cases}</td>
                      <td className="px-3 py-2.5 text-gray-600">{dr.deaths}</td>
                      <td className="px-4 py-3 text-xs text-gray-600">{dr.barangays.join(', ')}</td>
                      <td className="px-4 py-3 text-xs text-gray-700 max-w-[200px] truncate">{dr.actionTaken}</td>
                      <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">{dr.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'bhw' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><UserCheck className="w-5 h-5 text-teal-600" /> BHW Management</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'Total BHWs', value: mockBHWs.length, color: 'text-teal-600' },
                { label: 'Active', value: activeBHW, color: 'text-green-600' },
                { label: 'Total Donors Referred', value: mockBHWs.reduce((s, b) => s + b.donorsReferred, 0), color: 'text-blue-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {mockBHWs.map(bhw => (
                <div key={bhw.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-900">{bhw.name}</p>
                      <p className="text-xs text-gray-500">{bhw.barangay} · {bhw.trainingLevel} · {bhw.yearsOfService} yrs service</p>
                      <p className="text-xs text-gray-400">Households: {bhw.householdsAssigned} · Donors referred: {bhw.donorsReferred}</p>
                      <p className="text-xs text-gray-400">Last training: {bhw.lastTraining} · Supervisor: {bhw.supervisor}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${bhw.activeStatus ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{bhw.activeStatus ? 'Active' : 'Inactive'}</span>
                      <p className="text-xs text-teal-600 font-semibold mt-1">{bhw.immunizationCoverage}% vax coverage</p>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {bhw.responsibilities.map((r, i) => <span key={i} className="text-xs bg-teal-50 text-teal-700 border border-teal-100 px-2 py-0.5 rounded-full">{r}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
