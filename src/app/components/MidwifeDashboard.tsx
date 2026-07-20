import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Baby, Heart, FileText, Calendar, LogOut, Bell, Home,
  User, AlertTriangle, CheckCircle, Clock, ChevronDown, ChevronUp,
  Phone, Activity, Send, Plus, Download, Eye, Printer,
  HeartPulse, Clipboard, TestTube, Shield, Star
} from 'lucide-react';
import {
  mockMaternalCases, mockFPClients, mockImmunizations,
  mockVitalRecords, mockReferrals, mockOPDConsultations, RHU_INFO
} from '../utils/mockData';

const TABS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'maternal', label: 'Maternal Health', icon: Baby },
  { id: 'fp', label: 'Family Planning', icon: Heart },
  { id: 'immunization', label: 'Immunization', icon: TestTube },
  { id: 'vital', label: 'Vital Statistics', icon: FileText },
  { id: 'referrals', label: 'Referrals', icon: Send },
  { id: 'opd', label: 'Prenatal OPD', icon: Clipboard },
];

export function MidwifeDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedMom, setExpandedMom] = useState<string | null>(null);

  const activePrenatal = mockMaternalCases.filter(m => m.status === 'active_prenatal').length;
  const highRisk = mockMaternalCases.filter(m => m.riskLevel === 'high').length;
  const postpartum = mockMaternalCases.filter(m => m.status === 'postpartum').length;
  const fpActive = mockFPClients.filter(c => c.status === 'active').length;
  const fpOverdue = mockFPClients.filter(c => c.status === 'overdue').length;
  const births = mockVitalRecords.filter(v => v.type === 'Birth').length;
  const overdueVax = mockImmunizations.filter(i => i.status === 'overdue').length;
  const prenatalOPD = mockOPDConsultations.filter(c => c.icd10?.startsWith('Z34'));

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-pink-600 to-rose-700 text-white shadow-xl sticky top-0 z-40">
        <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <Baby className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold">Midwife Portal</h1>
              <p className="text-xs text-pink-200">{RHU_INFO?.name ?? 'Nasugbu RHU'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
              <HeartPulse className="w-4 h-4 text-pink-200" />
              <span className="text-sm font-semibold">Midwife Rosario Peralta</span>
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
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg whitespace-nowrap flex-shrink-0 transition-all ${activeTab === tab.id ? 'bg-white text-pink-700' : 'text-pink-100 hover:bg-white/10'}`}>
                <Icon className="w-3.5 h-3.5" />{tab.label}
              </button>
            );
          })}
        </div>      </header>


      {/* Bottom Tab Bar — mobile only */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
        <div className="flex items-stretch">
              <button key="overview" onClick={() => setActiveTab('overview')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'overview' ? 'text-pink-600' : 'text-gray-400'}`}>
                {activeTab === 'overview' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-pink-500 rounded-full" />}
                <Home className={`w-5 h-5 ${activeTab === 'overview' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Overview</span>
              </button>
              <button key="maternal" onClick={() => setActiveTab('maternal')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'maternal' ? 'text-pink-600' : 'text-gray-400'}`}>
                {activeTab === 'maternal' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-pink-500 rounded-full" />}
                <Baby className={`w-5 h-5 ${activeTab === 'maternal' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Maternal</span>
              </button>
              <button key="fp" onClick={() => setActiveTab('fp')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'fp' ? 'text-pink-600' : 'text-gray-400'}`}>
                {activeTab === 'fp' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-pink-500 rounded-full" />}
                <Heart className={`w-5 h-5 ${activeTab === 'fp' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">FP</span>
              </button>
              <button key="immunization" onClick={() => setActiveTab('immunization')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'immunization' ? 'text-pink-600' : 'text-gray-400'}`}>
                {activeTab === 'immunization' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-pink-500 rounded-full" />}
                <TestTube className={`w-5 h-5 ${activeTab === 'immunization' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Immunize</span>
              </button>
              <button key="vital" onClick={() => setActiveTab('vital')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'vital' ? 'text-pink-600' : 'text-gray-400'}`}>
                {activeTab === 'vital' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-pink-500 rounded-full" />}
                <FileText className={`w-5 h-5 ${activeTab === 'vital' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Vital</span>
              </button>
              <button key="referrals" onClick={() => setActiveTab('referrals')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'referrals' ? 'text-pink-600' : 'text-gray-400'}`}>
                {activeTab === 'referrals' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-pink-500 rounded-full" />}
                <Send className={`w-5 h-5 ${activeTab === 'referrals' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Referrals</span>
              </button>
        </div>
      </nav>


      <main className="max-w-6xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-28 sm:pb-6">

        {activeTab === 'overview' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Active Prenatal', value: activePrenatal, sub: 'ongoing cases', color: 'text-pink-600', bg: 'bg-pink-50' },
                { label: 'High-Risk Mothers', value: highRisk, sub: 'need attention', color: 'text-red-600', bg: 'bg-red-50' },
                { label: 'Postpartum', value: postpartum, sub: 'follow-up needed', color: 'text-purple-600', bg: 'bg-purple-50' },
                { label: 'FP Clients', value: fpActive, sub: `${fpOverdue} overdue`, color: 'text-rose-600', bg: 'bg-rose-50' },
              ].map((s, i) => (
                <div key={i} className={`${s.bg} rounded-xl p-4 border border-white shadow-sm`}>
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-sm font-bold text-gray-800 mt-0.5">{s.label}</p>
                  <p className="text-xs text-gray-500">{s.sub}</p>
                </div>
              ))}
            </div>

            {highRisk > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-red-800 text-sm">High-Risk Pregnancy Alert</p>
                  <p className="text-sm text-red-700 mt-1">{mockMaternalCases.filter(m => m.riskLevel === 'high').map(m => `${m.name} (${m.risks.join(', ')})`).join(' · ')}</p>
                </div>
                <button onClick={() => setActiveTab('maternal')} className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg whitespace-nowrap ml-auto">Review</button>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Baby className="w-4 h-4 text-pink-600" /> Upcoming Prenatal Visits</h3>
                <div className="space-y-2">
                  {mockMaternalCases.filter(m => m.status === 'active_prenatal').map(mom => (
                    <div key={mom.id} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-bold text-gray-900">{mom.name}</p>
                        <p className="text-xs text-gray-500">{mom.aog} · {mom.barangay}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold text-pink-600">{mom.nextVisit}</p>
                        <span className={`text-xs px-1.5 py-0.5 rounded font-bold ${mom.riskLevel === 'high' ? 'bg-red-100 text-red-700' : mom.riskLevel === 'moderate' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{mom.riskLevel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Heart className="w-4 h-4 text-rose-600" /> FP Clients — Status</h3>
                <div className="space-y-2">
                  {mockFPClients.slice(0, 5).map(fp => (
                    <div key={fp.id} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-bold text-gray-900">{fp.name}</p>
                        <p className="text-xs text-gray-500">{fp.method}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{fp.nextVisit}</p>
                        <span className={`text-xs px-1.5 py-0.5 rounded font-bold ${fp.status === 'overdue' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{fp.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Births Registered', value: births, color: 'text-green-600' },
                { label: 'Deaths Registered', value: mockVitalRecords.filter(v => v.type === 'Death').length, color: 'text-gray-700' },
                { label: 'Overdue Vaccines', value: overdueVax, color: 'text-orange-600' },
                { label: 'Pending Referrals', value: mockReferrals.filter(r => r.status === 'pending').length, color: 'text-purple-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-600 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'maternal' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Baby className="w-5 h-5 text-pink-600" /> Maternal Health Records</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-pink-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-pink-700">
                <Plus className="w-4 h-4" /> New Case
              </button>
            </div>
            {mockMaternalCases.map(mom => (
              <div key={mom.id} className={`bg-white rounded-xl shadow-sm border-l-4 ${mom.riskLevel === 'high' ? 'border-red-400' : mom.riskLevel === 'moderate' ? 'border-yellow-400' : 'border-green-400'}`}>
                <button onClick={() => setExpandedMom(expandedMom === mom.id ? null : mom.id)} className="w-full flex items-start justify-between gap-3 p-4 text-left">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-pink-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Baby className="w-4.5 h-4.5 text-pink-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{mom.name}, {mom.age} y/o · G{mom.gravida}P{mom.para}</p>
                      <p className="text-xs text-gray-500">{mom.aog} · EDC: {mom.edc} · {mom.barangay}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${mom.riskLevel === 'high' ? 'bg-red-100 text-red-700' : mom.riskLevel === 'moderate' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{mom.riskLevel.toUpperCase()} RISK</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${mom.status === 'active_prenatal' ? 'bg-pink-100 text-pink-700' : 'bg-purple-100 text-purple-700'}`}>{mom.status.replace('_', ' ')}</span>
                        {mom.risks.map((r, i) => <span key={i} className="text-xs bg-red-50 text-red-600 border border-red-200 px-2 py-0.5 rounded-full">{r}</span>)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-gray-400">Next visit</p>
                    <p className="text-sm font-bold text-pink-600">{mom.nextVisit}</p>
                    {expandedMom === mom.id ? <ChevronUp className="w-4 h-4 text-gray-400 ml-auto mt-1" /> : <ChevronDown className="w-4 h-4 text-gray-400 ml-auto mt-1" />}
                  </div>
                </button>
                {expandedMom === mom.id && (
                  <div className="px-4 pb-4 space-y-3 border-t border-gray-100 pt-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400 font-semibold">Blood Type</p><p className="font-bold text-gray-800">{mom.bloodType}</p></div>
                      <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400 font-semibold">Prenatal Visits</p><p className="font-bold text-gray-800">{mom.prenatalVisits}</p></div>
                      <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400 font-semibold">Delivery Plan</p><p className="font-bold text-gray-800">{mom.deliveryPlan}</p></div>
                      <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400 font-semibold">PhilHealth</p><p className="font-bold text-gray-800">{mom.philhealthStatus}</p></div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 mb-1.5">Lab Results</p>
                      <div className="flex flex-wrap gap-2">
                        {Object.entries(mom.labResults).map(([k, v]) => (
                          <span key={k} className={`text-xs px-2 py-1 rounded ${k === 'HBsAg' && v === 'Reactive' ? 'bg-red-100 text-red-800 font-bold' : 'bg-gray-100 text-gray-700'}`}><strong>{k}:</strong> {v}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 mb-1.5">Supplements</p>
                      <div className="flex flex-wrap gap-1">{mom.supplements.map((s, i) => <span key={i} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-full">{s}</span>)}</div>
                    </div>
                    <p className="text-xs text-gray-500">Midwife: {mom.midwife} · Last visit: {mom.lastVisit}</p>
                    <div className="flex gap-2 pt-1">
                      <button className="flex items-center gap-1 text-xs px-3 py-1.5 bg-pink-600 text-white rounded-lg hover:bg-pink-700"><Plus className="w-3 h-3" /> Record Visit</button>
                      <button className="flex items-center gap-1 text-xs px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600"><Printer className="w-3 h-3" /> Print Card</button>
                      <button className="flex items-center gap-1 text-xs px-3 py-1.5 border border-purple-200 rounded-lg hover:bg-purple-50 text-purple-600"><Send className="w-3 h-3" /> Refer</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'fp' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Heart className="w-5 h-5 text-rose-600" /> Family Planning Registry</h2>
              <button className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-semibold hover:bg-rose-700"><Plus className="w-4 h-4" /> New Client</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Total Clients', value: mockFPClients.length, color: 'text-rose-600' },
                { label: 'Active', value: fpActive, color: 'text-green-600' },
                { label: 'Overdue Supply', value: fpOverdue, color: 'text-orange-600' },
                { label: 'New Acceptors', value: mockFPClients.filter(f => f.acceptorType === 'new').length, color: 'text-blue-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-gray-50"><tr>{['Name', 'Age', 'Barangay', 'Method', 'Type', 'Last Supply', 'Next Visit', 'Status'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {mockFPClients.map(fp => (
                    <tr key={fp.id} className="hover:bg-gray-50">
                      <td className="px-3 py-2.5 font-semibold text-gray-900 whitespace-nowrap">{fp.name}</td>
                      <td className="px-3 py-2.5 text-gray-600">{fp.age}</td>
                      <td className="px-3 py-2.5 text-gray-600">{fp.barangay}</td>
                      <td className="px-4 py-3 text-xs text-gray-700 max-w-[160px] truncate">{fp.method}</td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-bold ${fp.acceptorType === 'new' ? 'bg-blue-100 text-blue-700' : fp.acceptorType === 'permanent' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>{fp.acceptorType}</span></td>
                      <td className="px-4 py-3 text-xs text-gray-500">{fp.lastSupply}</td>
                      <td className="px-4 py-3 text-xs text-gray-600">{fp.nextVisit}</td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-bold ${fp.status === 'overdue' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{fp.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'immunization' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><TestTube className="w-5 h-5 text-indigo-600" /> EPI Immunization Records</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'On Schedule', value: mockImmunizations.filter(i => i.status === 'on_schedule').length, color: 'text-green-600' },
                { label: 'Due', value: mockImmunizations.filter(i => i.status === 'due').length, color: 'text-yellow-600' },
                { label: 'Overdue', value: overdueVax, color: 'text-red-600' },
                { label: 'Total Children', value: mockImmunizations.length, color: 'text-indigo-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {mockImmunizations.map(child => (
                <div key={child.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-900">{child.childName}</p>
                      <p className="text-xs text-gray-500">Mother: {child.motherName} · {child.barangay} · Age: {child.age}</p>
                      <p className="text-xs text-gray-400">BHW: {child.bhw} · Next visit: <strong className="text-indigo-600">{child.nextVisit}</strong></p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-bold flex-shrink-0 ${child.status === 'on_schedule' ? 'bg-green-100 text-green-700' : child.status === 'due' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{child.status.replace('_', ' ')}</span>
                  </div>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead><tr>{['Vaccine', 'Date Given', 'Lot No.', 'Status'].map(h => <th key={h} className="px-2 py-1 text-left text-gray-400 font-semibold">{h}</th>)}</tr></thead>
                      <tbody>
                        {child.vaccines.map((v, idx) => (
                          <tr key={idx} className={`border-t border-gray-50 ${v.status === 'due' ? 'bg-yellow-50' : ''}`}>
                            <td className="px-2 py-1.5 font-semibold text-gray-800">{v.name}</td>
                            <td className="px-2 py-1.5 text-gray-600">{v.date || '—'}</td>
                            <td className="px-2 py-1.5 font-mono text-gray-500">{v.lot || '—'}</td>
                            <td className="px-2 py-1.5"><span className={`px-1.5 py-0.5 rounded font-bold ${v.status === 'given' ? 'bg-green-100 text-green-700' : v.status === 'due' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>{v.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'vital' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><FileText className="w-5 h-5 text-teal-600" /> Vital Statistics</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-teal-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-teal-700"><Plus className="w-4 h-4" /> New Record</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'Live Births', value: births, color: 'text-green-600' },
                { label: 'Deaths', value: mockVitalRecords.filter(v => v.type === 'Death').length, color: 'text-gray-700' },
                { label: 'Fetal Deaths', value: mockVitalRecords.filter(v => v.type === 'Fetal Death').length, color: 'text-red-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {mockVitalRecords.map(vr => (
                <div key={vr.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-start gap-4">
                  <span className={`text-xs px-2 py-1 rounded-full font-bold flex-shrink-0 ${vr.type === 'Birth' ? 'bg-green-100 text-green-700' : vr.type === 'Death' ? 'bg-gray-100 text-gray-700' : 'bg-red-100 text-red-700'}`}>{vr.type.toUpperCase()}</span>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{vr.name}</p>
                    <p className="text-xs text-gray-500">{vr.date} · {vr.barangay} · Attendant: {vr.attendant}</p>
                    {vr.type === 'Birth' && <p className="text-xs text-gray-400 mt-0.5">Mother: {vr.motherName} · Weight: {vr.weight}</p>}
                    {'causeOfDeath' in vr && <p className="text-xs text-gray-500 mt-0.5">Cause: {vr.causeOfDeath}</p>}
                    <p className="text-xs text-gray-400 mt-0.5">{vr.remarks}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${vr.registrationStatus === 'registered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{vr.registrationStatus}</span>
                    <p className="text-xs font-mono text-gray-400 mt-1">{'lncrn' in vr ? vr.lncrn : 'deathrn' in vr ? vr.deathrn : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'referrals' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Send className="w-5 h-5 text-purple-600" /> OB/Maternal Referrals</h2>
            <div className="space-y-3">
              {mockReferrals.map(ref => (
                <div key={ref.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{ref.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${ref.urgency === 'urgent' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'}`}>{ref.urgency.toUpperCase()}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${ref.status === 'accepted' ? 'bg-blue-100 text-blue-700' : ref.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{ref.status}</span>
                      </div>
                      <p className="font-bold text-gray-900">{ref.patientName}, {ref.age} y/o {ref.gender}</p>
                      <p className="text-sm text-gray-600"><strong>Dx:</strong> {ref.diagnosis}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold text-gray-900">{ref.referredTo}</p>
                      <p className="text-xs text-gray-400">{ref.referralDate}</p>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <p className="text-xs text-gray-600"><strong>Reason:</strong> {ref.reason}</p>
                    {ref.feedback && <p className="text-xs text-green-700 mt-1"><strong>Feedback:</strong> {ref.feedback}</p>}
                    <p className="text-xs text-gray-400 mt-1">By: {ref.referringMD} · {ref.referralDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'opd' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Clipboard className="w-5 h-5 text-blue-600" /> Prenatal OPD Consultations</h2>
            <div className="space-y-3">
              {mockOPDConsultations.filter(c => c.icd10?.startsWith('Z3') || c.chiefComplaint?.toLowerCase().includes('prenatal')).map(c => (
                <div key={c.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-900">{c.patientName}, {c.age}y/{c.gender[0]}</p>
                      <p className="text-sm text-gray-600">{c.diagnosis}</p>
                      <p className="text-xs text-gray-400">{c.barangay} · {c.physician} · {c.date}</p>
                    </div>
                    <span className="text-xs px-2 py-0.5 bg-pink-100 text-pink-700 rounded-full font-bold">{c.icd10}</span>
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
