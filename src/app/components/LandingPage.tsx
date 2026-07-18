import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Heart, MapPin, Calendar, FileText, Shield, CheckCircle,
  Baby, Pill, Activity, User, ChevronRight, Phone, Clock,
  Stethoscope, TestTube, ArrowRight, Star, Bell,
  Home, Grid, CalendarDays, PhoneCall
} from 'lucide-react';
import { RHU_INFO, mockRHUStaff } from '../utils/mockData';


const LGU_OFFICIALS = [
  {
    name: 'Hon. Antonio Jose A. Barcelon',
    position: 'Municipal Mayor',
    office: 'Office of the Municipal Mayor',
    category: 'mayor',
    photo: '',
  },
  {
    name: 'Hon. Larry D. Albanio',
    position: 'Municipal Vice Mayor',
    office: 'Office of the Municipal Vice Mayor',
    category: 'vice-mayor',
    photo: '',
  },
  {
    name: 'Hon. Arlene R. Chuidian',
    position: 'Municipal Councilor',
    office: 'Committee on Health',
    category: 'councilor',
    photo: '',
  },
  {
    name: 'Hon. Marcos H. Guevarra',
    position: 'Municipal Councilor',
    office: 'Committee on Women & Family',
    category: 'councilor',
    photo: '',
  },
  {
    name: 'Hon. Anne Linette A. Vivas',
    position: 'Municipal Councilor',
    office: 'Committee on Budget & Finance',
    category: 'councilor',
    photo: '',
  },
  {
    name: 'Hon. Dionisio B. Botobara',
    position: 'Municipal Councilor',
    office: 'Committee on Social Services',
    category: 'councilor',
    photo: '',
  },
  {
    name: 'Hon. Jehiel B. Barcelon',
    position: 'Municipal Councilor',
    office: 'Committee on Social Services',
    category: 'councilor',
    photo: '',
  },
  {
    name: 'Hon. Jose Mari S. Bautista',
    position: 'Municipal Councilor',
    office: 'Committee on Social Services',
    category: 'councilor',
    photo: '',
  },
  {
    name: 'Hon. Wilfredo V. Limboc',
    position: 'Municipal Councilor',
    office: 'Committee on Social Services',
    category: 'councilor',
    photo: '',
  },
  {
    name: 'Hon. King W. Gumba',
    position: 'Municipal Councilor',
    office: 'Committee on Social Services',
    category: 'councilor',
    photo: '',
  },
];


const UPCOMING_EVENTS = [
  { date: 'Jun 20', title: 'Blood Drive — Municipal Hall', detail: 'Free BP check for all donors', color: 'bg-red-500' },
  { date: 'Jun 24', title: 'Free Cervical Cancer Screening', detail: 'Halang Barangay Hall, 8AM–12NN', color: 'bg-pink-500' },
  { date: 'Jun 28', title: 'Senior Citizens Health Fair', detail: 'Free ECG, glucose, BP monitoring', color: 'bg-blue-500' },
  { date: 'Jul 1–31', title: 'Nutrition Month (OPT+)', detail: 'Free growth monitoring for 0–5 years', color: 'bg-green-500' },
  { date: 'Jul 10', title: 'Family Planning Day', detail: 'RHU Main, free FP consultation', color: 'bg-rose-500' },
  { date: 'Aug 1', title: 'National Immunization Day', detail: 'Free vaccines for children 0–5', color: 'bg-indigo-500' },
];

const SERVICES = [
  { icon: Stethoscope, label: 'OPD Consultations', detail: 'Mon–Fri, 8AM–5PM', color: 'bg-blue-100 text-blue-700' },
  { icon: Baby, label: 'Maternal & Child Health', detail: 'Prenatal, delivery, postpartum', color: 'bg-pink-100 text-pink-700' },
  { icon: TestTube, label: 'Immunization (EPI)', detail: 'Wed & Fri, 8AM–12NN', color: 'bg-indigo-100 text-indigo-700' },
  { icon: Heart, label: 'Family Planning', detail: 'Every Tuesday, 8AM–12NN', color: 'bg-rose-100 text-rose-700' },
  { icon: Pill, label: 'TB-DOTS Program', detail: 'Daily drug collection, 8AM–5PM', color: 'bg-orange-100 text-orange-700' },
  { icon: Activity, label: 'Disease Surveillance', detail: 'PIDSR monitoring & response', color: 'bg-red-100 text-red-700' },
  { icon: FileText, label: 'Health Certificates', detail: 'Medical, health & birth certs', color: 'bg-green-100 text-green-700' },
  { icon: Shield, label: 'Sanitation Inspection', detail: 'Environmental health services', color: 'bg-teal-100 text-teal-700' },
];

