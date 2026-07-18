import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText, Home, LogOut, Plus, Eye, Download, Printer,
  Calendar, Users, ClipboardList, BarChart3, CheckCircle,
  Clock, AlertTriangle, User, Phone, HeartPulse
} from 'lucide-react';
import {
  mockHealthCertificates, mockVitalRecords, mockPatients,
  mockOPDConsultations, mockDOHReports, RHU_INFO
} from '../utils/mockData';

const TABS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'queue', label: 'OPD Queue', icon: ClipboardList },
  { id: 'registration', label: 'Patient Registration', icon: User },
  { id: 'certificates', label: 'Health Certificates', icon: FileText },
  { id: 'vital', label: 'Vital Statistics', icon: Calendar },
  { id: 'reports', label: 'DOH Reports', icon: BarChart3 },
];

const MOCK_QUEUE = [
  { qNo: 1, name: 'Ricardo Dimayuga', age: 65, barangay: 'Mabini', complaint: 'Chest pain and SOB', priority: 'urgent', status: 'in-progress' },
  { qNo: 2, name: 'Natividad Soriano', age: 55, barangay: 'Halang', complaint: 'DM follow-up', priority: 'regular', status: 'waiting' },
  { qNo: 3, name: 'Alfonso Nakpil', age: 8, barangay: 'Poblacion', complaint: 'Fever and cough 3 days', priority: 'regular', status: 'waiting' },
  { qNo: 4, name: 'Maricel Sta. Cruz', age: 19, barangay: 'San Jose', complaint: 'UTI symptoms', priority: 'regular', status: 'waiting' },
  { qNo: 5, name: 'Eduardo Villanueva', age: 34, barangay: 'Mabini', complaint: 'Wound care — laceration', priority: 'regular', status: 'waiting' },
];

