import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart, User, Calendar, FileText, Bell, LogOut, Home, Activity,
  ChevronRight, MapPin, Phone, Clock, AlertTriangle, CheckCircle,
  Baby, Shield, Pill, Stethoscope, ClipboardList, Download,
  HeartPulse, TestTube, ArrowRight, Info, Star
} from 'lucide-react';
import { authAPI, residentsAPI, consultationsAPI, vaccinationAPI } from '../utils/apiService';
import { RHU_INFO } from '../utils/mockData';

const RHU_EVENTS = [
  { date: 'Jun 20', title: 'Blood Drive — City Hall', detail: 'Free blood pressure check for all donors', type: 'blood', color: 'red' },
  { date: 'Jun 24', title: 'Free Cervical Cancer Screening', detail: 'Halang Barangay Hall, 8AM–12NN', type: 'health', color: 'pink' },
  { date: 'Jun 28', title: 'Senior Citizens Health Fair', detail: 'Free ECG, blood glucose, BP monitoring', type: 'health', color: 'blue' },
  { date: 'Jul 1–31', title: 'Nutrition Month (OPT+)', detail: 'Free growth monitoring for 0–5 years', type: 'nutrition', color: 'green' },
  { date: 'Jul 10', title: 'Family Planning Counseling Day', detail: 'RHU Main, free FP consultation', type: 'fp', color: 'rose' },
  { date: 'Jul 15', title: 'TB Awareness Seminar', detail: 'Barangay Halang, 9AM', type: 'tb', color: 'orange' },
  { date: 'Aug 1', title: 'National Immunization Day', detail: 'Free vaccines for children 0–5', type: 'immunization', color: 'indigo' },
];

const HEALTH_TIPS = [
  { icon: HeartPulse, tip: 'Monitor your blood pressure regularly. Hypertension has no symptoms but can lead to stroke.', color: 'text-red-600 bg-red-50' },
  { icon: Activity, tip: 'At least 150 minutes of moderate physical activity per week reduces chronic disease risk by 30%.', color: 'text-blue-600 bg-blue-50' },
  { icon: Shield, tip: 'Stay up-to-date with your vaccinations. Annual flu vaccine is recommended for adults 18+.', color: 'text-indigo-600 bg-indigo-50' },
];

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'records', label: 'My Records', icon: ClipboardList },
  { id: 'immunization', label: 'Immunization', icon: TestTube },
  { id: 'certificates', label: 'Certificates', icon: FileText },
  { id: 'events', label: 'Events & Programs', icon: Calendar },
  { id: 'contact', label: 'Contact RHU', icon: Phone },
];

