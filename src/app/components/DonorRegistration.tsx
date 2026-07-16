import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Heart, ArrowLeft, Check, Upload, File, X, AlertCircle, CheckCircle } from 'lucide-react';
import { BloodType } from '../types';

export function DonorRegistration() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [skipVerification, setSkipVerification] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    bloodType: '' as BloodType | '',
    address: '',
    city: '',
    availability: true,
    agreeTerms: false,
    agreeEthics: false,
    dateOfBirth: '',
    weight: '',
    emergencyContact: '',
    emergencyPhone: '',
  });

  const bloodTypes: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files);
      setUploadedFiles([...uploadedFiles, ...newFiles]);
      setUploadStatus('success');
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      // Validate blood type selection
      if (step === 2 && !formData.bloodType) {
        alert('Please select your blood type.');
        return;
      }
      // Validate medical verification step - allow skip
      if (step === 3 && uploadedFiles.length === 0 && !skipVerification) {
        alert('Please upload at least one medical record or choose to skip verification.');
        return;
      }
      setStep(step + 1);
    } else {
      // Simulate registration with verification status
      const registrationData = {
        ...formData,
        bloodType: skipVerification ? 'N/A' : formData.bloodType,
        verified: uploadedFiles.length > 0,
        canBeMatched: uploadedFiles.length > 0,
      };
      console.log('Registration data:', registrationData);
      setTimeout(() => {
        navigate('/donor/dashboard');
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-10 h-10 text-red-600" fill="currentColor" />
            <h1 className="text-3xl font-bold">Donor Registration</h1>
          </div>
          <p className="text-gray-600">Join RedPulse and help save lives in your community</p>
          <p className="text-sm text-gray-500 mt-2">
            Already have an account?{' '}
            <Link to="/donor/login" className="text-red-600 hover:text-red-700 font-semibold">
              Sign in here
            </Link>
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= num
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step > num ? <Check className="w-6 h-6" /> : num}
                </div>
                {num < 4 && (
                  <div
                    className={`w-16 h-1 ${
                      step > num ? 'bg-red-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-20 mt-2">
            <span className={`text-sm ${step >= 1 ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
              Personal Info
            </span>
            <span className={`text-sm ${step >= 2 ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
              Medical Info
            </span>
            <span className={`text-sm ${step >= 3 ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
              Verification
            </span>
            <span className={`text-sm ${step >= 4 ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
              Ethics
            </span>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Juan Dela Cruz"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="juan@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="09171234567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Complete Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="123 Main St, Barangay Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City/Municipality *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Manila"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emergency Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.emergencyContact}
                    onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emergency Contact Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.emergencyPhone}
                    onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="09171234567"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Medical Information */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-4">Medical Information</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Blood Type *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {bloodTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, bloodType: type })}
                        className={`py-3 px-4 rounded-lg font-semibold border-2 transition-colors ${
                          formData.bloodType === type
                            ? 'bg-red-600 text-white border-red-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-red-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Donation Eligibility Criteria</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Age: 18-65 years old</li>
                    <li>• Weight: At least 50kg (110 lbs)</li>
                    <li>• Must be in good health</li>
                    <li>• No recent tattoos or piercings (within 6 months)</li>
                    <li>• Must wait 8 weeks (56 days) between whole blood donations</li>
                  </ul>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="availability"
                    checked={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.checked })}
                    className="mt-1 w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                  />
                  <label htmlFor="availability" className="text-sm text-gray-700">
                    I am currently available to donate blood when matched with a request
                  </label>
                </div>
              </div>
            )}

            {/* Step 3: Medical Verification */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-4">Medical Verification</h2>
                
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h3 className="font-semibold text-red-900 mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Why We Need Medical Records
                  </h3>
                  <div className="text-sm text-red-800 space-y-2">
                    <p><strong>Blood Type Verification:</strong> To ensure accurate matching and prevent life-threatening transfusion errors, we must verify your blood type through official medical documentation.</p>
                    <p><strong>Philippine Regulations Compliance:</strong> RA 7719 (National Blood Services Act) requires verification of donor medical information to ensure blood safety and quality.</p>
                    <p><strong>Data Privacy Act (2012):</strong> Your documents are encrypted, stored securely, and accessible only to authorized medical personnel.</p>
                    <p><strong>Preventing Fraud:</strong> Verification protects both donors and recipients from misrepresentation of medical information.</p>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="font-semibold text-blue-900 mb-3">Accepted Medical Documents</h3>
                  <div className="text-sm text-blue-800 space-y-3">
                    <div>
                      <div className="font-semibold mb-1">1. Previous Donation Certificates</div>
                      <ul className="list-disc ml-5 space-y-1">
                        <li>Philippine Red Cross blood donation certificates</li>
                        <li>Hospital-issued donation records</li>
                        <li>Blood bank receipts with blood type indicated</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">2. Laboratory Results</div>
                      <ul className="list-disc ml-5 space-y-1">
                        <li>Blood typing test results from accredited laboratories</li>
                        <li>Complete Blood Count (CBC) with blood type</li>
                        <li>Pre-employment medical exam results</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">3. Hospital Medical Records</div>
                      <ul className="list-disc ml-5 space-y-1">
                        <li>Hospital admission records showing blood type</li>
                        <li>Surgical/operation records</li>
                        <li>Maternity records (for mothers)</li>
                      </ul>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">4. Government-Issued Medical Documents</div>
                      <ul className="list-disc ml-5 space-y-1">
                        <li>Philippine Red Cross donor ID card</li>
                        <li>PhilHealth records with blood type</li>
                        <li>DOH-accredited clinic certifications</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h3 className="font-semibold text-purple-900 mb-2">Document Requirements</h3>
                  <ul className="text-sm text-purple-800 space-y-1">
                    <li>✓ Documents must clearly show your blood type ({formData.bloodType || 'selected blood type'})</li>
                    <li>✓ Your name on the document must match your registration name</li>
                    <li>✓ Scanned or clear photos acceptable (PDF, JPG, PNG formats)</li>
                    <li>✓ Documents must be from DOH-accredited facilities or official institutions</li>
                    <li>✓ At least ONE (1) document required, multiple documents preferred</li>
                    <li>✓ Documents will be reviewed within 24-48 hours</li>
                  </ul>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-red-400 transition-colors bg-gray-50">
                  <div className="text-center">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">Upload Your Medical Records</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Upload clear images or scans of your medical documents showing your blood type
                    </p>
                    
                    <div className="flex items-center justify-center gap-4">
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="medicalRecords"
                      />
                      <label
                        htmlFor="medicalRecords"
                        className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold cursor-pointer inline-flex items-center gap-2"
                      >
                        <Upload className="w-5 h-5" />
                        Choose Files
                      </label>
                      {uploadStatus === 'success' && (
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle className="w-5 h-5" />
                          <span className="font-semibold">Files uploaded successfully!</span>
                        </div>
                      )}
                    </div>
                    
                    <p className="text-xs text-gray-500 mt-3">
                      Supported formats: PDF, JPG, PNG • Max 10MB per file
                    </p>
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center justify-between">
                      <span>Uploaded Documents ({uploadedFiles.length})</span>
                      <span className="text-sm text-green-600 font-normal">✓ Ready for verification</span>
                    </h3>
                    <div className="space-y-3">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                              <File className="w-5 h-5 text-red-600" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 text-sm">{file.name}</div>
                              <div className="text-xs text-gray-500">
                                {(file.size / 1024).toFixed(2)} KB • Uploaded just now
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Remove file"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {uploadedFiles.length === 0 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-yellow-800">
                        <div className="font-semibold mb-1">No documents uploaded yet</div>
                        <p>Please upload at least one medical document to verify your blood type ({formData.bloodType || 'selected blood type'}) before proceeding.</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-gray-100 border border-gray-300 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">What Happens Next?</h3>
                  <ol className="text-sm text-gray-700 space-y-2 list-decimal ml-5">
                    <li>Your documents will be reviewed by our medical verification team within 24-48 hours</li>
                    <li>You'll receive an email notification once verification is complete</li>
                    <li>If approved, your account will be activated and you can start responding to blood requests</li>
                    <li>If additional documents are needed, we'll contact you via email or phone</li>
                  </ol>
                </div>

                {/* Skip Verification Option */}
                <div className="border-t pt-6">
                  <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-6">
                    <h3 className="font-semibold text-orange-900 mb-3 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Don't Have Medical Documents?
                    </h3>
                    <div className="text-sm text-orange-800 space-y-3 mb-4">
                      <p>You can still register and create your RedPulse account, but with the following limitations:</p>
                      <div className="bg-white border border-orange-200 rounded-lg p-4 space-y-2">
                        <div className="flex items-start gap-2">
                          <div className="text-red-600 font-bold">⚠️</div>
                          <div>
                            <div className="font-semibold text-gray-900">Blood Type: N/A</div>
                            <div className="text-xs text-gray-600">Your blood type will be marked as "Not Available" until verified</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="text-red-600 font-bold">⚠️</div>
                          <div>
                            <div className="font-semibold text-gray-900">Hidden from Available Donors</div>
                            <div className="text-xs text-gray-600">You won't appear in hospital searches or blood request matching</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="text-red-600 font-bold">⚠️</div>
                          <div>
                            <div className="font-semibold text-gray-900">No Blood Requests</div>
                            <div className="text-xs text-gray-600">Hospitals cannot send you blood donation requests</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="text-green-600 font-bold">✓</div>
                          <div>
                            <div className="font-semibold text-gray-900">Upload Later</div>
                            <div className="text-xs text-gray-600">You can upload documents anytime from your dashboard</div>
                          </div>
                        </div>
                      </div>
                      <p className="font-medium text-orange-900">
                        <strong>Recommended:</strong> Get a blood typing test from any DOH-accredited laboratory or donate blood at Philippine Red Cross to obtain your official documents.
                      </p>
                    </div>
                    
                    <div className="flex items-start gap-3 bg-white border border-orange-300 rounded-lg p-4">
                      <input
                        type="checkbox"
                        id="skipVerification"
                        checked={skipVerification}
                        onChange={(e) => {
                          setSkipVerification(e.target.checked);
                          if (e.target.checked && uploadedFiles.length > 0) {
                            if (confirm('You have uploaded documents. Are you sure you want to skip verification? Your documents will be discarded.')) {
                              setUploadedFiles([]);
                              setUploadStatus('idle');
                            } else {
                              setSkipVerification(false);
                            }
                          }
                        }}
                        className="mt-1 w-5 h-5 text-orange-600 border-orange-300 rounded focus:ring-orange-500"
                      />
                      <label htmlFor="skipVerification" className="text-sm text-gray-900">
                        <span className="font-semibold">I understand the limitations and want to skip verification for now.</span>
                        <span className="block text-xs text-gray-600 mt-1">
                          My blood type will be set to "N/A" and I won't be shown to hospitals until I upload medical documents later.
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Ethics Agreement */}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold mb-4">Ethics & Compliance Agreement</h2>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <h3 className="font-semibold text-yellow-900 mb-3">Code of Conduct</h3>
                  <div className="text-sm text-yellow-800 space-y-2">
                    <p><strong>Voluntary Donation:</strong> All blood donations through RedPulse must be voluntary and non-remunerated in compliance with RA 7719 (National Blood Services Act of 1994).</p>
                    <p><strong>No Commercial Transaction:</strong> Donors must not request, accept, or negotiate any form of payment, reward, or compensation for blood donation.</p>
                    <p><strong>Hospital Coordination:</strong> All donations are coordinated through verified hospitals and medical facilities only.</p>
                    <p><strong>Data Privacy:</strong> Your personal information is protected under the Data Privacy Act of 2012 and accessible only to authorized medical personnel.</p>
                    <p><strong>Ethical Behavior:</strong> Any misuse, exploitation, or violation of donation ethics will result in immediate account suspension and potential legal action.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="agreeTerms"
                      required
                      checked={formData.agreeTerms}
                      onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                      className="mt-1 w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                    />
                    <label htmlFor="agreeTerms" className="text-sm text-gray-700">
                      I agree to the terms and conditions of RedPulse and understand the eligibility requirements for blood donation *
                    </label>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="agreeEthics"
                      required
                      checked={formData.agreeEthics}
                      onChange={(e) => setFormData({ ...formData, agreeEthics: e.target.checked })}
                      className="mt-1 w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                    />
                    <label htmlFor="agreeEthics" className="text-sm text-gray-700">
                      I commit to voluntary, non-remunerated blood donation and agree to the Code of Conduct. I understand that any violation will result in account suspension *
                    </label>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    ✓ By completing registration, you'll join a network of verified donors committed to saving lives through ethical, voluntary blood donation.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <button
                type="button"
                onClick={() => step > 1 ? setStep(step - 1) : navigate('/')}
                className="px-6 py-2 text-gray-600 hover:text-gray-900"
              >
                {step === 1 ? 'Cancel' : 'Previous'}
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
              >
                {step === 4 ? 'Complete Registration' : 'Next'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}