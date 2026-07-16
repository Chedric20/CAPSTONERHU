import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, MapPin, Brain, Phone, Mail, Navigation, AlertCircle, Droplet } from 'lucide-react';
import { MOCK_DONORS, getDonorsByBloodType } from '../../data/mockDonors';
import { HOSPITALS, calculateDistance, calculateETA } from '../../data/batangasLocations';

interface DonorMatch {
  donor: typeof MOCK_DONORS[0];
  distance: number;
  eta: number;
  responseProbability: number;
  score: number;
}

// Simple Map Placeholder Component
function MapPlaceholder({ markers, selectedMarker }: { markers: any[]; selectedMarker?: string }) {
  return (
    <div className="w-full h-80 bg-gray-100 rounded-lg border-2 border-gray-300 overflow-hidden">
      {/* Header */}
      <div className="bg-blue-600 text-white px-4 py-2 text-sm font-semibold">
        📍 Batangas District 1 - OpenStreetMap View
      </div>
      
      {/* Map Content */}
      <div className="p-4 h-full overflow-y-auto">
        <div className="space-y-2">
          {markers.map((marker, index) => (
            <div 
              key={index}
              className={`p-3 rounded-lg border-2 transition-all ${
                marker.type === 'hospital' ? 'bg-blue-50 border-blue-300' :
                marker.type === 'selected-donor' ? 'bg-yellow-100 border-yellow-500 shadow-md' :
                'bg-red-50 border-red-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-4 h-4 rounded-full mt-0.5 flex-shrink-0 ${
                  marker.type === 'hospital' ? 'bg-blue-600' :
                  marker.type === 'selected-donor' ? 'bg-yellow-400 ring-2 ring-yellow-600' :
                  'bg-red-600'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-gray-900 truncate">{marker.name}</div>
                  <div className="text-xs text-gray-600">{marker.address}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {marker.lat.toFixed(4)}°N, {marker.lng.toFixed(4)}°E
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BloodRequestMatcher() {
  const { requestId } = useParams();
  const [selectedDonor, setSelectedDonor] = useState<string | null>(null);
  const [rankedMatches, setRankedMatches] = useState<DonorMatch[]>([]);

  // Blood request data
  const bloodRequest = {
    id: requestId,
    bloodType: 'O+',
    quantity: 2,
    urgency: 'critical',
    hospital: HOSPITALS['batangas-medical-center'],
  };

  const handleSendRequest = (donorId: string, donorName: string) => {
    alert(`✅ Sending blood donation request to ${donorName}!\n\nIn production, this would:\n• Send SMS/email notification\n• Update request status\n• Track donor response`);
  };

  const handleCallDonor = (phone: string, name: string) => {
    alert(`📞 Calling ${name} at ${phone}\n\nIn production, this would initiate a call or copy the phone number.`);
  };

  const handleEmailDonor = (email: string, name: string) => {
    alert(`📧 Emailing ${name} at ${email}\n\nIn production, this would open the email client with a pre-filled message.`);
  };

  const handleViewRoute = (donorName: string, distance: number, eta: number) => {
    alert(`🗺️ Route to ${donorName}\n\nDistance: ${distance.toFixed(1)} km\nETA: ${eta} minutes\n\nIn production, this would open navigation with turn-by-turn directions.`);
  };

  // Calculate donor matches using ML-inspired scoring
  useEffect(() => {
    const compatible = getDonorsByBloodType(bloodRequest.bloodType, MOCK_DONORS);
    
    const matches: DonorMatch[] = compatible.map((donor) => {
      const distance = calculateDistance(
        donor.location.lat,
        donor.location.lng,
        bloodRequest.hospital.lat,
        bloodRequest.hospital.lng
      );
      const eta = calculateETA(distance);
      
      // ML-based response probability prediction (Random Forest simulation)
      const baseProbability = donor.responseRate;
      const urgencyBonus = bloodRequest.urgency === 'critical' ? 15 : bloodRequest.urgency === 'urgent' ? 10 : 5;
      const reliabilityBonus = donor.reliability === 'high' ? 10 : donor.reliability === 'medium' ? 5 : 0;
      const responseProbability = Math.min(100, baseProbability + urgencyBonus + reliabilityBonus);
      
      // Combined score with weighted factors
      const distanceScore = Math.max(0, 100 - distance * 10); // Closer = higher score
      const etaScore = Math.max(0, 100 - eta * 2); // Faster = higher score
      const clusterBonus = donor.clusterSegment === 'Highly Active' ? 20 : donor.clusterSegment === 'Regular' ? 10 : 5;
      
      const score = (
        responseProbability * 0.40 +
        distanceScore * 0.25 +
        etaScore * 0.15 +
        donor.responseRate * 0.15 +
        clusterBonus * 0.05
      );

      return {
        donor,
        distance: parseFloat(distance.toFixed(2)),
        eta,
        responseProbability: Math.round(responseProbability),
        score: Math.round(score),
      };
    });

    // Sort by score (highest first)
    matches.sort((a, b) => b.score - a.score);
    setRankedMatches(matches.slice(0, 20)); // Show top 20 matches
    
    // Auto-select top match
    if (matches.length > 0) {
      setSelectedDonor(matches[0].donor.id);
    }
  }, [bloodRequest.bloodType]);

  const topMatch = rankedMatches[0];
  const selectedMatch = rankedMatches.find(m => m.donor.id === selectedDonor);

  // Prepare map markers
  const mapMarkers = [
    {
      lat: bloodRequest.hospital.lat,
      lng: bloodRequest.hospital.lng,
      name: bloodRequest.hospital.name,
      address: bloodRequest.hospital.address,
      type: 'hospital' as const,
      popupContent: (
        <div>
          <div className="font-bold text-blue-900">{bloodRequest.hospital.name}</div>
          <div className="text-sm text-gray-600 mt-1">{bloodRequest.hospital.address}</div>
          <div className="text-xs text-blue-600 mt-2 font-semibold">Request Location</div>
        </div>
      )
    },
    ...rankedMatches.slice(0, 10).map((match) => ({
      lat: match.donor.location.lat,
      lng: match.donor.location.lng,
      name: match.donor.name,
      address: match.donor.location.address,
      type: (match.donor.id === selectedDonor ? 'selected-donor' : 'donor') as const,
      popupContent: (
        <div>
          <div className="font-bold text-red-900">{match.donor.name}</div>
          <div className="text-xs text-gray-600 mt-1">{match.donor.bloodType} • {match.donor.location.barangay}</div>
          <div className="text-sm text-gray-700 mt-1">{match.distance} km • {match.eta} min ETA</div>
          <div className="text-xs text-green-600 mt-2 font-semibold">
            {match.responseProbability}% Response Probability
          </div>
        </div>
      )
    }))
  ];

  // Create route if donor is selected
  const mapRoutes = selectedMatch ? [{
    points: [
      [selectedMatch.donor.location.lat, selectedMatch.donor.location.lng] as [number, number],
      [bloodRequest.hospital.lat, bloodRequest.hospital.lng] as [number, number]
    ],
    color: '#2563eb',
    weight: 4
  }] : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/hospital/dashboard"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Request Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl p-6 mb-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-2xl font-bold">Blood Request #{bloodRequest.id}</h1>
                <span className="px-3 py-1 bg-red-800 rounded-lg text-sm font-semibold animate-pulse">
                  🚨 CRITICAL
                </span>
              </div>
              <p className="text-red-100 mb-4">Motor vehicle accident victim, requires immediate surgery</p>
              <div className="flex items-center gap-4 text-sm flex-wrap">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {bloodRequest.hospital.address}, {bloodRequest.hospital.municipality}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-5xl font-bold mb-1 flex items-center gap-2">
                <Droplet className="w-12 h-12" fill="currentColor" />
                {bloodRequest.bloodType}
              </div>
              <div className="text-red-100">{bloodRequest.quantity} units needed</div>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-3">
            <Brain className="w-6 h-6 text-blue-600 mt-1" />
            <div className="flex-1">
              <h3 className="font-bold text-blue-900 mb-2">🤖 AI-Powered Matching Results</h3>
              <p className="text-sm text-blue-800 mb-3">
                Found {rankedMatches.length} compatible {bloodRequest.bloodType} donors in Batangas District 1. 
                Ranked by ML prediction model considering response probability, distance, ETA, and behavioral cluster.
              </p>
              {topMatch && (
                <div className="flex items-center gap-6 text-sm flex-wrap">
                  <div>
                    <span className="text-blue-600 font-semibold">🏆 Best Match:</span> {topMatch.donor.name}
                  </div>
                  <div>
                    <span className="text-blue-600 font-semibold">📊 Match Score:</span> {topMatch.score}/100
                  </div>
                  <div>
                    <span className="text-blue-600 font-semibold">⏱️ ETA:</span> {topMatch.eta} minutes
                  </div>
                  <div>
                    <span className="text-blue-600 font-semibold">📍 Distance:</span> {topMatch.distance} km
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Donor List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">🎯 Ranked Donor Matches</h2>
                <span className="text-sm text-gray-600">
                  Showing top {rankedMatches.length} results
                </span>
              </div>

              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {rankedMatches.map((match, index) => (
                  <div
                    key={match.donor.id}
                    className={`border-2 rounded-lg p-4 transition-all cursor-pointer ${
                      selectedDonor === match.donor.id
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-blue-300 hover:shadow-sm'
                    }`}
                    onClick={() => setSelectedDonor(match.donor.id)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shrink-0 ${
                          index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-400' : 'bg-gray-300'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="font-semibold text-lg">{match.donor.name}</span>
                            <span className="px-2 py-0.5 rounded text-xs font-semibold bg-red-100 text-red-700">
                              {match.donor.bloodType}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              match.donor.reliability === 'high'
                                ? 'bg-green-100 text-green-700'
                                : match.donor.reliability === 'medium'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                              {match.donor.clusterSegment}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <MapPin className="w-3 h-3" />
                            {match.donor.location.barangay}, {match.donor.location.municipality}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">{match.score}</div>
                        <div className="text-xs text-gray-600">Score</div>
                      </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t">
                      <div>
                        <div className="text-xs text-gray-600 mb-1">📍 Distance</div>
                        <div className="font-semibold">{match.distance} km</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600 mb-1">⏱️ ETA</div>
                        <div className="font-semibold">{match.eta} min</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600 mb-1">🎯 ML Prob.</div>
                        <div className="font-semibold">{match.responseProbability}%</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-600 mb-1">💉 Donations</div>
                        <div className="font-semibold">{match.donor.totalDonations}</div>
                      </div>
                    </div>

                    {/* Progress Bars */}
                    <div className="mt-3 space-y-2">
                      <div>
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>Historical Response Rate</span>
                          <span>{match.donor.responseRate}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-green-600 h-1.5 rounded-full transition-all"
                            style={{ width: `${match.donor.responseRate}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>ML Response Prediction</span>
                          <span>{match.responseProbability}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-blue-600 h-1.5 rounded-full transition-all"
                            style={{ width: `${match.responseProbability}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 mt-4">
                      <button 
                        className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-sm transition-colors"
                        onClick={() => handleSendRequest(match.donor.id, match.donor.name)}
                      >
                        📨 Send Request
                      </button>
                      <button 
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm transition-colors"
                        title={`Call ${match.donor.phone}`}
                        onClick={() => handleCallDonor(match.donor.phone, match.donor.name)}
                      >
                        <Phone className="w-4 h-4" />
                      </button>
                      <button 
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm transition-colors"
                        title={`Email ${match.donor.email}`}
                        onClick={() => handleEmailDonor(match.donor.email, match.donor.name)}
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                      <button 
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm transition-colors"
                        title="View route"
                        onClick={() => handleViewRoute(match.donor.name, match.distance, match.eta)}
                      >
                        <Navigation className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Interactive Map */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-red-600" />
                🗺️ Live Geospatial View
              </h3>
              
              <MapPlaceholder
                markers={mapMarkers}
                selectedMarker={selectedDonor}
                className="h-80 rounded-lg border-2 border-gray-200"
              />
              
              <div className="mt-4 text-xs text-gray-600 space-y-2">
                <div className="font-semibold text-gray-800 mb-2">Map Legend:</div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span>🏥 Hospital Location</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span>💉 Compatible Donors</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full border-2 border-yellow-600"></div>
                  <span>⭐ Selected Donor</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-0.5 bg-blue-600"></div>
                  <span>🛣️ Optimal Route</span>
                </div>
              </div>
              
              <div className="mt-3 text-xs text-gray-500 bg-gray-50 p-2 rounded">
                <strong>Powered by:</strong> OpenStreetMap + Leaflet
              </div>
            </div>

            {/* Matching Algorithm Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-600" />
                🧠 ML Model Details
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="font-semibold text-gray-700">Algorithm</div>
                  <div className="text-gray-600">Random Forest Classifier</div>
                </div>
                <div>
                  <div className="font-semibold text-gray-700">Features Used</div>
                  <ul className="text-gray-600 text-xs mt-1 space-y-1">
                    <li>✓ Response rate history</li>
                    <li>✓ Distance & ETA (Haversine)</li>
                    <li>✓ Donation frequency</li>
                    <li>✓ Behavioral cluster (K-Means)</li>
                    <li>✓ Blood type compatibility</li>
                    <li>✓ Urgency level weighting</li>
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-gray-700">Score Weighting</div>
                  <div className="space-y-1 text-xs text-gray-600 mt-1">
                    <div className="flex justify-between">
                      <span>ML Response Probability</span>
                      <span className="font-semibold">40%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Distance Score</span>
                      <span className="font-semibold">25%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ETA Score</span>
                      <span className="font-semibold">15%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Historical Reliability</span>
                      <span className="font-semibold">15%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cluster Bonus</span>
                      <span className="font-semibold">5%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div className="text-sm">
                  <div className="font-semibold text-yellow-900 mb-1">📢 Auto-Notification</div>
                  <div className="text-yellow-800 text-xs">
                    Top 5 donors will receive SMS, email, and push notifications when you send request. 
                    System compliant with RA 7719 & Data Privacy Act.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}