export function ResidentDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');
  const [showNotifs, setShowNotifs] = useState(false);
  const [resident, setResident] = useState<any | null>(null);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [vaccinationRecords, setVaccinationRecords] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const notifications = [
    { id: 1, msg: 'Your hypertension follow-up is due on July 10, 2026.', time: '2 days ago', unread: true },
    { id: 2, msg: 'Annual influenza vaccine due October 2026. Schedule now.', time: '1 week ago', unread: true },
    { id: 3, msg: 'Medical certificate HC-2026-041 is ready for download.', time: 'Jun 10', unread: false },
  ];

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const currentUser = authAPI.getCurrentUser();
        if (!currentUser?.email) {
          throw new Error('Resident not authenticated');
        }

        const residentData = await residentsAPI.getByEmail(currentUser.email);
        setResident(residentData);

        const consultationsData = await consultationsAPI.getByResidentId(residentData.id);
        setConsultations(consultationsData || []);

        const vaccinationData = await vaccinationAPI.getRecords(residentData.id);
        setVaccinationRecords(vaccinationData || []);
      } catch (err: any) {
        setError(err?.message || 'Failed to load resident information');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const lastConsultation = consultations[0] || null;
  const currentYear = new Date().getFullYear();
  const totalVisits = consultations.length;
  const visitsThisYear = consultations.filter((c: any) => new Date(c.consultation_date).getFullYear() === currentYear).length;
  const totalPrescriptions = consultations.reduce((sum: number, c: any) => sum + (Array.isArray(c.medications) ? c.medications.length : 0), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-xl sticky top-0 z-40">
        <div className="px-4 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-red-300" fill="currentColor" />
              </div>
              <div>
                <h1 className="text-base font-bold">RedPulse RHU</h1>
                <p className="text-xs text-emerald-200">Resident Health Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <button onClick={() => setShowNotifs(!showNotifs)} className="relative p-2 rounded-lg hover:bg-white/10">
                  <Bell className="w-5 h-5" />
                  {notifications.filter(n => n.unread).length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full"></span>
                  )}
                </button>
                {showNotifs && (
                  <>
                    {/* Backdrop — closes on tap outside */}
                    <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
                    {/* Dropdown — pinned to right edge of screen on mobile */}
                    <div
                      className="fixed sm:absolute right-3 sm:right-0 top-16 sm:top-10 z-50 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden"
                      style={{ width: 'min(288px, calc(100vw - 24px))' }}
                    >
                      <div className="p-3 border-b border-gray-100 flex items-center justify-between">
                        <p className="font-bold text-gray-900 text-sm">Notifications</p>
                        <button onClick={() => setShowNotifs(false)} className="text-xs text-gray-500 hover:text-gray-700 font-medium">Close</button>
                      </div>
                      {notifications.map(n => (
                        <div key={n.id} className={`p-3 border-b border-gray-50 ${n.unread ? 'bg-emerald-50/60' : ''}`}>
                          <p className="text-xs text-gray-800 leading-relaxed">{n.msg}</p>
                          <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
                <div className="w-7 h-7 bg-emerald-300 rounded-full flex items-center justify-center">
                  <span className="text-emerald-900 font-bold text-xs">{resident ? `${resident.first_name?.[0] ?? ''}${resident.last_name?.[0] ?? ''}` : 'RS'}</span>
                </div>
                <span className="text-sm font-semibold hidden sm:block">{resident ? resident.first_name : 'Resident'}</span>
              </div>
              <button onClick={() => navigate('/')} className="p-2 rounded-lg hover:bg-white/10">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Bar — desktop only (hidden on mobile, replaced by bottom bar) */}
        <div className="hidden sm:flex px-4 gap-1 overflow-x-auto pb-0.5 scrollbar-hide">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg transition-all whitespace-nowrap flex-shrink-0 ${
                  activeTab === tab.id ? 'bg-white text-emerald-700' : 'text-emerald-100 hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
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
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors relative ${active ? 'text-emerald-600' : 'text-gray-400'}`}
              >
                {active && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-emerald-500 rounded-full" />}
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] font-semibold leading-tight text-center px-0.5 truncate w-full text-center">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-28 sm:pb-6">
        {isLoading ? (
          <div className="rounded-3xl bg-white border border-gray-200 shadow-sm p-8 text-center text-gray-700">
            Loading your resident dashboard...
          </div>
        ) : error ? (
          <div className="rounded-3xl bg-red-50 border border-red-200 shadow-sm p-8 text-center text-red-700">
            <p className="font-semibold mb-2">Unable to load your data.</p>
            <p>{error}</p>
          </div>
        ) : (
          <>
            {/* ======== HOME TAB ======== */}
        {activeTab === 'home' && (
          <div className="space-y-4 sm:space-y-5">
            {/* Welcome Card */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-5 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-emerald-200 text-sm">Good day,</p>
                  <h2 className="text-2xl font-black mt-0.5">{resident?.first_name ? `${resident.first_name} ${resident.last_name}` : 'Resident'}</h2>
                  <div className="flex flex-wrap gap-3 mt-3 text-sm">
                    <span className="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1">
                      <MapPin className="w-3.5 h-3.5" /> {resident?.barangay || 'Unknown'}
                    </span>
                    <span className="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1">
                      <Heart className="w-3.5 h-3.5" /> {resident?.blood_type || 'Unknown'}
                    </span>
                    <span className="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1">
                      <User className="w-3.5 h-3.5" /> {resident?.date_of_birth ? Math.max(new Date().getFullYear() - new Date(resident.date_of_birth).getFullYear(), 0) : '—'} y/o
                    </span>
                  </div>
                </div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-2 gap-3 text-xs">
                <div><p className="text-emerald-200">PhilHealth No.</p><p className="font-semibold">{resident?.philhealth_id || 'Not available'}</p></div>
                <div><p className="text-emerald-200">Patient ID</p><p className="font-semibold">{resident?.id || '—'}</p></div>
              </div>
            </div>

            {/* Reminders */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-amber-800 text-sm">Health Reminders</p>
                  <ul className="mt-1 space-y-1 text-sm text-amber-700">
                    <li>• Hypertension follow-up due: <strong>July 10, 2026</strong></li>
                    <li>• Annual influenza vaccine due: <strong>October 2026</strong></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Quick Access */}
            <div>
              <h3 className="font-bold text-gray-900 mb-3">Quick Access</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: 'My Consultations', icon: Stethoscope, color: 'bg-blue-600', tab: 'records' },
                  { label: 'Immunization Card', icon: TestTube, color: 'bg-indigo-600', tab: 'immunization' },
                  { label: 'My Certificates', icon: FileText, color: 'bg-green-600', tab: 'certificates' },
                  { label: 'Health Events', icon: Calendar, color: 'bg-rose-600', tab: 'events' },
                  { label: 'Contact RHU', icon: Phone, color: 'bg-teal-600', tab: 'contact' },
                  { label: 'Health Tips', icon: HeartPulse, color: 'bg-purple-600', tab: 'home' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <button key={i} onClick={() => setActiveTab(item.tab)} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all text-left flex items-center gap-3">
                      <div className={`w-9 h-9 ${item.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-4.5 h-4.5 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-gray-700 leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Last Consultation */}
            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900">Last Visit</h3>
                <button onClick={() => setActiveTab('records')} className="text-xs text-emerald-600 hover:underline">View all →</button>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-gray-900">{lastConsultation?.diagnosis || 'No consultations yet'}</p>
                    <p className="text-sm text-gray-500 mt-1">{lastConsultation?.physician_name || 'No physician assigned'}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {lastConsultation?.medications?.map((m: string, i: number) => (
                        <span key={i} className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{m}</span>
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 font-mono whitespace-nowrap ml-3">{lastConsultation?.consultation_date || '—'}</span>
                </div>
                {lastConsultation?.nextVisit && (
                  <div className="mt-3 pt-3 border-t border-gray-200 flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    <span className="text-gray-600">Next visit: <strong className="text-gray-900">{lastConsultation.nextVisit}</strong></span>
                  </div>
                )}
              </div>
            </div>

            {/* Health Tips */}
            <div>
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Star className="w-4 h-4 text-yellow-500" /> Health Tips</h3>
              <div className="space-y-3">
                {HEALTH_TIPS.map((tip, i) => {
                  const Icon = tip.icon;
                  return (
                    <div key={i} className={`rounded-xl p-4 flex items-start gap-3 ${tip.color}`}>
                      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <p className="text-sm">{tip.tip}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ======== MY RECORDS TAB ======== */}
        {activeTab === 'records' && (
          <div className="space-y-4 sm:space-y-5">
            <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><ClipboardList className="w-5 h-5 text-blue-600" /> My Health Records</h2>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Total Visits', value: totalVisits, color: 'text-blue-600' },
                { label: 'This Year', value: visitsThisYear, color: 'text-emerald-600' },
                { label: 'Prescriptions', value: totalPrescriptions, color: 'text-purple-600' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 text-center">
                  <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {consultations.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center text-gray-500">
                  No consultations recorded yet. Your past visits will appear here once they are available.
                </div>
              ) : consultations.map((c: any, i: number) => {
                const medications = Array.isArray(c.medications) ? c.medications : (typeof c.medications === 'string' ? c.medications.split(/,\s*/) : []);
                return (
                  <div key={c.id ?? i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Stethoscope className="w-4.5 h-4.5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{c.diagnosis || 'Consultation details'}</p>
                          <p className="text-sm text-gray-500">{c.physician_name || c.physician || 'Physician not available'}</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs font-mono text-gray-400">{c.consultation_date || c.date || '—'}</p>
                        {c.treatment_plan && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold mt-1 inline-block">Treatment plan</span>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs font-semibold text-gray-500 mb-1.5">Medications prescribed:</p>
                      <div className="flex flex-wrap gap-1">
                        {medications.map((m: string, idx: number) => (
                          <span key={idx} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-full">{m}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-400 mt-2">
                      <span className="font-mono">{c.id ?? `CONS-${i + 1}`}</span>
                      <button className="flex items-center gap-1 text-blue-600 hover:underline font-semibold">
                        <Download className="w-3 h-3" /> Download
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ======== IMMUNIZATION TAB ======== */}
        {activeTab === 'immunization' && (
          <div className="space-y-4 sm:space-y-5">
            <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><TestTube className="w-5 h-5 text-indigo-600" /> Immunization Record</h2>

            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0" />
              <p className="text-sm text-indigo-700">Your immunization records are verified by <strong>{RHU_INFO?.name ?? 'RHU'}</strong>. Present this screen or download your card at the RHU office.</p>
            </div>

            <div className="space-y-3">
              {vaccinationRecords.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center text-gray-500">
                  No vaccination records found. Your immunization history will appear here once available.
                </div>
              ) : vaccinationRecords.map((imm: any, i: number) => {
                const status = imm.next_dose_date ? 'up_to_date' : 'complete';
                const label = imm.next_dose_date ? 'Up to date' : 'Complete';
                return (
                  <div key={imm.id ?? i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${status === 'complete' ? 'bg-green-100' : 'bg-indigo-100'}`}>
                      <Shield className={`w-5 h-5 ${status === 'complete' ? 'text-green-600' : 'text-indigo-600'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 text-sm">{imm.vaccine_name || 'Unknown vaccine'}</p>
                      <p className="text-xs text-gray-500 mt-0.5">Last given: {imm.vaccination_date || '—'}</p>
                      {imm.next_dose_date && <p className="text-xs text-emerald-700 mt-0.5">Next due: <strong>{imm.next_dose_date}</strong></p>}
                      {imm.provider_name && <p className="text-xs text-gray-500 mt-0.5">Provided by: {imm.provider_name}</p>}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-bold flex-shrink-0 ${status === 'complete' ? 'bg-green-100 text-green-700' : 'bg-indigo-100 text-indigo-700'}`}>
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Info className="w-4 h-4 text-blue-500" /> Recommended for Adults 36+</h3>
              <div className="space-y-2 text-sm text-gray-600">
                {['Annual Influenza Vaccine', 'Pneumococcal vaccine every 5 years', 'Td booster every 10 years', 'Hepatitis B (if not previously vaccinated)', 'COVID-19 booster (per DOH schedule)'].map((r, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                    {r}
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
              <Download className="w-4 h-4" /> Download Immunization Card
            </button>
          </div>
        )}

        {/* ======== CERTIFICATES TAB ======== */}
        {activeTab === 'certificates' && (
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><FileText className="w-5 h-5 text-green-600" /> My Certificates</h2>
              <button className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700">
                + Request New
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center text-gray-500">
              No certificate records are available yet for this account.
            </div>

            <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
              <p className="text-sm font-bold text-gray-700 mb-2">Request a Certificate</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['Medical Certificate (₱50)', 'Health Certificate (₱100)', 'Barangay Health Cert (₱100)', 'Certificate of Live Birth (FREE)'].map((c, i) => (
                  <button key={i} className="bg-white border border-gray-200 rounded-lg p-2.5 text-left hover:border-green-400 hover:bg-green-50 transition-colors font-semibold text-gray-700">
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======== EVENTS & PROGRAMS TAB ======== */}
        {activeTab === 'events' && (
          <div className="space-y-4 sm:space-y-5">
            <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Calendar className="w-5 h-5 text-rose-600" /> RHU Events & Health Programs</h2>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-emerald-700">All events are <strong>FREE</strong> for registered residents of {RHU_INFO?.municipality ?? 'Nasugbu'}. Bring a valid ID and your PhilHealth card.</p>
            </div>

            <div className="space-y-3">
              {RHU_EVENTS.map((ev, i) => {
                const colorMap: Record<string, string> = {
                  red: 'bg-red-500', pink: 'bg-pink-500', blue: 'bg-blue-500',
                  green: 'bg-green-500', rose: 'bg-rose-500', orange: 'bg-orange-500', indigo: 'bg-indigo-500',
                };
                const bgMap: Record<string, string> = {
                  red: 'border-red-200 bg-red-50', pink: 'border-pink-200 bg-pink-50', blue: 'border-blue-200 bg-blue-50',
                  green: 'border-green-200 bg-green-50', rose: 'border-rose-200 bg-rose-50', orange: 'border-orange-200 bg-orange-50', indigo: 'border-indigo-200 bg-indigo-50',
                };
                return (
                  <div key={i} className={`rounded-xl border p-4 flex items-start gap-4 ${bgMap[ev.color] ?? 'border-gray-200 bg-gray-50'}`}>
                    <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${colorMap[ev.color] ?? 'bg-gray-500'}`}></div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono text-gray-500 bg-white px-2 py-0.5 rounded border border-gray-200">{ev.date}</span>
                        <span className="font-bold text-gray-900 text-sm">{ev.title}</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{ev.detail}</p>
                    </div>
                    <button className="text-xs font-semibold text-gray-500 hover:text-gray-700 flex-shrink-0 flex items-center gap-1">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3">Standing Programs (Monthly)</h3>
              <div className="space-y-2 text-sm">
                {[
                  { program: 'OPD Consultations', schedule: 'Mon–Fri, 8AM–5PM', location: 'RHU Main' },
                  { program: 'Pre-natal Check-up', schedule: 'Mon & Wed, 8AM–12NN', location: 'RHU Lying-in' },
                  { program: 'Family Planning', schedule: 'Every Tuesday, 8AM–12NN', location: 'RHU Main' },
                  { program: 'TB-DOTS Drug Collection', schedule: 'Daily, 8AM–5PM', location: 'RHU DOTS Corner' },
                  { program: 'Nutrition Counseling', schedule: 'Every Thursday', location: 'RHU Nutrition Unit' },
                  { program: 'Child Immunization', schedule: 'Wed & Fri, 8AM–12NN', location: 'RHU EPI Room' },
                  { program: 'Senior Citizen Clinic', schedule: '1st Monday/month', location: 'RHU Main' },
                ].map((p, i) => (
                  <div key={i} className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{p.program}</p>
                      <p className="text-xs text-gray-500">{p.schedule} · {p.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======== CONTACT TAB ======== */}
        {activeTab === 'contact' && (
          <div className="space-y-4 sm:space-y-5">
            <h2 className="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2"><Phone className="w-5 h-5 text-teal-600" /> Contact the RHU</h2>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-3 sm:space-y-4">
              <h3 className="font-bold text-gray-900">{RHU_INFO?.name ?? 'Nasugbu Rural Health Unit I'}</h3>
              {[
                { icon: MapPin, label: 'Address', value: RHU_INFO?.address ?? 'Nasugbu' },
                { icon: Phone, label: 'Contact', value: RHU_INFO?.contactNumber ?? '(043) 416-1234' },
                { icon: Clock, label: 'Hours', value: RHU_INFO?.operatingHours ?? 'Mon–Fri: 8:00 AM – 5:00 PM' },
                { icon: User, label: 'Municipal Health Officer', value: RHU_INFO?.chiefMHO ?? 'Dr. Rosalinda V. Castillo' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">{item.label}</p>
                      <p className="text-sm text-gray-800 font-medium mt-0.5">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-3">Services Available</h3>
              <div className="grid grid-cols-2 gap-2">
                {['OPD Consultations', 'Maternal & Child Health', 'Family Planning', 'TB-DOTS Program', 'Immunization (EPI)', 'Nutrition Assessment', 'Health Certificates', 'Sanitation Inspection', 'Disease Surveillance', 'Dental Services', 'Blood Pressure Monitoring', 'Blood Glucose Testing'].map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gray-700 bg-gray-50 rounded-lg p-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-red-800 text-sm">Emergency / After Hours</p>
                <p className="text-sm text-red-700 mt-1">For medical emergencies, call <strong>911</strong> or proceed to the nearest hospital emergency room.</p>
                <p className="text-sm text-red-700 mt-1">Nasugbu District Hospital ER: <strong>(043) 416-7777</strong></p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-3">Send a Message</h3>
              <div className="space-y-3">
                <select className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                  <option>General Inquiry</option>
                  <option>Appointment Request</option>
                  <option>Certificate Request</option>
                  <option>Health Concern</option>
                  <option>Feedback / Complaint</option>
                </select>
                <textarea rows={4} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none" placeholder="Type your message here..." />
                <button className="w-full py-2.5 bg-teal-600 text-white rounded-lg font-semibold text-sm hover:bg-teal-700 transition-colors">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    )}
      </main>
    </div>
  );
}
