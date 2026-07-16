import { X, Download, Share2, Award } from 'lucide-react';
import characterImg from 'figma:asset/e833f21e17c083a2be3631fd508005874d7af728.png';

interface DonationCertificateProps {
  isOpen: boolean;
  onClose: () => void;
  donorName: string;
  donationCount: number;
  bloodType: string;
  lastDonationDate: string;
}

export function DonationCertificate({
  isOpen,
  onClose,
  donorName,
  donationCount,
  bloodType,
  lastDonationDate,
}: DonationCertificateProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Simulate certificate download
    alert('Certificate downloaded! (This is a demo)');
  };

  const handleShare = () => {
    // Simulate sharing
    alert('Share functionality! (This is a demo)');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-4xl w-full max-h-[98vh] sm:max-h-[90vh] overflow-y-auto my-2 sm:my-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-800 truncate pr-2">Your Donation Certificate</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Certificate Content */}
        <div className="p-4 sm:p-8">
          {/* Congratulations Message from Pulse */}
          <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 border-2 border-red-200">
            <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full overflow-hidden border-2 sm:border-4 border-white shadow-lg flex-shrink-0">
                <img src={characterImg} alt="Pulse" className="w-full h-full object-cover object-top" />
              </div>
              <div className="flex-1 w-full">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-base sm:text-xl text-red-600">Congratulations! 🎉</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  <strong>{donorName}</strong>, you're a lifesaver! 💕 You've completed <strong>{donationCount}</strong> donation
                  {donationCount > 1 ? 's' : ''} and potentially saved up to <strong>{donationCount * 3}</strong> lives! 
                  Your dedication to helping others is truly inspiring. Keep up the amazing work!
                </p>
                <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-white rounded-lg border border-red-200">
                  <p className="text-xs sm:text-sm text-gray-700 font-semibold mb-2">📋 Important Reminder:</p>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Don't forget to register for your <strong className="text-red-600">Philippine Red Cross Blood Donation ID</strong>! 
                    Visit your nearest Red Cross branch with this certificate to get your official donor ID card. 
                    It's free and gives you priority access to blood when you or your family needs it! 🏥
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Official Certificate */}
          <div className="border-2 sm:border-4 border-red-600 rounded-lg sm:rounded-xl p-4 sm:p-8 bg-gradient-to-br from-white via-red-50/30 to-white relative overflow-hidden">
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-12 h-12 sm:w-20 sm:h-20 border-t-2 border-l-2 sm:border-t-4 sm:border-l-4 border-red-400 opacity-50"></div>
            <div className="absolute top-0 right-0 w-12 h-12 sm:w-20 sm:h-20 border-t-2 border-r-2 sm:border-t-4 sm:border-r-4 border-red-400 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-20 sm:h-20 border-b-2 border-l-2 sm:border-b-4 sm:border-l-4 border-red-400 opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-20 sm:h-20 border-b-2 border-r-2 sm:border-b-4 sm:border-r-4 border-red-400 opacity-50"></div>

            {/* Header */}
            <div className="text-center mb-6 sm:mb-8">
              <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-600 rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-red-600 mb-1 sm:mb-2">Certificate of Appreciation</h1>
              <p className="text-gray-600 text-sm sm:text-lg">RedPulse Blood Donation Management System</p>
              <div className="w-20 sm:w-32 h-0.5 sm:h-1 bg-red-600 mx-auto mt-3 sm:mt-4"></div>
            </div>

            {/* Body */}
            <div className="text-center mb-6 sm:mb-8">
              <p className="text-gray-700 text-sm sm:text-lg mb-3 sm:mb-4">This certificate is proudly presented to</p>
              <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 break-words">{donorName}</h2>
              
              <p className="text-gray-700 text-sm sm:text-lg mb-3 sm:mb-4">
                In recognition of your selfless contribution to saving lives through blood donation
              </p>

              <div className="grid grid-cols-3 gap-2 sm:gap-6 my-6 sm:my-8 max-w-2xl mx-auto">
                <div className="bg-white rounded-lg p-2 sm:p-4 shadow-md border border-red-100">
                  <div className="text-xl sm:text-3xl font-bold text-red-600">{donationCount}</div>
                  <div className="text-[10px] sm:text-sm text-gray-600 mt-1">Total Donations</div>
                </div>
                <div className="bg-white rounded-lg p-2 sm:p-4 shadow-md border border-red-100">
                  <div className="text-xl sm:text-3xl font-bold text-red-600">{bloodType}</div>
                  <div className="text-[10px] sm:text-sm text-gray-600 mt-1">Blood Type</div>
                </div>
                <div className="bg-white rounded-lg p-2 sm:p-4 shadow-md border border-red-100">
                  <div className="text-xl sm:text-3xl font-bold text-red-600">{donationCount * 3}</div>
                  <div className="text-[10px] sm:text-sm text-gray-600 mt-1">Lives Impacted</div>
                </div>
              </div>

              <p className="text-gray-600 text-xs sm:text-sm">
                Last Donation: {new Date(lastDonationDate).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-around gap-4 sm:gap-0 pt-6 sm:pt-8 border-t-2 border-red-200">
              <div className="text-center">
                <div className="w-32 sm:w-48 border-t-2 border-gray-400 mb-2 mx-auto"></div>
                <p className="text-xs sm:text-sm font-semibold text-gray-700">RedPulse System</p>
                <p className="text-[10px] sm:text-xs text-gray-500">Automated Certificate</p>
              </div>
              <div className="text-center">
                <div className="w-32 sm:w-48 border-t-2 border-gray-400 mb-2 mx-auto"></div>
                <p className="text-xs sm:text-sm font-semibold text-gray-700">Philippine Red Cross</p>
                <p className="text-[10px] sm:text-xs text-gray-500">Partner Organization</p>
              </div>
            </div>

            <div className="text-center mt-4 sm:mt-6">
              <p className="text-[10px] sm:text-xs text-gray-500">
                Certificate ID: RC-{Date.now().toString().slice(-8)} | Generated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
            <button
              onClick={handleDownload}
              className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 font-semibold text-sm sm:text-base"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden xs:inline">Download Certificate</span>
              <span className="xs:hidden">Download</span>
            </button>
            <button
              onClick={handleShare}
              className="flex-1 bg-white text-red-600 border-2 border-red-600 py-3 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2 font-semibold text-sm sm:text-base"
            >
              <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden xs:inline">Share Achievement</span>
              <span className="xs:hidden">Share</span>
            </button>
          </div>

          {/* Next Steps */}
          <div className="mt-6 sm:mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-blue-200">
            <h4 className="font-bold text-base sm:text-lg text-blue-900 mb-3">📍 Next Steps: Get Your Red Cross ID</h4>
            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-700">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[10px] sm:text-xs">
                  1
                </div>
                <p>Print or save this certificate to your phone</p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[10px] sm:text-xs">
                  2
                </div>
                <p>Visit your nearest Philippine Red Cross Blood Service Facility</p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[10px] sm:text-xs">
                  3
                </div>
                <p>Present this certificate and a valid ID to register</p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[10px] sm:text-xs">
                  4
                </div>
                <p>Receive your official Philippine Red Cross Blood Donor ID card (FREE!)</p>
              </div>
            </div>
            <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-white rounded-lg border border-blue-200">
              <p className="text-[10px] sm:text-xs text-gray-600">
                <strong>Benefits:</strong> Priority access to blood when you need it, recognition at all Red Cross events, 
                and proof of your life-saving contributions!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}