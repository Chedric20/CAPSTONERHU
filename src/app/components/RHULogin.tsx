import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Mail, Lock, Eye, EyeOff, Stethoscope, Shield } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';
import { RECAPTCHA_SITE_KEY } from '../../config/recaptcha';

export function RHULogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [formData, setFormData] = useState({ email: '', password: '', role: 'Rural Health Midwife' });

  const roles = ['Rural Health Midwife', 'Public Health Nurse', 'Medical Technologist', 'Sanitary Inspector', 'Administrative Staff'];

  const roleRoutes: Record<string, string> = {
    'Rural Health Midwife': '/rhu/dashboard/midwife',
    'Public Health Nurse': '/rhu/dashboard/nurse',
    'Medical Technologist': '/rhu/dashboard/medtech',
    'Sanitary Inspector': '/rhu/dashboard/sanitary',
    'Administrative Staff': '/rhu/dashboard/admin-staff',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaValue) {
      alert('Please complete the reCAPTCHA verification');
      return;
    }
    navigate(roleRoutes[formData.role] ?? '/rhu/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center gap-2 mb-4">
            <Heart className="w-10 h-10 text-red-600" fill="currentColor" />
            <span className="text-3xl font-bold text-gray-900">RedPulse RHU</span>
          </Link>
          <div className="flex items-center justify-center gap-2 mb-1">
            <Stethoscope className="w-6 h-6 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">RHU Staff Portal</h1>
          </div>
          <p className="text-gray-500 text-sm">Nasugbu Rural Health Unit</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Staff Role</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">RHU Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="yourname@nasugbu.rhu.ph"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-11 pr-11 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your password"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <button type="button" className="text-sm text-blue-600 hover:text-blue-700 font-semibold">Forgot password?</button>
            </div>

            <div className="mt-2">
              <ReCAPTCHA ref={recaptchaRef} sitekey={RECAPTCHA_SITE_KEY} onChange={(v) => setCaptchaValue(v)} />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl"
            >
              Sign In to RHU Portal
            </button>
          </form>

          <div className="mt-5 p-3 bg-blue-50 rounded-lg border border-blue-100 flex items-start gap-2">
            <Shield className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-blue-700">Access is restricted to authorized Nasugbu RHU personnel only. All login attempts are logged and audited per DOH policy.</p>
          </div>
        </div>

        <div className="mt-6 text-center space-y-3">
          <div className="flex items-center justify-center gap-4 text-sm">
            <Link to="/rhu/admin/login" className="text-gray-500 hover:text-purple-600 font-semibold">RHU Admin</Link>
            <span className="text-gray-300">|</span>
            <Link to="/bhw/login" className="text-gray-500 hover:text-green-600 font-semibold">BHW Portal</Link>
          </div>
          <p className="text-xs text-gray-400">
            Resident? <Link to="/resident/login" className="text-emerald-600 hover:underline font-semibold">Go to Resident Portal</Link>
          </p>
          <Link to="/" className="inline-block text-sm text-gray-400 hover:text-gray-700">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
