import { useState, useRef, useEffect } from 'react';
import { X, Send, Minimize2, Maximize2 } from 'lucide-react';
import characterImg from 'figma:asset/e833f21e17c083a2be3631fd508005874d7af728.png';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface AIChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIChatBot({ isOpen, onClose }: AIChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm Pulse, your RedPulse AI assistant! 💕 I'm here to help you with blood donation questions, eligibility checks, and anything else you need. How can I assist you today?",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Red Cross ID registration
    if (lowerMessage.includes('red cross') || lowerMessage.includes('id card') || lowerMessage.includes('donor id') || lowerMessage.includes('registration')) {
      return "Great question! Getting your Philippine Red Cross Blood Donor ID is super important! 🎴\n\nHere's how to register:\n\n📍 Visit any Red Cross Blood Service Facility\n📄 Bring your donation certificate from RedPulse\n🪪 Present a valid government ID\n✅ Fill out a simple registration form\n🎁 Get your FREE official donor ID card!\n\n**Benefits of having a Red Cross ID:**\n• Priority access to blood when you or family need it\n• Recognition at Red Cross events\n• Proof of your donation history\n• Easier check-in at donation centers\n\nWould you like me to help you find the nearest Red Cross branch? 😊";
    }

    // Certificate questions
    if (lowerMessage.includes('certificate') || lowerMessage.includes('proof') || lowerMessage.includes('download')) {
      return "You can download your donation certificate anytime! 📜\n\n**How to get your certificate:**\n1. Go to your Dashboard\n2. Click on 'Quick Actions'\n3. Select 'Download Certificate'\n\n**What's on the certificate:**\n✓ Your name and blood type\n✓ Total number of donations\n✓ Lives impacted (3 per donation!)\n✓ Last donation date\n✓ Official RedPulse & Red Cross stamps\n\n**Important:** Save or print this certificate! You'll need it when registering for your Philippine Red Cross Blood Donor ID! 🏥";
    }

    // Blood donation eligibility
    if (lowerMessage.includes('eligible') || lowerMessage.includes('donate') || lowerMessage.includes('can i')) {
      return "Great question! To be eligible to donate blood, you need to:\n\n✓ Be at least 18 years old (or 16-17 with parental consent)\n✓ Weigh at least 50 kg (110 lbs)\n✓ Be in good health\n✓ Have waited at least 3 months since your last donation\n\nWould you like me to check if you're eligible based on your last donation date?";
    }

    // Blood types
    if (lowerMessage.includes('blood type') || lowerMessage.includes('o+') || lowerMessage.includes('o-') || lowerMessage.includes('a+')) {
      return "Blood type compatibility is super important! Here's a quick guide:\n\n🩸 O- is the universal donor (can give to anyone)\n🩸 AB+ is the universal receiver (can receive from anyone)\n🩸 O+ can donate to all positive blood types\n🩸 A+ can donate to A+ and AB+\n\nWhat's your blood type? I can tell you who you can help! 😊";
    }

    // Preparation
    if (lowerMessage.includes('prepare') || lowerMessage.includes('before donation') || lowerMessage.includes('tips')) {
      return "Here are my top tips for preparing to donate:\n\n💧 Drink plenty of water (16 oz before donating)\n🍽️ Eat a healthy meal beforehand\n💤 Get a good night's sleep\n🚫 Avoid fatty foods before donation\n⏰ Bring a valid ID and your donor card\n\nThe process usually takes about 10-15 minutes for whole blood donation. You've got this! 💪";
    }

    // After donation care
    if (lowerMessage.includes('after') || lowerMessage.includes('rest') || lowerMessage.includes('recovery')) {
      return "Post-donation care is important! Here's what to do:\n\n✅ Rest for 10-15 minutes after donating\n💧 Drink extra fluids for the next 24-48 hours\n🍊 Have a snack (cookies, juice, etc.)\n💪 Avoid heavy lifting for a few hours\n🏃 Wait 24 hours before vigorous exercise\n\nIf you feel dizzy or faint, sit down and let staff know immediately!";
    }

    // System features
    if (lowerMessage.includes('how does') || lowerMessage.includes('redpulse') || lowerMessage.includes('system')) {
      return "RedPulse is pretty cool! 🚀 Here's how it works:\n\n🧠 AI matches you with nearby requests based on your blood type\n📍 Geospatial routing shows you the fastest route\n📊 Machine learning predicts response times\n🔔 You get instant notifications for urgent cases\n📈 We track your donation history and impact\n\nWe use advanced algorithms to make sure blood gets where it's needed, fast!";
    }

    // Request information
    if (lowerMessage.includes('request') || lowerMessage.includes('notification') || lowerMessage.includes('alert')) {
      return "When a hospital needs your blood type:\n\n📱 You'll get an instant notification\n🗺️ See the hospital location and estimated travel time\n⚡ View urgency level (Critical/Urgent/Routine)\n✅ One-click to accept or decline\n📊 See patient case details (anonymized)\n\nYou can respond in seconds, and we'll guide you through the rest!";
    }

    // Benefits
    if (lowerMessage.includes('benefit') || lowerMessage.includes('why') || lowerMessage.includes('reward')) {
      return "Donating blood is incredibly rewarding! 🌟\n\n❤️ You can save up to 3 lives per donation\n🏥 Free mini health screening (BP, hemoglobin, etc.)\n🎖️ Earn recognition badges and achievements\n📊 Track your impact and lives saved\n🤝 Priority access if you ever need blood yourself\n\nPlus, it feels amazing to help someone in need! Every drop counts! 💕";
    }

    // Gratitude
    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      return "You're so welcome! 🥰 Thank you for being such an awesome donor! Your generosity saves lives. Feel free to ask me anything anytime! 💕";
    }

    // Default response
    return "I'm here to help! You can ask me about:\n\n🩸 Blood donation eligibility\n📋 Preparation and post-donation care\n🏥 How RedPulse works\n📊 Your donation history and impact\n⚡ Current blood requests\n🎴 Red Cross ID registration\n📜 Downloading certificates\n💡 General blood donation facts\n\nWhat would you like to know? 😊";
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI typing delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputText),
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`fixed z-50 transition-all duration-300 
        ${isMinimized 
          ? 'bottom-4 right-4 w-80 h-20 sm:w-96' 
          : 'bottom-0 left-0 right-0 top-0 sm:bottom-4 sm:right-4 sm:left-auto sm:top-auto sm:w-[400px] sm:h-[600px] md:w-[450px] lg:w-96 lg:h-[600px]'
        }
        bg-white rounded-none sm:rounded-2xl shadow-2xl border-0 sm:border border-gray-200`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-3 sm:p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full overflow-hidden border-2 border-white shadow-lg flex-shrink-0">
            <img src={characterImg} alt="Pulse AI" className="w-full h-full object-cover object-top" />
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-base sm:text-lg truncate">Pulse AI</h3>
            <div className="flex items-center gap-1 text-xs">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white/90">Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            aria-label={isMinimized ? "Maximize chat" : "Minimize chat"}
          >
            {isMinimized ? <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" /> : <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Close chat"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="h-[calc(100%-120px)] sm:h-[calc(100%-140px)] overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className="flex items-start gap-2 max-w-[85%] sm:max-w-[80%]">
                  {message.sender === 'ai' && (
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-red-400 to-pink-400 rounded-full overflow-hidden flex-shrink-0 border-2 border-white shadow-md">
                      <img src={characterImg} alt="Pulse" className="w-full h-full object-cover object-top" />
                    </div>
                  )}
                  <div
                    className={`rounded-2xl px-3 py-2 sm:px-4 sm:py-2 ${
                      message.sender === 'user'
                        ? 'bg-red-500 text-white rounded-br-none'
                        : 'bg-gray-100 text-gray-800 rounded-bl-none'
                    }`}
                  >
                    <p className="text-xs sm:text-sm whitespace-pre-line break-words">{message.text}</p>
                    <p
                      className={`text-[10px] sm:text-xs mt-1 ${
                        message.sender === 'user' ? 'text-red-100' : 'text-gray-500'
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 max-w-[80%]">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-red-400 to-pink-400 rounded-full overflow-hidden flex-shrink-0 border-2 border-white shadow-md">
                    <img src={characterImg} alt="Pulse" className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl rounded-bl-none px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 sm:p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                disabled={!inputText.trim()}
                className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-2 sm:p-3 rounded-full hover:from-red-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex-shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}