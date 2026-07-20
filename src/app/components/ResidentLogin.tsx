import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Mail, Lock, Eye, EyeOff, User, Shield, Phone, MapPin, ChevronRight } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';
import { RECAPTCHA_SITE_KEY } from '../../config/recaptcha';
import { authAPI } from '../utils/apiService';
import { RHU_INFO } from '../utils/mockData';
import { BARANGAY_NAMES } from '../../data/nasugbuBarangays';

const CATCHMENT_BARANGAYS = BARANGAY_NAMES;

export function ResidentLogin() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', contactNo: '', barangay: '', philhealthNo: '', dob: '',
  });

  // During local development allow bypassing reCAPTCHA to make testing easier
  const isDevBypass = import.meta.env.DEV || window.location.hostname === 'localhost' || !RECAPTCHA_SITE_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!captchaValue && !isDevBypass) {
      setErrorMessage('Please complete the reCAPTCHA verification.');
      return;
    }

    setIsSubmitting(true);

    try {
      if (mode === 'login') {
        const response = await authAPI.login(formData.email, formData.password);
        authAPI.setAuthToken(null, response);
      } else {
        const [firstName, ...lastNameParts] = formData.fullName.trim().split(' ');
        const lastName = lastNameParts.join(' ') || firstName;

        const response = await authAPI.register({
          username: formData.email,
          email: formData.email,
          password: formData.password,
          first_name: firstName,
          last_name: lastName,
          contact_number: formData.contactNo,
          barangay: formData.barangay,
          date_of_birth: formData.dob,
          philhealth_id: formData.philhealthNo,
        });

        authAPI.setAuthToken(null, {
          id: response.id,
          username: formData.email,
          email: formData.email,
          role: 'RESIDENT',
          resident: { id: response.residentId },
        });
      }

      navigate('/resident/dashboard');
    } catch (error: any) {
      setErrorMessage(error?.message || 'Unable to authenticate. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center gap-2 mb-4">
            <Heart className="w-10 h-10 text-red-600" fill="currentColor" />
            <span className="text-3xl font-bold text-gray-900">RedPulse RHU</span>
          </Link>
          <div className="flex items-center justify-center gap-2 mb-1">
            <User className="w-6 h-6 text-emerald-600" />
            <h1 className="text-2xl font-bold text-gray-900">Resident Portal</h1>
          </div>
          <p className="text-gray-500 text-sm flex items-center justify-center gap-1">
            <MapPin className="w-3.5 h-3.5" /> {RHU_INFO?.name ?? 'Nasugbu RHU'}
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${mode === 'login' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${mode === 'register' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Register
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                      placeholder="Juan dela Cruz"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date of Birth</label>
                    <input
                      type="date"
                      required
                      value={formData.dob}
                      onChange={e => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Contact Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        required
                        value={formData.contactNo}
                        onChange={e => setFormData({ ...formData, contactNo: e.target.value })}
                        className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                        placeholder="09XXXXXXXXX"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Barangay</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <select
                        required
                        value={formData.barangay}
                        onChange={e => setFormData({ ...formData, barangay: e.target.value })}
                        className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm appearance-none"
                      >
                        <option value="">Select</option>
                        {CATCHMENT_BARANGAYS.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">PhilHealth No. <span className="text-gray-400 font-normal">(optional)</span></label>
                    <input
                      type="text"
                      value={formData.philhealthNo}
                      onChange={e => setFormData({ ...formData, philhealthNo: e.target.value })}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                      placeholder="PH-XXXXXXXXXXXX"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                  placeholder={mode === 'register' ? 'Create a strong password' : 'Enter your password'}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'login' && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-emerald-600 border-gray-300 rounded" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold">Forgot password?</button>
              </div>
            )}

            <div>
              <ReCAPTCHA ref={recaptchaRef} sitekey={RECAPTCHA_SITE_KEY} onChange={v => setCaptchaValue(v)} />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg hover:shadow-xl"
            >
              {mode === 'login' ? 'Sign In to Resident Portal' : 'Create My Account'}
            </button>
          </form>

          <div className="mt-5 p-3 bg-emerald-50 rounded-lg border border-emerald-100 flex items-start gap-2">
            <Shield className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-emerald-700">
              Your health records are protected under the Data Privacy Act (RA 10173). Only authorized RHU personnel can view your records.
            </p>
          </div>
        </div>

        {/* What you can do */}
        <div className="mt-5 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">As a Resident, you can:</p>
          <div className="space-y-1.5">
            {[
              'View your health records and consultation history',
              'Check your immunization schedule and certificate',
              'See upcoming RHU programs and health events',
              'Download your medical and health certificates',
              'Track referrals and follow-up schedules',
              'Access family planning and maternal health info',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                <ChevronRight className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 text-center space-y-2">
          <div className="flex items-center justify-center gap-3 text-sm flex-wrap">
            <Link to="/rhu/login" className="text-gray-600 hover:text-blue-600 font-semibold">RHU Staff</Link>
            <span className="text-gray-300">|</span>
            <Link to="/rhu/admin/login" className="text-gray-600 hover:text-purple-600 font-semibold">RHU Admin</Link>
            <span className="text-gray-300">|</span>
            <Link to="/bhw/login" className="text-gray-600 hover:text-green-600 font-semibold">BHW</Link>
          </div>
          <Link to="/" className="inline-block text-sm text-gray-500 hover:text-gray-700">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