export function AdminStaffDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const todayOPD = mockOPDConsultations.filter(c => c.date === '2026-06-10').length;
  const pendingReports = mockDOHReports.filter(r => r.status === 'pending' || r.status === 'upcoming').length;
  const certsIssued = mockHealthCertificates.filter(c => c.issuedDate === '2026-06-10').length;
  const admittedPatients = mockPatients.filter(p => p.status === 'admitted').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white shadow-xl sticky top-0 z-40">
        <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold">Administrative Staff Portal</h1>
              <p className="text-xs text-indigo-200">{RHU_INFO?.name ?? 'Nasugbu RHU'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
              <HeartPulse className="w-4 h-4 text-indigo-200" />
              <span className="text-sm font-semibold">Admin Staff</span>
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
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg whitespace-nowrap flex-shrink-0 transition-all ${activeTab === tab.id ? 'bg-white text-indigo-700' : 'text-indigo-100 hover:bg-white/10'}`}>
                <Icon className="w-3.5 h-3.5" />{tab.label}
              </button>
            );
          })}
        </div>      </header>


      {/* Bottom Tab Bar — mobile only */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
        <div className="flex items-stretch">
              <button key="overview" onClick={() => setActiveTab('overview')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'overview' ? 'text-indigo-600' : 'text-gray-400'}`}>
                {activeTab === 'overview' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-indigo-500 rounded-full" />}
                <Home className={`w-5 h-5 ${activeTab === 'overview' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Overview</span>
              </button>
              <button key="queue" onClick={() => setActiveTab('queue')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'queue' ? 'text-indigo-600' : 'text-gray-400'}`}>
                {activeTab === 'queue' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-indigo-500 rounded-full" />}
                <ClipboardList className={`w-5 h-5 ${activeTab === 'queue' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">OPD Queue</span>
              </button>
              <button key="registration" onClick={() => setActiveTab('registration')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'registration' ? 'text-indigo-600' : 'text-gray-400'}`}>
                {activeTab === 'registration' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-indigo-500 rounded-full" />}
                <User className={`w-5 h-5 ${activeTab === 'registration' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Patients</span>
              </button>
              <button key="certificates" onClick={() => setActiveTab('certificates')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'certificates' ? 'text-indigo-600' : 'text-gray-400'}`}>
                {activeTab === 'certificates' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-indigo-500 rounded-full" />}
                <FileText className={`w-5 h-5 ${activeTab === 'certificates' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Certs</span>
              </button>
              <button key="vital" onClick={() => setActiveTab('vital')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'vital' ? 'text-indigo-600' : 'text-gray-400'}`}>
                {activeTab === 'vital' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-indigo-500 rounded-full" />}
                <Calendar className={`w-5 h-5 ${activeTab === 'vital' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Vital</span>
              </button>
              <button key="reports" onClick={() => setActiveTab('reports')} className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${activeTab === 'reports' ? 'text-indigo-600' : 'text-gray-400'}`}>
                {activeTab === 'reports' && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-indigo-500 rounded-full" />}
                <BarChart3 className={`w-5 h-5 ${activeTab === 'reports' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-none mt-0.5">Reports</span>
              </button>
        </div>
      </nav>


      <main className="max-w-6xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-28 sm:pb-6">

        {activeTab === 'overview' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Today's OPD", value: todayOPD, sub: 'consultations', color: 'text-blue-600', tab: 'queue' },
                { label: 'Admitted Patients', value: admittedPatients, sub: 'in-ward', color: 'text-purple-600', tab: 'registration' },
                { label: 'Certs Issued Today', value: certsIssued, sub: 'certificates', color: 'text-green-600', tab: 'certificates' },
                { label: 'Pending DOH Reports', value: pendingReports, sub: 'to submit', color: 'text-orange-600', tab: 'reports' },
              ].map((s, i) => (
                <button key={i} onClick={() => setActiveTab(s.tab)} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-left hover:shadow-md transition-all">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-sm font-bold text-gray-800">{s.label}</p>
                  <p className="text-xs text-gray-400">{s.sub}</p>
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2"><ClipboardList className="w-4 h-4 text-blue-600" /> Today's OPD Queue</h3>
                  <button onClick={() => setActiveTab('queue')} className="text-xs text-blue-600 hover:underline">Manage →</button>
                </div>
                <div className="space-y-2">
                  {MOCK_QUEUE.slice(0, 4).map(q => (
                    <div key={q.qNo} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${q.status === 'in-progress' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>{q.qNo}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{q.name}</p>
                        <p className="text-xs text-gray-500 truncate">{q.complaint}</p>
                      </div>
                      <span className={`text-xs px-1.5 py-0.5 rounded font-bold flex-shrink-0 ${q.priority === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-500'}`}>{q.priority}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2"><BarChart3 className="w-4 h-4 text-orange-600" /> DOH Report Status</h3>
                  <button onClick={() => setActiveTab('reports')} className="text-xs text-blue-600 hover:underline">View all →</button>
                </div>
                <div className="space-y-2">
                  {mockDOHReports.map(r => (
                    <div key={r.id} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-xs font-bold text-gray-900">{r.reportType}</p>
                        <p className="text-xs text-gray-500">{r.period}</p>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${r.status === 'submitted' ? 'bg-green-100 text-green-700' : r.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'}`}>{r.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-indigo-800 text-sm">FHSIS Monthly Report — June 2026</p>
                <p className="text-sm text-indigo-700">Due: July 5, 2026. Begin compiling OPD, maternal health, FP, and child health data for June.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'queue' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><ClipboardList className="w-5 h-5 text-blue-600" /> OPD Queue Management</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-blue-700"><Plus className="w-4 h-4" /> Add to Queue</button>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: 'In Queue', value: MOCK_QUEUE.length, color: 'text-blue-600' },
                { label: 'In Progress', value: MOCK_QUEUE.filter(q => q.status === 'in-progress').length, color: 'text-green-600' },
                { label: 'Urgent', value: MOCK_QUEUE.filter(q => q.priority === 'urgent').length, color: 'text-red-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {MOCK_QUEUE.map(q => (
                <div key={q.qNo} className={`bg-white rounded-xl p-4 shadow-sm border ${q.status === 'in-progress' ? 'border-blue-300 bg-blue-50/30' : 'border-gray-100'} flex items-center gap-4`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black flex-shrink-0 text-lg ${q.status === 'in-progress' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>{q.qNo}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-bold text-gray-900">{q.name}</p>
                      <span className="text-xs text-gray-400">{q.age}y · {q.barangay}</span>
                      {q.priority === 'urgent' && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">URGENT</span>}
                    </div>
                    <p className="text-sm text-gray-600 mt-0.5">{q.complaint}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <span className={`text-xs px-2 py-1 rounded-full font-bold ${q.status === 'in-progress' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>{q.status}</span>
                    <button className="text-xs px-2 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Call</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'registration' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><User className="w-5 h-5 text-purple-600" /> Patient Registration</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-purple-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-purple-700"><Plus className="w-4 h-4" /> Register Patient</button>
            </div>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-gray-50"><tr>{['ID', 'Patient', 'Age/Sex', 'Blood Type', 'Barangay', 'Contact', 'Ward', 'Status'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {mockPatients.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{p.id}</td>
                      <td className="px-4 py-3"><p className="font-semibold text-gray-900 whitespace-nowrap">{p.name}</p>{p.philhealthNo && <p className="text-xs text-gray-400">{p.philhealthNo}</p>}</td>
                      <td className="px-3 py-2.5 text-gray-600">{p.age}y / {p.gender[0]}</td>
                      <td className="px-4 py-3"><span className="font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">{p.bloodType}</span></td>
                      <td className="px-3 py-2.5 text-gray-600">{p.barangay}</td>
                      <td className="px-4 py-3 text-xs text-gray-600">{p.contactNo}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{p.ward}</td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${p.status === 'admitted' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{p.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'certificates' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><FileText className="w-5 h-5 text-green-600" /> Health Certificate Registry</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-green-700"><Plus className="w-4 h-4" /> Issue Certificate</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { type: 'Medical Certificate', fee: 50 },
                { type: 'Health Certificate', fee: 100 },
                { type: 'Barangay Health Cert', fee: 100 },
                { type: 'Birth/Death Cert', fee: 0 },
              ].map((c, i) => (
                <button key={i} className="bg-white border-2 border-gray-100 hover:border-green-400 rounded-xl p-4 text-left transition-all hover:shadow-md">
                  <FileText className="w-5 h-5 text-green-600 mb-2" />
                  <p className="text-sm font-bold text-gray-800">{c.type}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{c.fee > 0 ? `₱${c.fee}` : 'FREE'}</p>
                </button>
              ))}
            </div>
            <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-100">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-gray-50"><tr>{['Cert No.', 'Type', 'Recipient', 'Purpose', 'Issued By', 'Date', 'Fee', 'Status'].map(h => <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {mockHealthCertificates.map(cert => (
                    <tr key={cert.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{cert.certNo}</td>
                      <td className="px-4 py-3 text-xs text-gray-700">{cert.type}</td>
                      <td className="px-3 py-2.5 font-semibold text-gray-900 whitespace-nowrap">{cert.recipientName}</td>
                      <td className="px-3 py-2.5 text-gray-600">{cert.purpose}</td>
                      <td className="px-4 py-3 text-xs text-gray-600">{cert.issuedBy}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{cert.issuedDate}</td>
                      <td className="px-4 py-3 font-semibold">{cert.fee > 0 ? `₱${cert.fee}` : 'FREE'}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">{cert.status}</span>
                          <button className="text-gray-400 hover:text-gray-600"><Printer className="w-3.5 h-3.5" /></button>
                          <button className="text-gray-400 hover:text-gray-600"><Download className="w-3.5 h-3.5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'vital' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Calendar className="w-5 h-5 text-teal-600" /> Vital Statistics Registry</h2>
              <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-teal-600 text-white rounded-lg text-xs sm:text-sm font-semibold hover:bg-teal-700"><Plus className="w-4 h-4" /> New Record</button>
            </div>
            <div className="space-y-3">
              {mockVitalRecords.map(vr => (
                <div key={vr.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-start gap-4">
                  <span className={`text-xs px-2 py-1 rounded-full font-bold flex-shrink-0 mt-0.5 ${vr.type === 'Birth' ? 'bg-green-100 text-green-700' : vr.type === 'Death' ? 'bg-gray-100 text-gray-700' : 'bg-red-100 text-red-700'}`}>{vr.type.toUpperCase()}</span>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{vr.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{vr.date} · {vr.barangay} · Attendant: {vr.attendant}</p>
                    {vr.type === 'Birth' && <p className="text-xs text-gray-400">Mother: {vr.motherName} · Weight: {vr.weight}</p>}
                    {'causeOfDeath' in vr && <p className="text-xs text-gray-500">Cause: {vr.causeOfDeath}</p>}
                    <p className="text-xs text-gray-400 mt-0.5">{vr.remarks}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${vr.registrationStatus === 'registered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{vr.registrationStatus}</span>
                    <p className="text-xs font-mono text-gray-400 mt-1">{'lncrn' in vr ? vr.lncrn : 'deathrn' in vr ? vr.deathrn : ''}</p>
                    <div className="flex gap-1 mt-1 justify-end">
                      <button className="text-gray-400 hover:text-gray-600"><Printer className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-orange-600" /> DOH Reports & Submissions</h2>
            <div className="space-y-3">
              {mockDOHReports.map(report => (
                <div key={report.id} className={`bg-white rounded-xl p-4 shadow-sm border ${report.status === 'pending' ? 'border-yellow-200 bg-yellow-50/30' : report.status === 'upcoming' ? 'border-blue-200 bg-blue-50/30' : 'border-gray-100'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-bold text-gray-900">{report.reportType}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${report.status === 'submitted' ? 'bg-green-100 text-green-700' : report.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}>{report.status}</span>
                      </div>
                      <p className="text-xs text-gray-500">Period: {report.period}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Modules: {report.modules.join(', ')}</p>
                      {report.submittedDate && <p className="text-xs text-green-600 mt-0.5"><CheckCircle className="w-3 h-3 inline mr-1" />Submitted: {report.submittedDate} → {report.acceptedBy}</p>}
                      {report.remarks && <p className="text-xs text-gray-500 mt-0.5 italic">{report.remarks}</p>}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {report.status !== 'submitted' && (
                        <button className="text-xs px-3 py-1.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700">Submit</button>
                      )}
                      <button className="text-xs px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600"><Download className="w-3 h-3 inline mr-1" />Export</button>
                    </div>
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
