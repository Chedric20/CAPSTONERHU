import { X, MapPin, Phone, Mail, Clock, Building2, Navigation, Star, AlertCircle } from 'lucide-react';
import { mockBloodBanks, calculateDistance, calculateETA } from '../utils/mockData';
import { BloodType } from '../types';
import { useMemo } from 'react';

interface NearbyBloodBanksModalProps {
  isOpen: boolean;
  onClose: () => void;
  donorLocation?: { lat: number; lng: number };
  donorBloodType?: BloodType;
}

export function NearbyBloodBanksModal({ isOpen, onClose, donorLocation = { lat: 14.5995, lng: 120.9842 }, donorBloodType = 'O+' }: NearbyBloodBanksModalProps) {
  const bloodBanksWithDistance = useMemo(() => {
    return mockBloodBanks.map(bank => ({
      ...bank,
      distance: calculateDistance(donorLocation.lat, donorLocation.lng, bank.location.lat, bank.location.lng),
      eta: calculateETA(calculateDistance(donorLocation.lat, donorLocation.lng, bank.location.lat, bank.location.lng))
    })).sort((a, b) => a.distance - b.distance);
  }, [donorLocation]);

  const getStockStatus = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'low':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'adequate':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'good':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[95vh] overflow-hidden my-4">
        {/* Header */}
        <div className="p-6 border-b flex items-center justify-between bg-gradient-to-r from-red-600 to-red-700 text-white sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Building2 className="w-7 h-7" />
              Nearby Blood Banks
            </h2>
            <p className="text-sm text-red-100 mt-1">Find the nearest location to donate blood</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-red-800 rounded-lg transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(95vh-100px)]">
          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="text-blue-600 mt-0.5">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-blue-900 text-sm">Why Donate Blood?</div>
                <div className="text-sm text-blue-800 mt-1">
                  Every donation can save up to 3 lives! Most blood banks need regular donations to maintain adequate stock levels. 
                  You can donate every 8 weeks. Call ahead to schedule an appointment.
                </div>
              </div>
            </div>
          </div>

          {/* Blood Banks List */}
          <div className="space-y-4">
            {bloodBanksWithDistance.map((bank) => {
              const myBloodStock = bank.currentStock.find(stock => stock.bloodType === donorBloodType);
              
              return (
                <div key={bank.id} className="border border-gray-200 rounded-xl p-6 hover:border-red-300 hover:shadow-lg transition-all">
                  {/* Bank Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{bank.name}</h3>
                        {bank.verified && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full flex items-center gap-1">
                            ✓ Verified
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 mb-2">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm">{bank.location.address}</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-4">
                      <div className="flex items-center gap-1 text-yellow-600 mb-1">
                        <Star className="w-4 h-4 fill-yellow-600" />
                        <span className="font-semibold">{bank.rating}</span>
                      </div>
                      <div className="text-sm text-gray-500">Rating</div>
                    </div>
                  </div>

                  {/* Distance & ETA */}
                  <div className="flex items-center gap-6 mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Navigation className="w-4 h-4 text-blue-600" />
                      <div>
                        <div className="text-xs text-gray-500">Distance</div>
                        <div className="font-semibold">{bank.distance.toFixed(1)} km</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Clock className="w-4 h-4 text-green-600" />
                      <div>
                        <div className="text-xs text-gray-500">Estimated Time</div>
                        <div className="font-semibold">{bank.eta} min</div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <a href={`tel:${bank.contactNumber}`} className="text-blue-600 hover:underline">
                        {bank.contactNumber}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <a href={`mailto:${bank.email}`} className="text-blue-600 hover:underline truncate">
                        {bank.email}
                      </a>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Operating Hours
                    </div>
                    <div className="grid md:grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-600">Weekdays:</span>{' '}
                        <span className="font-semibold text-gray-900">{bank.operatingHours.weekday}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Weekends:</span>{' '}
                        <span className="font-semibold text-gray-900">{bank.operatingHours.weekend}</span>
                      </div>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="mb-4">
                    <div className="font-semibold text-gray-900 text-sm mb-2">Services Offered</div>
                    <div className="flex flex-wrap gap-2">
                      {bank.services.map((service, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-200"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Blood Stock Status */}
                  <div className="border-t pt-4">
                    <div className="font-semibold text-gray-900 text-sm mb-3 flex items-center justify-between">
                      <span>Current Blood Stock</span>
                      {myBloodStock && (
                        <span className={`px-3 py-1 text-xs font-bold rounded-full border ${getStockStatus(myBloodStock.status)}`}>
                          Your Type ({donorBloodType}): {myBloodStock.status.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                      {bank.currentStock.map((stock) => (
                        <div
                          key={stock.bloodType}
                          className={`text-center p-2 rounded-lg border ${
                            stock.bloodType === donorBloodType ? 'ring-2 ring-red-500 border-red-500' : ''
                          } ${getStockStatus(stock.status)}`}
                        >
                          <div className="font-bold text-sm">{stock.bloodType}</div>
                          <div className="text-xs">{stock.units}u</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center gap-4 text-xs text-gray-600">
                      <span className="flex items-center gap-1">
                        <span className="w-3 h-3 bg-red-100 border border-red-300 rounded"></span>
                        Critical
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-3 h-3 bg-yellow-100 border border-yellow-300 rounded"></span>
                        Low
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-3 h-3 bg-blue-100 border border-blue-300 rounded"></span>
                        Adequate
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-3 h-3 bg-green-100 border border-green-300 rounded"></span>
                        Good
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex gap-3">
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${bank.location.lat},${bank.location.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-colors text-center font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <Navigation className="w-4 h-4" />
                      Get Directions
                    </a>
                    <a
                      href={`tel:${bank.contactNumber}`}
                      className="flex-1 bg-green-600 text-white px-4 py-2.5 rounded-lg hover:bg-green-700 transition-colors text-center font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      Call Now
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Note */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
            <div className="font-semibold text-yellow-900 text-sm mb-2">⚠️ Before You Donate</div>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• You must be at least 17 years old and weigh at least 50kg</li>
              <li>• Wait 8 weeks between whole blood donations</li>
              <li>• Bring a valid ID and have a light meal before donating</li>
              <li>• Stay hydrated and avoid strenuous activity after donation</li>
              <li>• Some blood banks may require appointment scheduling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
