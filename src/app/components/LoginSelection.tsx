import { Link } from 'react-router-dom';
import { Shield, ArrowLeft, Heart, Stethoscope, UserCheck, Users, User } from 'lucide-react';

export function LoginSelection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 flex items-center justify-center px-4 py-8">
      <div className="max-w-4xl w-full">

        {/* Header */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center justify-center gap-2 mb-5 group">
            <Heart className="w-10 h-10 text-red-500 group-hover:scale-110 transition-transform" fill="currentColor" />
            <span className="text-3xl font-bold text-white">RedPulse RHU</span>
          </Link>
          <div className="inline-flex items-center gap-2 bg-yellow-500/15 border border-yellow-500/30 rounded-full px-4 py-1.5 mb-4">
            <Shield className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-bold text-yellow-300">Authorized Personnel Only</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Staff & Admin Access</h1>
          <p className="text-slate-400 text-sm">Select your role to proceed. This area is restricted to authorized RHU and DOH personnel.</p>
        </div>

        {/* Primary RHU Roles */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">

          {/* RHU Staff */}
          <Link
            to="/rhu/login"
            className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-lg">
                <Stethoscope className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-lg font-bold text-white mb-1">RHU Staff</h2>
              <p className="text-slate-400 text-xs mb-4">Doctors, nurses, midwives, medical technologists, and sanitary inspectors</p>
              <span className="inline-flex items-center gap-1 text-blue-400 font-semibold text-sm group-hover:gap-2 transition-all">
                Staff Login
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>

          {/* RHU Admin */}
          <Link
            to="/rhu/admin/login"
            className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-slate-800 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-lg">
                <Shield className="w-8 h-8 text-purple-300" />
              </div>
              <h2 className="text-lg font-bold text-white mb-1">MHO / Admin</h2>
              <p className="text-slate-400 text-xs mb-4">Municipal Health Officer & System Administrator — full clinical + admin access, MFA required</p>
              <span className="inline-flex items-center gap-1 text-purple-400 font-semibold text-sm group-hover:gap-2 transition-all">
                Admin Panel
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>

          {/* BHW */}
          <Link
            to="/bhw/login"
            className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-green-500/50 rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-700 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-lg">
                <UserCheck className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-lg font-bold text-white mb-1">BHW Portal</h2>
              <p className="text-slate-400 text-xs mb-4">Barangay Health Workers assigned under this RHU</p>
              <span className="inline-flex items-center gap-1 text-green-400 font-semibold text-sm group-hover:gap-2 transition-all">
                BHW Login
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
        </div>

        {/* Other portals */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {[
            { label: 'Blood Donors', to: '/donor/login', color: 'text-red-400 hover:text-red-300' },
            { label: 'Hospital Portal', to: '/hospital/login', color: 'text-indigo-400 hover:text-indigo-300' },
            { label: 'System Admin', to: '/admin/login', color: 'text-gray-400 hover:text-gray-300' },
          ].map(({ label, to, color }) => (
            <Link key={to} to={to} className={`text-sm font-semibold ${color} transition-colors border border-white/10 px-4 py-2 rounded-lg hover:bg-white/5`}>
              {label}
            </Link>
          ))}
        </div>

        {/* Security Notice */}
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 mb-6 flex items-start gap-3">
          <Shield className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-yellow-300">
            Unauthorized access is a violation of the Data Privacy Act (RA 10173) and DOH IT Security Policy. All login attempts are logged and monitored.
          </p>
        </div>

        {/* Resident redirect */}
        <div className="text-center space-y-3">
          <div className="bg-emerald-900/30 border border-emerald-700/30 rounded-xl p-4 inline-flex items-center gap-3">
            <User className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <p className="text-sm text-emerald-300">
              Are you a resident looking for your health records?{' '}
              <Link to="/resident/login" className="font-bold text-emerald-400 hover:underline">Go to the Resident Portal →</Link>
            </p>
          </div>
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-300 font-medium text-sm transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