export function LandingPage() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const [mobileTab, setMobileTab] = useState<'home' | 'services' | 'events' | 'contact'>('home');

  const rhu = RHU_INFO ?? {
    name: 'Nasugbu Rural Health Unit I',
    municipality: 'Nasugbu',
    province: 'Batangas',
    address: 'Poblacion, Nasugbu, Batangas',
    contactNumber: '(043) 416-1234',
    operatingHours: 'Mon–Fri: 8:00 AM – 5:00 PM',
    chiefMHO: 'Dra. Sarah D. Marquez',
    totalPopulation: 95000,
    catchmentBarangays: ['All 42 Barangays of Nasugbu'],
  };

  useEffect(() => {
    const milestones = [
      { target: 30, at: 0 },
      { target: 62, at: 420 },
      { target: 85, at: 900 },
      { target: 100, at: 1320 },
    ];
    let current = 0;
    milestones.forEach(({ target, at }) => {
      const prev = current;
      current = target;
      const duration = at === 0 ? 380 : 380;
      setTimeout(() => {
        const start = Date.now();
        const from = prev;
        const tick = () => {
          const elapsed = Date.now() - start;
          const t = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          setProgress(Math.round(from + (target - from) * ease));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, at);
    });
    setTimeout(() => setPhase(1), 600);
    setTimeout(() => setPhase(2), 1100);
    setTimeout(() => setLoading(false), 1750);
  }, []);

  if (loading) {
    return (
      <div
        className="bg-gradient-to-br from-emerald-800 via-teal-800 to-emerald-900 z-50 overflow-hidden"
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Background pulse rings */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', pointerEvents: 'none' }}>
          <div className="w-[min(60vw,220px)] h-[min(60vw,220px)] border border-emerald-600/25 rounded-full animate-ping" style={{ animationDuration: '2s' }}></div>
          <div className="absolute w-[min(82vw,320px)] h-[min(82vw,320px)] border border-emerald-700/15 rounded-full animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.3s' }}></div>
        </div>

        {/* Content block — always centered */}
        <div
          className="relative text-center"
          style={{ width: '100%', maxWidth: 320, padding: '0 24px' }}
        >
          {/* Logo */}
          <div
            className="flex flex-col items-center gap-3 transition-all duration-700"
            style={{ opacity: phase >= 0 ? 1 : 0, transform: phase >= 0 ? 'translateY(0)' : 'translateY(20px)' }}
          >
            <div className="relative inline-block">
              <div className="w-20 h-20 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-2xl mx-auto">
                <Heart className="w-10 h-10 text-white" fill="currentColor" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">RedPulse RHU</h1>
              <p className="text-emerald-300 text-xs mt-1">{rhu.name}</p>
            </div>
          </div>

          {/* Loading status */}
          <div
            className="transition-all duration-500"
            style={{ marginTop: 28, opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? 'translateY(0)' : 'translateY(10px)' }}
          >
            <p className="text-emerald-200 text-sm font-medium">
              {progress < 35 ? 'Initializing health portal…' :
               progress < 65 ? 'Loading health programs…' :
               progress < 90 ? 'Preparing your dashboard…' :
               'Almost ready…'}
            </p>
          </div>

          {/* Progress bar */}
          <div
            className="transition-all duration-500"
            style={{ marginTop: 14, opacity: phase >= 1 ? 1 : 0 }}
          >
            <div className="flex items-center justify-between text-xs text-emerald-400 mb-2">
              <span>{rhu.municipality}, {rhu.province}</span>
              <span className="font-bold">{progress}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Service pills */}
          <div
            className="flex flex-wrap justify-center gap-2 transition-all duration-700"
            style={{ marginTop: 20, opacity: phase >= 2 ? 1 : 0, transform: phase >= 2 ? 'translateY(0)' : 'translateY(10px)' }}
          >
            {['OPD', 'Immunization', 'Maternal Health', 'TB-DOTS', 'Nutrition', 'Disease Surveillance'].map((s, i) => (
              <span key={i} className="text-xs bg-white/10 border border-white/15 text-emerald-200 px-2.5 py-1 rounded-full">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      {/* ══════════════════════════════════════════════════════
          MOBILE-ONLY LAYOUT (hidden on sm+)
          ══════════════════════════════════════════════════════ */}
      <div className="sm:hidden min-h-screen bg-white">

        {/* Mobile Header */}
        <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-7 h-7 text-emerald-600" fill="currentColor" />
            <div>
              <span className="text-base font-black text-gray-900 leading-none block">RedPulse RHU</span>
              <span className="text-xs text-gray-400 leading-none">{rhu.municipality}, {rhu.province}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/resident/login" className="text-xs font-semibold text-emerald-700 border border-emerald-300 px-3 py-1.5 rounded-lg">Sign In</Link>
            <Link to="/resident/login" className="text-xs font-semibold bg-emerald-600 text-white px-3 py-1.5 rounded-lg">Register</Link>
          </div>
        </header>

        {/* Scrollable content area — pb-20 clears the bottom tab bar */}
        <div className="pb-20">

          {/* ── HOME TAB ── */}
          {mobileTab === 'home' && <>

          {/* Mobile Hero */}
          <div className="bg-gradient-to-br from-emerald-700 to-teal-800 text-white px-5 pt-8 pb-10">
            <span className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 rounded-full px-3 py-1 text-xs font-semibold mb-4">
              <MapPin className="w-3.5 h-3.5" /> {rhu.municipality} Rural Health Unit
            </span>
            <h1 className="text-3xl font-black leading-tight mb-3">
              Your Health,<br /><span className="text-emerald-300">Our Priority.</span>
            </h1>
            <p className="text-sm text-emerald-100 leading-relaxed mb-6">
              Free health services, records, certificates and community programs for all residents of {rhu.municipality}.
            </p>
            <div className="flex gap-3">
              <Link to="/resident/login" className="flex-1 text-center bg-white text-emerald-700 font-bold text-sm py-3 rounded-xl shadow">
                Access My Records
              </Link>
              <Link to="/resident/login" className="flex-1 text-center bg-white/15 border border-white/30 text-white font-semibold text-sm py-3 rounded-xl">
                Register Free
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className="bg-gray-900 text-white px-5 py-4 grid grid-cols-3 gap-2 text-center">
            <div><p className="text-xl font-black text-emerald-400">{rhu.totalPopulation.toLocaleString()}</p><p className="text-xs text-gray-400 mt-0.5">Population</p></div>
            <div><p className="text-xl font-black text-emerald-400">23</p><p className="text-xs text-gray-400 mt-0.5">Programs</p></div>
            <div><p className="text-xl font-black text-emerald-400">FREE</p><p className="text-xs text-gray-400 mt-0.5">For All</p></div>
          </div>

          {/* Alert banner */}
          <div className="mx-4 mt-4 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-3">
            <Bell className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-red-700 leading-relaxed"><strong>Dengue Alert:</strong> Active cases in Halang & Mabini. Clean your surroundings and eliminate mosquito breeding sites.</p>
          </div>

          {/* Services */}
          <div className="px-4 mt-6">
            <div className="flex items-center justify-between mb-3">
              <p className="font-black text-gray-900">Our Services</p>
              <span className="text-xs text-emerald-600 font-semibold">All FREE</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {SERVICES.map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <div key={i} className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${svc.color}`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 leading-tight">{svc.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5 leading-tight">{svc.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="px-4 mt-7">
            <p className="font-black text-gray-900 mb-3">Upcoming Events</p>
            <div className="space-y-2.5">
              {UPCOMING_EVENTS.map((ev, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${ev.color}`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">{ev.title}</p>
                    <p className="text-xs text-gray-500 truncate">{ev.detail}</p>
                  </div>
                  <span className="text-xs font-mono text-gray-400 flex-shrink-0 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">{ev.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mx-4 mt-7 bg-emerald-600 rounded-2xl p-5 text-white text-center">
            <Heart className="w-9 h-9 mx-auto mb-2 opacity-80" fill="currentColor" />
            <p className="font-black text-lg">Register as a Resident</p>
            <p className="text-sm text-emerald-100 mt-1 mb-4">Access your health records, immunization card & certificates anytime.</p>
            <Link to="/resident/login" className="inline-block bg-white text-emerald-700 font-bold text-sm px-6 py-2.5 rounded-xl shadow">
              Create Free Account
            </Link>
          </div>

          {/* Officials */}
          <div className="px-4 mt-7">
            <p className="font-black text-gray-900 mb-1">Municipal Officials</p>
            <p className="text-xs text-gray-400 mb-4">We acknowledge the support of the {rhu.municipality} Local Government</p>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {LGU_OFFICIALS.map((official, i) => {
                const colors = ['bg-emerald-600','bg-teal-600','bg-slate-600','bg-blue-600','bg-indigo-600','bg-gray-700'];
                const initials = official.name.replace('Hon. ','').split(' ').map((n: string) => n[0]).join('').slice(0,2);
                return (
                  <div key={i} className="flex-shrink-0 bg-white border border-gray-100 rounded-2xl p-4 text-center shadow-sm w-36">
                    <div className={`w-16 h-16 ${colors[i % colors.length]} rounded-full flex items-center justify-center mx-auto mb-2`}>
                      <span className="text-white font-black text-lg">{initials}</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900 leading-tight">{official.name.replace('Hon. ', '')}</p>
                    <p className="text-xs text-emerald-600 font-semibold mt-0.5">{official.position}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RHU Staff */}
          <div className="px-4 mt-7">
            <p className="font-black text-gray-900 mb-1">Our Health Team</p>
            <p className="text-xs text-gray-400 mb-4">Meet the dedicated professionals serving {rhu.municipality}</p>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {mockRHUStaff.map((staff, i) => {
                const initials = staff.name.replace(/Dr\. |Midwife |RN /g, '').split(' ').map((n: string) => n[0]).join('').slice(0, 2);
                const staffColors = ['bg-emerald-600','bg-blue-600','bg-pink-600','bg-teal-600','bg-indigo-600','bg-cyan-700'];
                return (
                  <div key={staff.id} className="flex-shrink-0 bg-white border border-gray-100 rounded-2xl p-4 text-center shadow-sm w-36">
                    <div className={`w-16 h-16 ${staffColors[i % staffColors.length]} rounded-full flex items-center justify-center mx-auto mb-2`}>
                      <span className="text-white font-black text-lg">{initials}</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900 leading-tight">{staff.name.replace('Dr. ','').replace('Midwife ','').replace('RN ','')}</p>
                    <p className="text-xs text-emerald-600 font-semibold mt-0.5 leading-tight">{staff.position.split(' ').slice(0, 2).join(' ')}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 mt-7">
            <div className="bg-gray-900 rounded-2xl p-5 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Heart className="w-5 h-5 text-red-400" fill="currentColor" />
                <span className="text-base font-bold text-white">RedPulse RHU</span>
              </div>
              <p className="text-xs text-gray-400 mb-3">© 2026 {rhu.name}</p>
              <div className="flex justify-center gap-4 text-xs text-gray-600">
                <Link to="/rhu/login" className="hover:text-gray-400">Staff Portal</Link>
                <Link to="/rhu/admin/login" className="hover:text-gray-400">Admin</Link>
                <Link to="/bhw/login" className="hover:text-gray-400">BHW</Link>
              </div>
            </div>
          </div>

          </>}

          {/* ── SERVICES TAB ── */}
          {mobileTab === 'services' && (
            <div className="px-4 pt-5">
              <p className="font-black text-gray-900 text-lg mb-1">Our Services</p>
              <p className="text-xs text-gray-400 mb-4">All FREE for {rhu.municipality} residents</p>
              <div className="grid grid-cols-2 gap-3">
                {SERVICES.map((svc, i) => {
                  const Icon = svc.icon;
                  return (
                    <div key={i} className="bg-white border border-gray-100 rounded-xl p-3.5 shadow-sm flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${svc.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-900 leading-tight">{svc.label}</p>
                        <p className="text-xs text-gray-400 mt-0.5 leading-tight">{svc.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 bg-emerald-600 rounded-2xl p-4 text-white text-center">
                <p className="font-black">Access All Services</p>
                <p className="text-xs text-emerald-100 mt-1 mb-3">Register your account to track your health records online.</p>
                <Link to="/resident/login" className="inline-block bg-white text-emerald-700 font-bold text-sm px-5 py-2 rounded-xl">
                  Register Free
                </Link>
              </div>
            </div>
          )}

          {/* ── EVENTS TAB ── */}
          {mobileTab === 'events' && (
            <div className="px-4 pt-5">
              <p className="font-black text-gray-900 text-lg mb-1">Health Events</p>
              <p className="text-xs text-gray-400 mb-4">Upcoming programs in {rhu.municipality}</p>
              <div className="space-y-2.5">
                {UPCOMING_EVENTS.map((ev, i) => (
                  <div key={i} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${ev.color}`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">{ev.title}</p>
                      <p className="text-xs text-gray-500 truncate">{ev.detail}</p>
                    </div>
                    <span className="text-xs font-mono text-gray-400 flex-shrink-0 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">{ev.date}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
                <p className="text-sm text-emerald-700 font-semibold">
                  <Link to="/resident/login" className="underline">Sign in</Link> to get personalized event reminders.
                </p>
              </div>
            </div>
          )}

          {/* ── CONTACT TAB ── */}
          {mobileTab === 'contact' && (
            <div className="px-4 pt-5">
              <p className="font-black text-gray-900 text-lg mb-4">Contact the RHU</p>
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm divide-y divide-gray-50 mb-4">
                {[
                  { icon: MapPin, label: 'Address', value: rhu.address },
                  { icon: Phone, label: 'Contact', value: rhu.contactNumber },
                  { icon: Clock, label: 'Hours', value: rhu.operatingHours },
                  { icon: Stethoscope, label: 'MHO', value: rhu.chiefMHO },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3 px-4 py-3">
                      <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-gray-400 font-semibold">{item.label}</p>
                        <p className="text-sm text-gray-700 leading-tight">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 space-y-3">
                <p className="font-bold text-gray-900">Send a Message</p>
                <select className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500">
                  <option>General Inquiry</option>
                  <option>Appointment Request</option>
                  <option>Certificate Request</option>
                  <option>Health Concern</option>
                  <option>Feedback / Complaint</option>
                </select>
                <textarea rows={3} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 resize-none" placeholder="Your message…" />
                <button className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold text-sm">Send Message</button>
              </div>
            </div>
          )}

        </div>

        {/* ── BOTTOM TAB BAR ── */}
        <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
          <div className="flex items-stretch">
            {([
              { id: 'home', label: 'Home', icon: Home },
              { id: 'services', label: 'Services', icon: Grid },
              { id: 'events', label: 'Events', icon: CalendarDays },
              { id: 'contact', label: 'Contact', icon: PhoneCall },
            ] as const).map(tab => {
              const Icon = tab.icon;
              const active = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setMobileTab(tab.id)}
                  className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 transition-colors ${active ? 'text-emerald-600' : 'text-gray-400'}`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : 'stroke-2'}`} />
                  <span className={`text-xs font-semibold ${active ? 'text-emerald-600' : 'text-gray-400'}`}>{tab.label}</span>
                  {active && <span className="absolute bottom-0 w-8 h-0.5 bg-emerald-500 rounded-full" />}
                </button>
              );
            })}
          </div>
        </nav>

      </div>

      {/* ══════════════════════════════════════════════════════
          DESKTOP LAYOUT (hidden on mobile)
          ══════════════════════════════════════════════════════ */}
      <div className="hidden sm:block">

      </div>

      {/* ══════════════════════════════════════════════════════
          DESKTOP LAYOUT (hidden on mobile)
          ══════════════════════════════════════════════════════ */}
      <div className="hidden sm:block">

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-red-600" fill="currentColor" />
            <div>
              <span className="text-lg font-black text-gray-900 tracking-tight">RedPulse RHU</span>
              <span className="hidden sm:block text-xs text-gray-500 -mt-0.5">{rhu.municipality}, {rhu.province}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="#services" className="hidden md:block text-sm text-gray-600 hover:text-gray-900 font-medium">Services</a>
            <a href="#events" className="hidden md:block text-sm text-gray-600 hover:text-gray-900 font-medium">Events</a>
            <a href="#contact" className="hidden md:block text-sm text-gray-600 hover:text-gray-900 font-medium">Contact</a>
            <Link
              to="/resident/login"
              className="text-sm bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/resident/login"
              className="text-sm border-2 border-emerald-600 text-emerald-700 px-4 py-2 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
                <MapPin className="w-4 h-4" /> {rhu.municipality} Rural Health Unit
              </div>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-5">
                Your Health,<br />
                <span className="text-emerald-300">Our Priority.</span>
              </h1>
              <p className="text-lg text-emerald-100 mb-8 leading-relaxed">
                The official digital health portal of <strong className="text-white">{rhu.name}</strong>. Access your health records, immunization card, certificates, and stay updated on community health programs — all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/resident/login"
                  className="flex items-center gap-2 bg-white text-emerald-700 px-7 py-3.5 rounded-xl font-bold hover:bg-emerald-50 transition-colors shadow-lg text-base"
                >
                  <User className="w-5 h-5" /> Access My Health Portal
                </Link>
                <a
                  href="#services"
                  className="flex items-center gap-2 bg-white/15 border border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/25 transition-colors text-base"
                >
                  Our Services <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-sm text-emerald-200">
                <div className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-300" /> Free to register</div>
                <div className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-300" /> Secure & private</div>
                <div className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-300" /> 24/7 access</div>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 space-y-3 sm:space-y-4">
                <p className="text-xs font-bold text-emerald-300 uppercase tracking-widest">As a registered resident, you can:</p>
                {[
                  { icon: FileText, text: 'View consultation history & prescriptions' },
                  { icon: TestTube, text: 'Check your immunization schedule & card' },
                  { icon: Calendar, text: 'See upcoming RHU health events' },
                  { icon: FileText, text: 'Download medical & health certificates' },
                  { icon: Bell, text: 'Get reminders for follow-ups & vaccines' },
                  { icon: Phone, text: 'Send messages to RHU staff' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-emerald-300" />
                      </div>
                      <span className="text-sm text-emerald-100">{item.text}</span>
                    </div>
                  );
                })}
                <div className="pt-3 border-t border-white/10">
                  <Link to="/resident/login" className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-400 text-white py-2.5 rounded-xl font-semibold text-sm transition-colors">
                    Register Now — It's Free <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div><p className="text-3xl font-black text-emerald-400">{rhu.totalPopulation.toLocaleString()}</p><p className="text-sm text-gray-400 mt-1">Population Served</p></div>
            <div><p className="text-3xl font-black text-emerald-400">{rhu.catchmentBarangays.length}</p><p className="text-sm text-gray-400 mt-1">Barangays Covered</p></div>
            <div><p className="text-3xl font-black text-emerald-400">23</p><p className="text-sm text-gray-400 mt-1">Health Programs</p></div>
            <div><p className="text-3xl font-black text-emerald-400">FREE</p><p className="text-sm text-gray-400 mt-1">For All Residents</p></div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">What We Offer</p>
            <h2 className="text-3xl font-black text-gray-900 mb-3">RHU Health Services</h2>
            <p className="text-gray-500 max-w-xl mx-auto">All services are free for registered residents of {rhu.municipality}. Walk-in patients are welcome.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${svc.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{svc.label}</h3>
                  <p className="text-xs text-gray-500">{svc.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-bold text-emerald-900 text-lg">Register as a Resident</p>
              <p className="text-emerald-700 text-sm mt-0.5">Create your health profile to access all services and your records online.</p>
            </div>
            <Link to="/resident/login" className="flex-shrink-0 flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors">
              Get Started <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section id="events" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Stay Updated</p>
            <h2 className="text-3xl font-black text-gray-900 mb-3">Upcoming Health Events</h2>
            <p className="text-gray-500">Community health programs open to all residents of {rhu.municipality}.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {UPCOMING_EVENTS.map((ev, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow flex items-start gap-4">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1.5 ${ev.color}`}></div>
                <div>
                  <span className="text-xs font-mono text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{ev.date}</span>
                  <p className="font-bold text-gray-900 mt-2">{ev.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{ev.detail}</p>
                  <p className="text-xs text-emerald-600 font-semibold mt-2 flex items-center gap-1">FREE for residents <CheckCircle className="w-3 h-3" /></p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            <Link to="/resident/login" className="text-emerald-600 font-semibold hover:underline">Sign in to your resident portal</Link> to get personalized event reminders.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Simple & Easy</p>
            <h2 className="text-3xl font-black text-gray-900 mb-3">How the Resident Portal Works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Register Your Account', desc: 'Create a free account using your name, barangay, contact number, and email. A valid ID or PhilHealth number helps link your records.', color: 'bg-emerald-600' },
              { step: '2', title: 'View Your Health Records', desc: 'Once verified by RHU staff, your consultation history, prescriptions, immunization card, and lab results will appear in your portal.', color: 'bg-teal-600' },
              { step: '3', title: 'Stay Connected', desc: 'Get reminders for follow-up visits, vaccine schedules, and upcoming community health programs. Download certificates anytime.', color: 'bg-green-600' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className={`w-16 h-16 ${item.color} text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-4 shadow-lg`}>
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS / TRUST ── */}
      <section className="py-16 bg-emerald-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-black mb-3">Trusted by {rhu.municipality} Residents</h2>
          <p className="text-emerald-200 mb-8 max-w-xl mx-auto">Your health data is protected under the <strong className="text-white">Data Privacy Act (RA 10173)</strong>. Only you and authorized RHU personnel can access your records.</p>
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { icon: Shield, label: 'RA 10173 Compliant', sub: 'Data Privacy Act' },
              { icon: CheckCircle, label: 'DOH Accredited', sub: 'Health Information System' },
              { icon: Star, label: 'Free for All', sub: 'No fees, no hidden charges' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-white/10 border border-white/20 rounded-2xl p-5 flex flex-col items-center gap-2">
                  <Icon className="w-8 h-8 text-emerald-300" />
                  <p className="font-bold text-white">{item.label}</p>
                  <p className="text-xs text-emerald-300">{item.sub}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10">
            <Link to="/resident/login" className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-4 rounded-xl font-bold text-base hover:bg-emerald-50 transition-colors shadow-lg">
              <User className="w-5 h-5" /> Create My Resident Account
            </Link>
          </div>
        </div>
      </section>

      {/* ── LGU OFFICIALS & RHU STAFF ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          {/* LGU Officials */}
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Local Government Unit</p>
            <h2 className="text-3xl font-black text-gray-900 mb-3">City Officials</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We acknowledge the unwavering support of the {rhu.municipality} Municipal Government in advancing community health services for all residents.
            </p>
          </div>

          {/* Mayor & Vice Mayor */}
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-8">
            {LGU_OFFICIALS.filter(o => o.category !== 'councilor').map((official, i) => {
              const initials = official.name.replace('Hon. ','').split(' ').map((n: string) => n[0]).join('').slice(0,2);
              const bgColor = i === 0 ? 'bg-emerald-600' : 'bg-teal-600';
              return (
                <div key={i} className={`flex-1 max-w-xs mx-auto sm:mx-0 rounded-2xl border-2 p-6 text-center shadow-sm ${i === 0 ? 'border-emerald-300 bg-emerald-50' : 'border-teal-200 bg-teal-50'}`}>
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className={`w-24 h-24 ${bgColor} rounded-full flex items-center justify-center shadow-lg border-4 border-white`}>
                      <span className="text-white font-black text-2xl">{initials}</span>
                    </div>
                    <span className={`absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-black border-2 border-white ${bgColor}`}>
                      {i === 0 ? 'M' : 'VM'}
                    </span>
                  </div>
                  <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${i === 0 ? 'text-emerald-600' : 'text-teal-600'}`}>{official.position}</p>
                  <h3 className="text-lg font-black text-gray-900 leading-tight">{official.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">{official.office}</p>
                  <p className="text-xs text-gray-400 mt-1">{rhu.municipality} Municipal Government</p>
                </div>
              );
            })}
          </div>

          {/* Councilors */}
          <div className="mb-16">
            <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Sangguniang Panlungsod — Health & Social Services Committees</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {LGU_OFFICIALS.filter(o => o.category === 'councilor').map((official, i) => {
                const initials = official.name.replace('Hon. ','').split(' ').map((n: string) => n[0]).join('').slice(0,2);
                const councilColors = ['bg-slate-500','bg-slate-600','bg-gray-500','bg-gray-600'];
                return (
                  <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center hover:shadow-md transition-shadow">
                    <div className={`w-16 h-16 ${councilColors[i % councilColors.length]} rounded-full flex items-center justify-center mx-auto mb-3 shadow`}>
                      <span className="text-white font-black text-base">{initials}</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900 leading-tight">{official.name}</p>
                    <p className="text-xs text-emerald-600 font-semibold mt-0.5">{official.position}</p>
                    <p className="text-xs text-gray-400 mt-0.5 leading-tight">{official.office}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-12">
            <div className="flex-1 h-px bg-gray-100"></div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-emerald-500" fill="currentColor" />
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Our Health Team</span>
              <Heart className="w-4 h-4 text-emerald-500" fill="currentColor" />
            </div>
            <div className="flex-1 h-px bg-gray-100"></div>
          </div>

          {/* RHU Staff */}
          <div className="text-center mb-10">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Meet Our Team</p>
            <h2 className="text-3xl font-black text-gray-900 mb-3">RHU Health Professionals</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Dedicated public health servants committed to providing quality, accessible, and compassionate care to every resident of {rhu.municipality}.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {mockRHUStaff.map((staff, i) => {
              const staffBgColors = ['bg-emerald-600','bg-blue-600','bg-pink-600','bg-teal-600','bg-indigo-600','bg-cyan-700'];
              const staffBg = staffBgColors[i % staffBgColors.length];
              const staffInitials = staff.name.replace(/Dr\. |Midwife |RN /g, '').split(' ').map((n: string) => n[0]).join('').slice(0, 2);
              return (
                <div key={staff.id} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 ${staffBg} rounded-2xl flex items-center justify-center shadow`}>
                      <span className="text-white font-black text-lg">{staffInitials}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-black text-gray-900 text-base leading-tight">{staff.name}</h3>
                    <p className="text-sm text-emerald-700 font-semibold mt-0.5">{staff.position}</p>
                    <p className="text-xs text-gray-400 mt-1">{staff.specialization}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${staff.employmentType === 'Plantilla' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {staff.employmentType}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${staff.philhealthAccreditation === 'Active' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
                        PhilHealth {staff.philhealthAccreditation}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {staff.schedule}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* BHW acknowledgment */}
          <div className="mt-8 bg-emerald-50 border border-emerald-100 rounded-2xl p-6 text-center">
            <p className="text-2xl font-black text-emerald-700 mb-1">47</p>
            <p className="font-bold text-gray-900">Barangay Health Workers (BHWs)</p>
            <p className="text-sm text-gray-500 mt-1 max-w-lg mx-auto">
              We extend our deepest gratitude to our {rhu.catchmentBarangays.length} barangay health workers across {rhu.catchmentBarangays.join(', ')} and beyond — the frontline of community health care.
            </p>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Find Us</p>
            <h2 className="text-3xl font-black text-gray-900">Contact the RHU</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-4 sm:space-y-5">
              {[
                { icon: MapPin, label: 'Address', value: rhu.address },
                { icon: Phone, label: 'Contact Number', value: rhu.contactNumber },
                { icon: Clock, label: 'Operating Hours', value: rhu.operatingHours },
                { icon: Stethoscope, label: 'Chief MHO', value: rhu.chiefMHO },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-emerald-700" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{item.label}</p>
                      <p className="text-gray-800 font-medium mt-0.5">{item.value}</p>
                    </div>
                  </div>
                );
              })}
              <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-500">
                <p className="font-semibold text-gray-700 mb-1">Barangays Covered</p>
                <p>{rhu.catchmentBarangays.join(' · ')}</p>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-4">Send Us a Message</h3>
              <div className="space-y-3">
                <input type="text" placeholder="Your name" className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
                <input type="tel" placeholder="Contact number" className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
                <select className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                  <option>General Inquiry</option>
                  <option>Appointment Request</option>
                  <option>Certificate Request</option>
                  <option>Health Concern</option>
                  <option>Feedback / Complaint</option>
                </select>
                <textarea rows={4} placeholder="Your message..." className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none" />
                <button className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Heart className="w-6 h-6 text-red-400" fill="currentColor" />
                <span className="text-lg font-bold text-white">RedPulse RHU</span>
              </div>
              <p className="text-sm leading-relaxed">The official health information system of {rhu.name}. Serving the residents of {rhu.municipality}, {rhu.province}.</p>
            </div>
            <div>
              <p className="font-bold text-white mb-3">Quick Links</p>
              <div className="space-y-2 text-sm">
                <Link to="/resident/login" className="block hover:text-emerald-400 transition-colors">Resident Portal</Link>
                <a href="#services" className="block hover:text-emerald-400 transition-colors">Our Services</a>
                <a href="#events" className="block hover:text-emerald-400 transition-colors">Health Events</a>
                <a href="#contact" className="block hover:text-emerald-400 transition-colors">Contact Us</a>
              </div>
            </div>
            <div>
              <p className="font-bold text-white mb-3">Legal & Compliance</p>
              <div className="space-y-1 text-sm">
                <p>✓ Data Privacy Act (RA 10173)</p>
                <p>✓ Universal Health Care Act</p>
                <p>✓ DOH Digital Health Framework</p>
                <p>✓ PhilHealth Integration</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
            <p>© 2026 {rhu.name}. All rights reserved.</p>
            {/* Discreet staff access — not advertised to residents */}
            <div className="flex items-center gap-4">
              <Link to="/rhu/login" className="hover:text-gray-400 transition-colors">Staff Portal</Link>
              <Link to="/rhu/admin/login" className="hover:text-gray-400 transition-colors">Admin</Link>
              <Link to="/bhw/login" className="hover:text-gray-400 transition-colors">BHW</Link>
            </div>
          </div>
        </div>
      </footer>
      </div>{/* end hidden sm:block desktop wrapper */}
    </div>
  );
}
