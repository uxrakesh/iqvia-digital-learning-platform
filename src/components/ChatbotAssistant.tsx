import { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User } from 'lucide-react';
import Lottie from 'lottie-react';
import useSWR from 'swr';

// Fetcher function for SWR to load Lottie animation from URL
const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function ChatbotAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm OmniMed, your AI healthcare assistant. How can I support you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load Lottie animation from LottieFiles CDN
  const { data: animationData } = useSWR(
    'https://lottie.host/be991a59-88f5-4f36-bd8c-8c419f4f1e74/FsCn1p5eRO.json',
    fetcher
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputValue);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('knee') || input.includes('knee replacement')) {
      return "Our knee replacement systems offer advanced biomechanics and proven clinical outcomes. We have total knee, partial knee, and revision systems available. Would you like specific brochure downloads or technical specifications?";
    } else if (input.includes('hip')) {
      return "We offer comprehensive hip replacement solutions including cementless and cemented stems, dual mobility systems, and revision options. Our hip systems are designed for long-term durability. Can I help you find specific product information?";
    } else if (input.includes('spine')) {
      return "Our spine portfolio includes cervical and lumbar fusion systems, motion preservation technologies, and minimally invasive solutions. What specific spine procedure are you interested in?";
    } else if (input.includes('surgical instrument') || input.includes('tools')) {
      return "We provide complete surgical instrument sets for all major orthopaedic procedures, including power tools, precision cutting guides, and specialized retractors. Which procedure category interests you?";
    } else if (input.includes('trauma')) {
      return "Our trauma systems cover plates, screws, nails, and external fixation for treating fractures and complex injuries. We support both upper and lower extremities. Need information on a specific anatomical region?";
    } else if (input.includes('sports medicine')) {
      return "Our sports medicine solutions include arthroscopic tools, soft tissue repair systems, and meniscal repair devices. These are designed for minimally invasive joint preservation. What specific application are you looking for?";
    } else if (input.includes('brochure') || input.includes('download') || input.includes('pdf')) {
      return "All product brochures are available for download on each product card. Simply click the 'Download Brochure' button on any product you're interested in. Would you like me to recommend specific products based on your needs?";
    } else if (input.includes('price') || input.includes('cost')) {
      return "For pricing information and quotes, please contact your IQVIA sales representative or submit a request through our contact form. Pricing varies based on volume, configuration, and regional factors.";
    } else if (input.includes('training') || input.includes('education')) {
      return "We offer comprehensive surgical education programs, hands-on training workshops, and virtual learning modules. Visit our Surgeon Connect platform to explore available training opportunities.";
    } else {
      return "I'm here to help you find information about our orthopaedic products, download brochures, or answer general questions. You can ask me about specific product categories like knee, hip, spine, trauma, sports medicine, or surgical instruments.";
    }
  };

  return (
    <>
      {/* Chat Button - Fixed footer with light grey gradient on all screens */}
      {!isOpen && (
        <div
          className="fixed bottom-0 left-0 right-0 z-50 flex justify-end items-end overflow-visible"
            style={{
              background: 'linear-gradient(to top, rgba(220, 220, 220, 0.85) 0%, rgba(230, 230, 230, 0.25) 40%, rgba(240, 240, 240, 0) 100%)',
            minHeight: '80px',
            height: '80px',
          }}
        >
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center justify-end -mr-8 -mb-6 md:-mr-6 md:-mb-4"
            style={{
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <div
              className="relative"
              style={{
                width: '120px',
                height: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
                boxShadow: '0 15px 40px rgba(12, 123, 192, 0.4), 0 5px 15px rgba(0, 0, 0, 0.2)',
                border: '3px solid rgba(255, 255, 255, 0.3)',
              }}
            >
              <Lottie
                animationData={animationData}
                loop
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 flex flex-col"
          style={{
            width: 'auto',
            maxWidth: '380px',
            height: 'min(600px, calc(100vh - 120px))',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)',
            backdropFilter: 'blur(40px) saturate(180%)',
            WebkitBackdropFilter: 'blur(40px) saturate(180%)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            boxShadow: '0 25px 70px rgba(12, 123, 192, 0.2), 0 10px 30px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            className="shrink-0 p-5 flex items-center justify-between"
            style={{
              background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                }}
              >
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    color: '#FFFFFF',
                    lineHeight: '1.2',
                  }}
                >
                  OmniMed
                </h3>
                <p
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 400,
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.8)',
                  }}
                >
                  Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div
                  className="shrink-0 flex items-center justify-center"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: message.sender === 'bot'
                      ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)'
                      : 'linear-gradient(135deg, #78BE20 0%, #5a9518 100%)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                  }}
                >
                  {message.sender === 'bot' ? (
                    <Bot className="w-4 h-4 text-white" />
                  ) : (
                    <User className="w-4 h-4 text-white" />
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className="max-w-[70%] p-3 rounded-2xl"
                  style={{
                    background: message.sender === 'bot'
                      ? 'rgba(12, 123, 192, 0.1)'
                      : 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
                    border: message.sender === 'bot'
                      ? '1px solid rgba(12, 123, 192, 0.2)'
                      : '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: message.sender === 'user'
                      ? '0 4px 12px rgba(12, 123, 192, 0.2)'
                      : 'none',
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 400,
                      fontSize: '14px',
                      color: message.sender === 'bot' ? '#303030' : '#FFFFFF',
                      lineHeight: '1.5',
                    }}
                  >
                    {message.text}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            className="shrink-0 p-4"
            style={{
              background: 'rgba(255, 255, 255, 0.5)',
              backdropFilter: 'blur(10px)',
              borderTop: '1px solid rgba(0, 0, 0, 0.05)',
            }}
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 rounded-[12px] border border-[#dddddd] text-[14px] text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#0C7BC0] placeholder:text-[#c1c1c1]"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  background: 'rgba(255, 255, 255, 0.9)',
                }}
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="shrink-0 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: inputValue.trim()
                    ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)'
                    : 'rgba(0, 0, 0, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: inputValue.trim()
                    ? '0 4px 12px rgba(12, 123, 192, 0.3)'
                    : 'none',
                }}
              >
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}