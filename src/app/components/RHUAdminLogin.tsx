import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Mail, Lock, Eye, EyeOff, Shield, Settings, AlertTriangle } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';
import { RECAPTCHA_SITE_KEY } from '../../config/recaptcha';

export function RHUAdminLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [formData, setFormData] = useState({ email: '', password: '', mfaCode: '' });
  const [step, setStep] = useState<'credentials' | 'mfa'>('credentials');

  const handleCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaValue) {
      alert('Please complete the reCAPTCHA verification');
      return;
    }
    setStep('mfa');
  };

  const handleMFA = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/rhu/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center gap-2 mb-5">
            <Heart className="w-10 h-10 text-red-500" fill="currentColor" />
            <span className="text-3xl font-bold text-white">RedPulse RHU</span>
          </Link>
          <div className="inline-flex items-center gap-2 bg-purple-900/60 border border-purple-700 rounded-full px-4 py-1.5 mb-3">
            <Shield className="w-4 h-4 text-purple-300" />
            <span className="text-sm font-bold text-purple-200">MHO / Administrator Access</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Municipal Health Officer</h1>
          <p className="text-white/70 text-sm mt-1">& RHU System Administrator</p>
          <p className="text-slate-400 text-xs mt-0.5">Nasugbu Rural Health Unit I</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
          {step === 'credentials' ? (
            <form onSubmit={handleCredentials} className="space-y-5">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
                <span>Enter admin credentials</span>
                <div className="flex-1 h-px bg-white/10 mx-2"></div>
                <div className="w-5 h-5 bg-white/10 rounded-full flex items-center justify-center text-slate-500 font-bold">2</div>
                <span className="text-slate-600">MFA verification</span>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Admin Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-slate-600"
                    placeholder="admin@nasugbu.rhu.gov.ph"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={formData.password}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-11 pr-11 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-slate-600"
                    placeholder="Enter admin password"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <ReCAPTCHA ref={recaptchaRef} sitekey={RECAPTCHA_SITE_KEY} onChange={v => setCaptchaValue(v)} theme="dark" />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg"
              >
                Continue to MFA →
              </button>
            </form>
          ) : (
            <form onSubmit={handleMFA} className="space-y-5">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                <span className="text-green-400">Credentials verified</span>
                <div className="flex-1 h-px bg-white/10 mx-2"></div>
                <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
                <span>MFA verification</span>
              </div>

              <div className="bg-purple-900/40 border border-purple-700 rounded-xl p-4 text-center">
                <Shield className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-sm font-bold text-purple-200">Two-Factor Authentication</p>
                <p className="text-xs text-slate-400 mt-1">Enter the 6-digit code from your authenticator app or SMS.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">6-Digit MFA Code</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={formData.mfaCode}
                  onChange={e => setFormData({ ...formData, mfaCode: e.target.value.replace(/\D/g, '') })}
                  className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white text-center text-2xl font-mono tracking-[0.5em] placeholder-slate-700"
                  placeholder="------"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg"
              >
                Sign In to Admin Panel
              </button>

              <button type="button" onClick={() => setStep('credentials')} className="w-full text-sm text-slate-500 hover:text-slate-300 text-center">
                ← Back to credentials
              </button>
            </form>
          )}

          <div className="mt-5 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-yellow-300">Admin access is restricted to authorized DOH/LGU personnel. All sessions are logged and subject to audit per RA 10173 and DOH IT Security policies.</p>
          </div>
        </div>

        <div className="mt-6 text-center space-y-2">
          <div className="flex items-center justify-center gap-3 text-sm">
            <Link to="/rhu/login" className="text-slate-500 hover:text-slate-300">RHU Staff Login</Link>
            <span className="text-slate-700">|</span>
            <Link to="/bhw/login" className="text-slate-500 hover:text-slate-300">BHW Login</Link>
            <span className="text-slate-700">|</span>
            <Link to="/resident/login" className="text-slate-500 hover:text-slate-300">Resident Portal</Link>
          </div>
          <Link to="/" className="inline-block text-sm text-slate-600 hover:text-slate-400">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
