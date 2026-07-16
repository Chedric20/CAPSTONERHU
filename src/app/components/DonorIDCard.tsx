import { X, Download, Share2, Heart, Award, Calendar, Droplet, QrCode } from 'lucide-react';

interface DonorIDCardProps {
  isOpen: boolean;
  onClose: () => void;
  donorData: {
    id: string;
    name: string;
    bloodType: string;
    donationCount: number;
    firstDonationDate: string;
    lastDonationDate: string;
    photo?: string;
    address: string;
    phone: string;
    emergencyContact: string;
    isFirstTimeDonor: boolean;
  };
}

export function DonorIDCard({ isOpen, onClose, donorData }: DonorIDCardProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    alert('Donor ID Card downloaded as PDF!\n\nThis card can be presented at any blood donation center.');
  };

  const handleShare = () => {
    alert('Sharing Donor ID Card!\n\nThis generates a shareable digital version for healthcare providers.');
  };

  const getDonorLevel = (count: number) => {
    if (count === 0) return { level: 'First Time Donor', color: 'bg-blue-500', icon: '🌟' };
    if (count < 5) return { level: 'Bronze Donor', color: 'bg-amber-600', icon: '🥉' };
    if (count < 10) return { level: 'Silver Donor', color: 'bg-gray-400', icon: '🥈' };
    if (count < 20) return { level: 'Gold Donor', color: 'bg-yellow-500', icon: '🥇' };
    return { level: 'Platinum Donor', color: 'bg-purple-600', icon: '💎' };
  };

  const donorLevel = getDonorLevel(donorData.donationCount);

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-2 sm:p-4 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-4xl w-full max-h-[98vh] sm:max-h-[95vh] overflow-hidden my-2 sm:my-4">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between bg-gradient-to-r from-red-600 to-pink-600 text-white">
          <div className="min-w-0 flex-1 pr-2">
            <h2 className="text-lg sm:text-2xl font-bold truncate">RedPulse Donor ID Card</h2>
            <p className="text-xs sm:text-sm text-red-100 mt-1 hidden sm:block">Official Blood Donor Identification</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-red-700 rounded-lg transition-colors flex-shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-6 overflow-y-auto max-h-[calc(98vh-70px)] sm:max-h-[calc(95vh-80px)]">
          {/* First Time Donor Banner */}
          {donorData.isFirstTimeDonor && (
            <div className="mb-4 sm:mb-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg sm:rounded-xl p-4 sm:p-6 text-center shadow-lg">
              <div className="text-3xl sm:text-5xl mb-2 sm:mb-3">🌟</div>
              <div className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2">Welcome, First-Time Donor!</div>
              <div className="text-xs sm:text-sm opacity-90">
                Thank you for taking the first step to save lives. Your donation ID is being created!
              </div>
            </div>
          )}

          {/* ID Card Preview */}
          <div className="mb-4 sm:mb-6">
            <div className="bg-gradient-to-br from-red-600 via-red-700 to-pink-700 rounded-lg sm:rounded-2xl p-4 sm:p-6 md:p-8 text-white shadow-2xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-32 h-32 sm:w-64 sm:h-64 bg-white rounded-full -translate-y-16 translate-x-16 sm:-translate-y-32 sm:translate-x-32"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-48 sm:h-48 bg-white rounded-full translate-y-12 -translate-x-12 sm:translate-y-24 sm:-translate-x-24"></div>
              </div>

              {/* Card Content */}
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4 sm:mb-6 flex-wrap gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1 sm:mb-2">
                      <Heart className="w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0" fill="currentColor" />
                      <span className="text-base sm:text-xl font-bold">RedPulse</span>
                    </div>
                    <div className="text-[10px] sm:text-xs opacity-90">Philippine Blood Donation Network</div>
                  </div>
                  <div className={`px-2 sm:px-4 py-1 sm:py-2 ${donorLevel.color} rounded-lg font-bold text-xs sm:text-sm shadow-lg whitespace-nowrap`}>
                    {donorLevel.icon} <span className="hidden xs:inline">{donorLevel.level}</span>
                  </div>
                </div>

                {/* Donor Info */}
                <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-6 mb-4 sm:mb-6">
                  {/* Photo */}
                  <div className="w-20 h-20 sm:w-32 sm:h-32 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center text-4xl sm:text-6xl backdrop-blur-sm border-2 border-white/30 flex-shrink-0">
                    {donorData.photo || '👤'}
                  </div>

                  {/* Details */}
                  <div className="flex-1 w-full min-w-0">
                    <div className="text-lg sm:text-2xl font-bold mb-2 sm:mb-3 truncate">{donorData.name}</div>
                    
                    <div className="grid grid-cols-2 gap-2 sm:gap-4">
                      <div>
                        <div className="text-[10px] sm:text-xs opacity-75">Donor ID</div>
                        <div className="font-mono font-bold text-xs sm:text-lg truncate">{donorData.id}</div>
                      </div>
                      <div>
                        <div className="text-[10px] sm:text-xs opacity-75">Blood Type</div>
                        <div className="font-bold text-2xl sm:text-3xl text-yellow-300">{donorData.bloodType}</div>
                      </div>
                      <div>
                        <div className="text-[10px] sm:text-xs opacity-75">Donations</div>
                        <div className="font-bold text-sm sm:text-lg">
                          {donorData.donationCount} {donorData.donationCount === 1 ? 'time' : 'times'}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] sm:text-xs opacity-75">Member Since</div>
                        <div className="font-bold text-xs sm:text-base">
                          {new Date(donorData.firstDonationDate).toLocaleDateString('en-US', { 
                            month: 'short', 
                            year: 'numeric' 
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* QR Code Section */}
                <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-white/30 gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] sm:text-xs opacity-75 mb-1">Last Donation</div>
                    <div className="font-semibold text-xs sm:text-base truncate">
                      {new Date(donorData.lastDonationDate).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric',
                        year: 'numeric' 
                      })}
                    </div>
                  </div>
                  <div className="w-14 h-14 sm:w-20 sm:h-20 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                    <QrCode className="w-12 h-12 sm:w-16 sm:h-16 text-red-600" />
                  </div>
                </div>
              </div>
            </div>

            <div className="text-xs text-gray-500 text-center mt-2">
              Valid ID • Present this at any RedPulse partner facility
            </div>
          </div>

          {/* Donation History */}
          <div className="bg-gray-50 rounded-lg sm:rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
            <h3 className="font-bold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2 text-sm sm:text-base">
              <Droplet className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />
              Donation Record
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-3 sm:mb-4">
              <div className="bg-white rounded-lg p-3 sm:p-4 text-center border border-gray-200">
                <div className="text-2xl sm:text-3xl font-bold text-red-600">{donorData.donationCount}</div>
                <div className="text-[10px] sm:text-xs text-gray-600 mt-1">Total Donations</div>
              </div>
              <div className="bg-white rounded-lg p-3 sm:p-4 text-center border border-gray-200">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600">
                  {donorData.donationCount * 3}
                </div>
                <div className="text-[10px] sm:text-xs text-gray-600 mt-1">Lives Saved</div>
              </div>
              <div className="bg-white rounded-lg p-3 sm:p-4 text-center border border-gray-200">
                <div className="text-2xl sm:text-3xl font-bold text-green-600">
                  {donorData.donationCount * 450}
                </div>
                <div className="text-[10px] sm:text-xs text-gray-600 mt-1">mL Donated</div>
              </div>
              <div className="bg-white rounded-lg p-3 sm:p-4 text-center border border-gray-200">
                <div className="text-xl sm:text-2xl font-bold text-purple-600">
                  {getDonorLevel(donorData.donationCount).icon}
                </div>
                <div className="text-[10px] sm:text-xs text-gray-600 mt-1 truncate">{donorLevel.level}</div>
              </div>
            </div>

            {/* Achievement Badges */}
            <div className="border-t border-gray-200 pt-3 sm:pt-4">
              <div className="text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Achievements Unlocked</div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {donorData.donationCount > 0 && (
                  <div className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    First Donation
                  </div>
                )}
                {donorData.donationCount >= 5 && (
                  <div className="px-3 py-1.5 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    5 Donations
                  </div>
                )}
                {donorData.donationCount >= 10 && (
                  <div className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    10 Donations
                  </div>
                )}
                {donorData.donationCount >= 20 && (
                  <div className="px-3 py-1.5 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    20 Donations - Hero
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-200 mb-4 sm:mb-6">
            <h3 className="font-bold text-gray-900 mb-3 sm:mb-4 text-sm sm:text-base">Donor Information</h3>
            <div className="grid md:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
              <div>
                <div className="text-gray-600 mb-1">Address</div>
                <div className="font-semibold text-gray-900 break-words">{donorData.address}</div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">Contact Number</div>
                <div className="font-semibold text-gray-900">{donorData.phone}</div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">Emergency Contact</div>
                <div className="font-semibold text-gray-900">{donorData.emergencyContact}</div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">Registration Date</div>
                <div className="font-semibold text-gray-900">
                  {new Date(donorData.firstDonationDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <div className="font-semibold text-yellow-900 mb-2 text-xs sm:text-sm">📋 Important Reminders:</div>
            <ul className="text-xs sm:text-sm text-yellow-800 space-y-1">
              <li>• Donors must wait at least 8 weeks between whole blood donations</li>
              <li className="hidden sm:list-item">• Bring this ID to expedite the donation process</li>
              <li>• Keep your contact information updated</li>
              <li className="hidden sm:list-item">• Report any adverse reactions within 24 hours</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={handleDownload}
              className="flex-1 bg-red-600 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl hover:bg-red-700 transition-colors flex items-center justify-center gap-2 font-bold shadow-lg text-sm sm:text-base"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden xs:inline">Download ID Card</span>
              <span className="xs:hidden">Download</span>
            </button>
            <button
              onClick={handleShare}
              className="flex-1 bg-white text-red-600 border-2 border-red-600 py-3 sm:py-4 rounded-lg sm:rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center gap-2 font-bold text-sm sm:text-base"
            >
              <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden xs:inline">Share Digital Card</span>
              <span className="xs:hidden">Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}