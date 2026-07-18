import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, Home, LogOut, Plus, Eye, CheckCircle,
  AlertTriangle, FileText, ShieldAlert, Activity,
  MapPin, Calendar, ClipboardList, HeartPulse
} from 'lucide-react';
import {
  mockSanitationInspections, mockHealthCertificates,
  mockDiseaseReports, RHU_INFO
} from '../utils/mockData';

const TABS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'inspections', label: 'Sanitation Inspections', icon: ClipboardList },
  { id: 'certificates', label: 'Health Certificates', icon: FileText },
  { id: 'disease', label: 'Disease Surveillance', icon: ShieldAlert },
];

export function SanitaryDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const passed = mockSanitationInspections.filter(i => i.status === 'passed').length;
  const failed = mockSanitationInspections.filter(i => i.status === 'failed').length;
  const conditional = mockSanitationInspections.filter(i => i.status === 'conditional').length;
  const avgCompliance = Math.round(mockSanitationInspections.reduce((s, i) => s + i.complianceRate, 0) / mockSanitationInspections.length);
  const certs = mockHealthCertificates.filter(c => c.issuedBy.includes('Sanitary') || c.type.includes('Health') || c.purpose.includes('Food') || c.purpose.includes('Business'));

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-teal-700 to-cyan-800 text-white shadow-xl sticky top-0 z-40">
        <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold">Sanitary Inspector Portal</h1>
              <p className="text-xs text-teal-200">{RHU_INFO?.name ?? 'Nasugbu RHU'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
              <HeartPulse className="w-4 h-4 text-teal-200" />
              <span className="text-sm font-semibold">Ramon Villareal</span>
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
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg whitespace-nowrap flex-shrink-0 transition-all ${activeTab === tab.id ? 'bg-white text-teal-700' : 'text-teal-100 hover:bg-white/10'}`}>
                <Icon className="w-3.5 h-3.5" />{tab.label}
              </button>
            );
          })}
        </div>      </header>


      {/* Bottom Tab Bar — mobile only */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
        <div className="flex items-stretch">
              <button key="overview" onClick={() => setActiveTab('overview')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'overview' ? 'text-teal-600' : 'text-gray-400'}`}>
                {activeTab === 'overview' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-teal-500 rounded-full" />}
                <Home className={`w-5 h-5 ${activeTab === 'overview' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Overview</span>
              </button>
              <button key="inspections" onClick={() => setActiveTab('inspections')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'inspections' ? 'text-teal-600' : 'text-gray-400'}`}>
                {activeTab === 'inspections' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-teal-500 rounded-full" />}
                <ClipboardList className={`w-5 h-5 ${activeTab === 'inspections' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Inspections</span>
              </button>
              <button key="certificates" onClick={() => setActiveTab('certificates')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'certificates' ? 'text-teal-600' : 'text-gray-400'}`}>
                {activeTab === 'certificates' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-teal-500 rounded-full" />}
                <FileText className={`w-5 h-5 ${activeTab === 'certificates' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Certificates</span>
              </button>
              <button key="disease" onClick={() => setActiveTab('disease')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'disease' ? 'text-teal-600' : 'text-gray-400'}`}>
                {activeTab === 'disease' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-teal-500 rounded-full" />}
                <ShieldAlert className={`w-5 h-5 ${activeTab === 'disease' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Disease</span>
              </button>
        </div>
      </nav>


      <main className="max-w-5xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-28 sm:pb-6">

        {activeTab === 'overview' && (
          <div className="space-y-4 sm:space-y-5">
            {failed > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-red-800 text-sm">{failed} establishment(s) failed inspection</p>
                  <p className="text-sm text-red-700">{mockSanitationInspections.filter(i => i.status === 'failed').map(i => i.establishment).join(' · ')}</p>
                </div>
                <button onClick={() => setActiveTab('inspections')} className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg whitespace-nowrap ml-auto">Review</button>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Passed', value: passed, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Conditional', value: conditional, color: 'text-yellow-600', bg: 'bg-yellow-50' },
                { label: 'Failed', value: failed, color: 'text-red-600', bg: 'bg-red-50' },
                { label: 'Avg Compliance', value: `${avgCompliance}%`, color: 'text-teal-600', bg: 'bg-teal-50' },
              ].map((s, i) => (
                <div key={i} className={`${s.bg} rounded-xl p-4 border border-white shadow-sm`}>
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-sm font-bold text-gray-800 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Calendar className="w-4 h-4 text-teal-600" /> Upcoming Re-inspections</h3>
                <div className="space-y-2">
                  {mockSanitationInspections.filter(i => i.status !== 'passed').map(i => (
                    <div key={i.id} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-bold text-gray-900">{i.establishment}</p>
                        <p className="text-xs text-gray-500">{i.type} · {i.barangay}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold text-teal-600">{i.nextInspection}</p>
                        <span className={`text-xs px-1.5 py-0.5 rounded font-bold ${i.status === 'failed' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>{i.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Activity className="w-4 h-4 text-red-600" /> Disease Alerts (Environmental)</h3>
                <div className="space-y-2">
                  {mockDiseaseReports.filter(d => ['Dengue Fever', 'Leptospirosis', 'Acute Bloody Diarrhea'].some(name => d.disease.includes(name.split(' ')[0]))).map(d => (
                    <div key={d.id} className={`flex items-center justify-between p-2.5 rounded-lg ${d.alert ? 'bg-red-50 border border-red-100' : 'bg-gray-50'}`}>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{d.disease}</p>
                        <p className="text-xs text-gray-500">{d.barangays.join(', ')} · {d.cases} cases</p>
                      </div>
                      <span className={`text-xs px-1.5 py-0.5 rounded font-bold ${d.alert ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>{d.alert ? 'ALERT' : 'Watch'}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'inspections' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><ClipboardList className="w-5 h-5 text-teal-600" /> Sanitation & Environmental Health Inspections</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-teal-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-teal-700"><Plus className="w-4 h-4" /> New Inspection</button>
            </div>
            <div className="space-y-3">
              {mockSanitationInspections.map(insp => (
                <div key={insp.id} className={`bg-white rounded-xl p-5 shadow-sm border-l-4 ${insp.status === 'passed' ? 'border-green-400' : insp.status === 'conditional' ? 'border-yellow-400' : 'border-red-400'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-900">{insp.establishment}</p>
                      <p className="text-xs text-gray-500">{insp.type} · {insp.barangay} · Inspector: {insp.inspector}</p>
                      <p className="text-xs text-gray-400">Inspected: {insp.inspectionDate} · Next: {insp.nextInspection}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className={`text-xs px-2 py-1 rounded-full font-bold ${insp.status === 'passed' ? 'bg-green-100 text-green-700' : insp.status === 'conditional' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{insp.status.toUpperCase()}</span>
                      <p className={`text-lg font-black mt-1 ${insp.complianceRate >= 90 ? 'text-green-600' : insp.complianceRate >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>{insp.complianceRate}%</p>
                      <p className="text-xs text-gray-400">compliance</p>
                    </div>
                  </div>
                  <div className="mt-3 w-full bg-gray-100 rounded-full h-2">
                    <div className={`h-2 rounded-full ${insp.complianceRate >= 90 ? 'bg-green-500' : insp.complianceRate >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${insp.complianceRate}%` }}></div>
                  </div>
                  {insp.findings.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs font-bold text-gray-500 mb-1.5">Findings ({insp.violations} violation{insp.violations !== 1 ? 's' : ''})</p>
                      <div className="space-y-1">
                        {insp.findings.map((f, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-gray-600">
                            <span className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${f.toLowerCase().includes('minor') ? 'bg-yellow-400' : 'bg-red-400'}`}></span>
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="mt-3 flex gap-2">
                    <button className="text-xs px-3 py-1.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700">Issue Notice</button>
                    <button className="text-xs px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600">Print Report</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'certificates' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><FileText className="w-5 h-5 text-green-600" /> Health Certificates</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-green-700"><Plus className="w-4 h-4" /> Issue Certificate</button>
            </div>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-gray-50"><tr>{['Cert No.', 'Type', 'Recipient', 'Purpose', 'Issued', 'Valid Until', 'Fee', 'Status'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {mockHealthCertificates.map(cert => (
                    <tr key={cert.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{cert.certNo}</td>
                      <td className="px-4 py-3 text-xs text-gray-700">{cert.type}</td>
                      <td className="px-3 py-2.5 font-semibold text-gray-900 whitespace-nowrap">{cert.recipientName}</td>
                      <td className="px-3 py-2.5 text-gray-600">{cert.purpose}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{cert.issuedDate}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{cert.validUntil}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{cert.fee > 0 ? `₱${cert.fee}` : 'FREE'}</td>
                      <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">{cert.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'disease' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-red-600" /> Disease Surveillance — Environmental Focus</h2>
            <div className="space-y-3">
              {mockDiseaseReports.map(dr => (
                <div key={dr.id} className={`bg-white rounded-xl p-4 shadow-sm border ${dr.alert ? 'border-red-200 bg-red-50/30' : 'border-gray-100'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-900">{dr.disease} {dr.alert && <span className="text-red-500 text-xs">⚠ ALERT</span>}</p>
                      <p className="text-xs text-gray-500">ICD-10: {dr.icd10} · Week: {dr.reportingWeek} · Barangays: {dr.barangays.join(', ')}</p>
                      <p className="text-xs font-semibold text-gray-700 mt-1">Action: {dr.actionTaken}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className={`text-2xl font-black ${dr.cases > 3 ? 'text-red-600' : 'text-gray-900'}`}>{dr.cases}</p>
                      <p className="text-xs text-gray-400">cases</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="text-gray-500">Age groups:</span>
                    {Object.entries(dr.ageGroups).filter(([, v]) => v > 0).map(([k, v]) => (
                      <span key={k} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">{k}: {v}</span>
                    ))}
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
