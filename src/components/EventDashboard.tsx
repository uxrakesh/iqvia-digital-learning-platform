import { useState } from 'react';
import { Home, Search, Calendar, MapPin, Monitor, Clock, TrendingUp, Users, Star, ArrowRight, Filter, X, Mail, Phone, User, DollarSign, Coffee, Utensils, CheckCircle2, AlertCircle } from 'lucide-react';
import { ProfileDropdown } from './ProfileDropdown';
import iqviaLogo from "figma:asset/a08378460a207b5fc0181f11861ac98a81119f16.png";
import surgeonConnectLogo from "figma:asset/d333e10ed7ba8502b692d93192bd617d8d950499.png";

interface EventDashboardProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToSurgeonConnect?: () => void;
}

interface DashboardEvent {
  id: string;
  title: string;
  category: string;
  date: string;
  startTime: string;
  endTime: string;
  timezone: string;
  location: string;
  city?: string;
  country?: string;
  isVirtual: boolean;
  eid: string;
  attendeeCount?: number;
  isRecommended?: boolean;
  isTrending?: boolean;
  isPeerAttending?: boolean;
}

const mockEvents: DashboardEvent[] = [
  {
    id: '1',
    title: 'Primary to Revision Hip Arthroplasty Advanced Lab',
    category: 'Hip Replacement',
    date: '2026-07-15',
    startTime: '10:00 AM',
    endTime: '4:00 PM',
    timezone: 'ET',
    location: 'Carolinas Surgical Skills Center',
    city: 'Charlotte',
    country: 'USA',
    isVirtual: false,
    eid: 'EID76343',
    attendeeCount: 18,
    isRecommended: true,
    isTrending: true,
  },
  {
    id: '2',
    title: 'FlexMotion™ Knee Partial to Revision Advanced Course',
    category: 'Knee Replacement',
    date: '2026-08-22',
    startTime: '4:00 PM',
    endTime: '9:00 PM',
    timezone: 'ET',
    location: 'Castele Learning Center',
    city: 'Boston',
    country: 'USA',
    isVirtual: false,
    eid: 'EID76346',
    attendeeCount: 12,
    isRecommended: true,
    isPeerAttending: true,
  },
  {
    id: '3',
    title: 'SpineTech™ Cervical Disc Virtual Workshop',
    category: 'Spine Solutions',
    date: '2026-09-18',
    startTime: '2:00 PM',
    endTime: '5:00 PM',
    timezone: 'ET',
    location: 'Virtual Event',
    isVirtual: true,
    eid: 'EID76401',
    attendeeCount: 89,
    isRecommended: true,
    isTrending: true,
    isPeerAttending: true,
  },
  {
    id: '4',
    title: 'SurgiGuide™ Robotic Platform Master Training',
    category: 'Surgical Instruments',
    date: '2026-10-22',
    startTime: '9:00 AM',
    endTime: '5:00 PM',
    timezone: 'CT',
    location: 'Advanced Surgical Institute',
    city: 'Chicago',
    country: 'USA',
    isVirtual: false,
    eid: 'EID76455',
    attendeeCount: 10,
    isTrending: true,
  },
  {
    id: '5',
    title: 'OrthoLock™ Trauma Management Symposium',
    category: 'Trauma & Extremities',
    date: '2026-11-25',
    startTime: '8:00 AM',
    endTime: '6:00 PM',
    timezone: 'PT',
    location: 'Pacific Medical Center',
    city: 'San Francisco',
    country: 'USA',
    isVirtual: false,
    eid: 'EID76488',
    attendeeCount: 45,
    isPeerAttending: true,
    isTrending: true,
  },
  {
    id: '6',
    title: 'Sports Medicine Innovation Summit',
    category: 'Sports Medicine',
    date: '2026-12-28',
    startTime: '9:00 AM',
    endTime: '4:00 PM',
    timezone: 'ET',
    location: 'Virtual Event',
    isVirtual: true,
    eid: 'EID76512',
    attendeeCount: 120,
    isRecommended: true,
    isTrending: true,
  },
];

const categories = ['All Categories', 'Hip Replacement', 'Knee Replacement', 'Spine Solutions', 'Surgical Instruments', 'Trauma & Extremities', 'Sports Medicine'];

interface EventRegistrationModalProps {
  event: DashboardEvent;
  onClose: () => void;
  getCourseDescription: () => string;
  registrationDeadline: Date;
  agreedToConsent: boolean;
  setAgreedToConsent: (value: boolean) => void;
}

function EventRegistrationModal({ 
  event, 
  onClose, 
  getCourseDescription, 
  registrationDeadline,
  agreedToConsent,
  setAgreedToConsent 
}: EventRegistrationModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: 'rgba(20, 11, 66, 0.7)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.95) 100%)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          boxShadow: '0 24px 80px rgba(12, 123, 192, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
          border: '2px solid rgba(255, 255, 255, 0.5)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className="sticky top-0 z-10 p-6 rounded-t-3xl"
          style={{
            background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="px-3 py-1 rounded-full text-xs"
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    color: '#FFFFFF',
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 600,
                  }}
                >
                  {event.category}
                </span>
                <span
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: 'rgba(255, 255, 255, 0.9)',
                  }}
                >
                  {event.eid}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 700,
                  fontSize: '24px',
                  color: '#FFFFFF',
                  marginBottom: '8px',
                }}
              >
                {event.title}
              </h3>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-white" />
                  <span
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontSize: '14px',
                      color: 'rgba(255, 255, 255, 0.95)',
                    }}
                  >
                    {new Date(event.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'long', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-white" />
                  <span
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontSize: '14px',
                      color: 'rgba(255, 255, 255, 0.95)',
                    }}
                  >
                    {event.startTime} - {event.endTime} {event.timezone}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex items-center justify-center rounded-full transition-all hover:scale-110"
              style={{
                width: '36px',
                height: '36px',
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
              }}
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Course Description */}
          <div>
            <h4
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 700,
                fontSize: '18px',
                color: '#140B42',
                marginBottom: '12px',
              }}
            >
              Course Details
            </h4>
            <p
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontSize: '14px',
                color: '#374151',
                lineHeight: '1.6',
              }}
            >
              {getCourseDescription()}
            </p>
          </div>

          {/* Event Information */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: 'linear-gradient(135deg, rgba(12, 123, 192, 0.05) 0%, rgba(20, 11, 66, 0.05) 100%)',
              border: '1px solid rgba(12, 123, 192, 0.15)',
            }}
          >
            <h4
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
                color: '#140B42',
                marginBottom: '16px',
              }}
            >
              Event Information
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                {event.isVirtual ? (
                  <Monitor className="w-5 h-5 text-[#78BE20] mt-0.5 flex-shrink-0" />
                ) : (
                  <MapPin className="w-5 h-5 text-[#9F1F63] mt-0.5 flex-shrink-0" />
                )}
                <div>
                  <p
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 600,
                      fontSize: '14px',
                      color: '#140B42',
                    }}
                  >
                    {event.isVirtual ? 'Virtual Event' : event.location}
                  </p>
                  {!event.isVirtual && event.city && event.country && (
                    <p
                      style={{
                        fontFamily: 'Noto Sans, sans-serif',
                        fontSize: '13px',
                        color: '#6B7280',
                      }}
                    >
                      {event.city}, {event.country}
                    </p>
                  )}
                </div>
              </div>
              {event.attendeeCount && (
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-[#0C7BC0] flex-shrink-0" />
                  <p
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontSize: '14px',
                      color: '#374151',
                    }}
                  >
                    {event.attendeeCount} surgeons already registered
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Registration & Amenities */}
          <div>
            <h4
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
                color: '#140B42',
                marginBottom: '16px',
              }}
            >
              Registration & Amenities
            </h4>
            <div
              className="rounded-xl p-5"
              style={{
                background: 'linear-gradient(135deg, rgba(120, 190, 32, 0.08) 0%, rgba(120, 190, 32, 0.05) 100%)',
                border: '1px solid rgba(120, 190, 32, 0.2)',
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <CheckCircle2 className="w-5 h-5 text-[#78BE20] mt-0.5 flex-shrink-0" />
                <p
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontSize: '14px',
                    color: '#374151',
                    lineHeight: '1.6',
                  }}
                >
                  {event.isVirtual 
                    ? 'Registration for this virtual workshop is complimentary. All participants will receive access to the virtual platform, downloadable course materials, and a digital certificate of completion upon finishing the program. Interactive Q&A sessions and breakout rooms will be available throughout the event.'
                    : 'Registration for this course is complimentary for all qualified healthcare professionals. All participants will enjoy lunch and break refreshments throughout the day. Please note that travel and hotel accommodations are not covered for this local event. Scrubs will be available at the laboratory facility for all hands-on training sessions.'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Host/Staff Details */}
          <div>
            <h4
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
                color: '#140B42',
                marginBottom: '16px',
              }}
            >
              Host & Staff Details
            </h4>
            <div className="space-y-3">
              <div
                className="rounded-xl p-4"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.6) 100%)',
                  border: '1px solid rgba(12, 123, 192, 0.2)',
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex items-center justify-center rounded-full flex-shrink-0"
                    style={{
                      width: '40px',
                      height: '40px',
                      background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
                    }}
                  >
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p
                      style={{
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 700,
                        fontSize: '15px',
                        color: '#140B42',
                        marginBottom: '4px',
                      }}
                    >
                      Dr. Michael Richardson
                    </p>
                    <p
                      style={{
                        fontFamily: 'Noto Sans, sans-serif',
                        fontSize: '13px',
                        color: '#6B7280',
                        marginBottom: '8px',
                      }}
                    >
                      Lead Instructor • Chief of Orthopedic Surgery
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-[#0C7BC0]" />
                        <a
                          href="mailto:m.richardson@surgicalcenter.com"
                          style={{
                            fontFamily: 'Noto Sans, sans-serif',
                            fontSize: '13px',
                            color: '#0C7BC0',
                            textDecoration: 'none',
                          }}
                        >
                          m.richardson@surgicalcenter.com
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[#0C7BC0]" />
                        <span
                          style={{
                            fontFamily: 'Noto Sans, sans-serif',
                            fontSize: '13px',
                            color: '#374151',
                          }}
                        >
                          +1 (555) 123-4567
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div
                className="rounded-xl p-4"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.6) 100%)',
                  border: '1px solid rgba(12, 123, 192, 0.2)',
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex items-center justify-center rounded-full flex-shrink-0"
                    style={{
                      width: '40px',
                      height: '40px',
                      background: 'linear-gradient(135deg, #78BE20 0%, #5a9518 100%)',
                    }}
                  >
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p
                      style={{
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 700,
                        fontSize: '15px',
                        color: '#140B42',
                        marginBottom: '4px',
                      }}
                    >
                      Sarah Mitchell
                    </p>
                    <p
                      style={{
                        fontFamily: 'Noto Sans, sans-serif',
                        fontSize: '13px',
                        color: '#6B7280',
                        marginBottom: '8px',
                      }}
                    >
                      Event Coordinator • IQVIA Medical Education
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-[#78BE20]" />
                        <a
                          href="mailto:s.mitchell@iqvia.com"
                          style={{
                            fontFamily: 'Noto Sans, sans-serif',
                            fontSize: '13px',
                            color: '#78BE20',
                            textDecoration: 'none',
                          }}
                        >
                          s.mitchell@iqvia.com
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[#78BE20]" />
                        <span
                          style={{
                            fontFamily: 'Noto Sans, sans-serif',
                            fontSize: '13px',
                            color: '#374151',
                          }}
                        >
                          +1 (555) 987-6543
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Deadline */}
          <div
            className="rounded-xl p-4"
            style={{
              background: 'linear-gradient(135deg, rgba(159, 31, 99, 0.08) 0%, rgba(159, 31, 99, 0.05) 100%)',
              border: '1px solid rgba(159, 31, 99, 0.2)',
            }}
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-[#9F1F63]" />
              <div>
                <p
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#140B42',
                  }}
                >
                  Registration Deadline
                </p>
                <p
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontSize: '13px',
                    color: '#6B7280',
                  }}
                >
                  {registrationDeadline.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric',
                    year: 'numeric'
                  })} at 11:59 PM {event.timezone}
                </p>
              </div>
            </div>
          </div>

          {/* Enrollment Consent */}
          <div
            className="rounded-xl p-5"
            style={{
              background: 'linear-gradient(135deg, rgba(12, 123, 192, 0.05) 0%, rgba(20, 11, 66, 0.05) 100%)',
              border: '2px solid rgba(12, 123, 192, 0.2)',
            }}
          >
            <h4
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
                color: '#140B42',
                marginBottom: '12px',
              }}
            >
              Enrollment Consent
            </h4>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreedToConsent}
                onChange={(e) => setAgreedToConsent(e.target.checked)}
                className="mt-1 w-5 h-5 rounded border-2 border-[#0C7BC0] text-[#0C7BC0] focus:ring-2 focus:ring-[#0C7BC0] focus:ring-offset-0 cursor-pointer"
                style={{ accentColor: '#0C7BC0' }}
              />
              <p
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontSize: '13px',
                  color: '#374151',
                  lineHeight: '1.6',
                }}
              >
                I confirm that I have read and understood the course requirements and agree to attend the full duration of the event. I understand that registration is subject to availability and that I will receive a confirmation email with further details including access instructions{event.isVirtual ? ' and virtual platform login credentials' : ', parking information, and venue details'}.
              </p>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center pt-4">
            <button
              disabled={!agreedToConsent}
              onClick={() => {
                alert('Registration submitted successfully!');
                onClose();
              }}
              className="px-12 py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
              style={{
                background: agreedToConsent 
                  ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)'
                  : 'rgba(12, 123, 192, 0.3)',
                color: agreedToConsent ? '#FFFFFF' : 'rgba(255, 255, 255, 0.7)',
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 700,
                fontSize: '15px',
                border: 'none',
                boxShadow: agreedToConsent ? '0 8px 24px rgba(12, 123, 192, 0.3)' : 'none',
                cursor: agreedToConsent ? 'pointer' : 'not-allowed',
                opacity: agreedToConsent ? 1 : 0.6,
              }}
            >
              <CheckCircle2 className="w-5 h-5" />
              Register Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EventDashboard({ onNavigateToProfile, onLogout, onNavigateToSurgeonConnect }: EventDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [showFilters, setShowFilters] = useState(false);

  const filteredEvents = mockEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const recommendedEvents = filteredEvents.filter(e => e.isRecommended);
  const trendingEvents = filteredEvents.filter(e => e.isTrending);
  const peerEvents = filteredEvents.filter(e => e.isPeerAttending);

  const stats = [
    { label: 'Upcoming Events', value: '24', icon: Calendar, gradient: 'from-[#0C7BC0] to-[#140B42]' },
    { label: 'New Invitations', value: '5', icon: Star, gradient: 'from-[#78BE20] to-[#5a9518]' },
    { label: 'Saved Events', value: '12', icon: Users, gradient: 'from-[#9F1F63] to-[#7a1850]' },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(to bottom right, #f8f9fb 0%, #ffffff 50%, #f0f4f8 100%)' }}>
      {/* Top Navigation */}
      <div 
        className="sticky top-0 z-50 w-full"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0, 85, 135, 0.1)',
          boxShadow: '0 4px 24px rgba(12, 123, 192, 0.08)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              {/* IQVIA Logo */}
              <img
                src={iqviaLogo}
                alt="IQVIA"
                className="h-[17px] w-auto object-contain"
              />
              
              {/* Vertical Separator */}
              <div className="h-[14px] w-[1.5px] bg-[#959CA0] mx-0.5" />
              
              {/* SurgeonConnect Logo */}
              <img
                src={surgeonConnectLogo}
                alt="SurgeonConnect"
                className="h-[20px] w-auto object-contain"
              />
            </div>

            {/* Profile */}
            <ProfileDropdown 
              onNavigateToProfile={onNavigateToProfile}
              onLogout={onLogout}
              userRole="requesting-surgeon"
              userName="Harrison Bosco"
              userEmail="harrison.bosco@hospital.com"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <div 
          className="rounded-3xl p-8 mb-8 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
            boxShadow: '0 20px 60px rgba(12, 123, 192, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 
                  className="text-2xl md:text-[32px]"
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    marginBottom: '12px',
                  }}
                >
                  Welcome Back, Harrison Bosco
                </h2>
                <p 
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 400,
                    fontSize: '16px',
                    color: 'rgba(255, 255, 255, 0.9)',
                  }}
                >
                  Discover educational events and connect with expert surgeons
                </p>
              </div>
              <button
                onClick={onNavigateToSurgeonConnect}
                className="group inline-flex items-center justify-center gap-4 px-8 py-5 rounded-2xl transition-all duration-300 hover:scale-105 self-center md:self-auto"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.95) 100%)',
                  boxShadow: '0 12px 40px rgba(12, 123, 192, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.5)',
                  border: '2px solid rgba(12, 123, 192, 0.2)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #FFFFFF 0%, rgba(255, 255, 255, 0.98) 100%)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(12, 123, 192, 0.35), 0 0 0 2px rgba(12, 123, 192, 0.3), 0 0 40px rgba(12, 123, 192, 0.2)';
                  e.currentTarget.style.borderColor = 'rgba(12, 123, 192, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.95) 100%)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(12, 123, 192, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.5)';
                  e.currentTarget.style.borderColor = 'rgba(12, 123, 192, 0.2)';
                }}
              >
                <span 
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 700,
                    fontSize: '18px',
                    color: '#140B42',
                    letterSpacing: '0.3px',
                  }}
                >
                  Surgeon Connect
                </span>
                <div 
                  className="flex items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110"
                  style={{
                    width: '32px',
                    height: '32px',
                    background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
                    boxShadow: '0 4px 12px rgba(12, 123, 192, 0.4)',
                  }}
                >
                  <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </div>
          </div>
          
          {/* Decorative Background */}
          <div 
            className="absolute top-0 right-0 w-64 h-64 opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)',
            }}
          />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="rounded-2xl p-6 transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.5)',
                boxShadow: '0 8px 32px rgba(12, 123, 192, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p 
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 400,
                      fontSize: '14px',
                      color: '#6B7280',
                      marginBottom: '8px',
                    }}
                  >
                    {stat.label}
                  </p>
                  <p 
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 700,
                      fontSize: '32px',
                      color: '#140B42',
                    }}
                  >
                    {stat.value}
                  </p>
                </div>
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: `linear-gradient(135deg, ${stat.gradient})`,
                    boxShadow: '0 4px 16px rgba(12, 123, 192, 0.3)',
                  }}
                >
                  <stat.icon className="w-7 h-7 text-[#0C7BC0]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div 
            className="rounded-2xl p-6"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              boxShadow: '0 8px 32px rgba(12, 123, 192, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
            }}
          >
            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
              <input
                type="text"
                placeholder="Search events by title or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#0C7BC0] focus:border-transparent transition-all"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontSize: '14px',
                  background: 'rgba(255, 255, 255, 0.9)',
                }}
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
              style={{
                background: showFilters ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)' : 'rgba(12, 123, 192, 0.1)',
                color: showFilters ? '#FFFFFF' : '#0C7BC0',
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
              }}
            >
              <Filter className="w-4 h-4" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>

            {/* Filter Chips */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p 
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#374151',
                    marginBottom: '12px',
                  }}
                >
                  Filter by Category
                </p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className="px-4 py-2 rounded-full transition-all duration-200"
                      style={{
                        background: selectedCategory === category 
                          ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)'
                          : 'rgba(255, 255, 255, 0.8)',
                        color: selectedCategory === category ? '#FFFFFF' : '#374151',
                        border: `1px solid ${selectedCategory === category ? 'transparent' : '#E5E7EB'}`,
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: selectedCategory === category ? 600 : 400,
                        fontSize: '13px',
                        boxShadow: selectedCategory === category ? '0 4px 12px rgba(12, 123, 192, 0.3)' : 'none',
                      }}
                    >
                      {category}
                      {selectedCategory === category && category !== 'All Categories' && (
                        <X className="inline-block ml-2 w-3 h-3" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recommended for You */}
        {recommendedEvents.length > 0 && (
          <EventSection 
            title="Recommended for You" 
            subtitle="Based on your specialty and interests"
            icon={Star}
            events={recommendedEvents}
            iconColor="#78BE20"
          />
        )}

        {/* Trending Now */}
        {trendingEvents.length > 0 && (
          <EventSection 
            title="Trending Now" 
            subtitle="Popular events in the network"
            icon={TrendingUp}
            events={trendingEvents}
            iconColor="#0C7BC0"
          />
        )}

        {/* Peer Network Events */}
        {peerEvents.length > 0 && (
          <EventSection 
            title="Your Peers are Attending" 
            subtitle="Events from your professional network"
            icon={Users}
            events={peerEvents}
            iconColor="#9F1F63"
          />
        )}
      </div>
    </div>
  );
}

interface EventSectionProps {
  title: string;
  subtitle: string;
  icon: any;
  events: DashboardEvent[];
  iconColor: string;
}

function EventSection({ title, subtitle, icon: Icon, events, iconColor }: EventSectionProps) {
  return (
    <div className="mb-10">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="flex items-center justify-center"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: `linear-gradient(135deg, ${iconColor}15 0%, ${iconColor}25 100%)`,
            border: `1px solid ${iconColor}30`,
          }}
        >
          <Icon className="w-6 h-6" style={{ color: iconColor }} />
        </div>
        <div>
          <h3 
            style={{
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 700,
              fontSize: '20px',
              color: '#140B42',
              marginBottom: '2px',
            }}
          >
            {title}
          </h3>
          <p 
            style={{
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 400,
              fontSize: '14px',
              color: '#6B7280',
            }}
          >
            {subtitle}
          </p>
        </div>
      </div>

      {/* Event Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}

function EventCard({ event }: { event: DashboardEvent }) {
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [agreedToConsent, setAgreedToConsent] = useState(false);

  // Calculate registration deadline (7 days before event)
  const registrationDeadline = new Date(event.date);
  registrationDeadline.setDate(registrationDeadline.getDate() - 7);

  // Get course description based on category
  const getCourseDescription = () => {
    switch (event.category) {
      case 'Hip Replacement':
        return 'This comprehensive ONE-DAY course is designed for orthopedic surgeons specializing in hip arthroplasty procedures. Attendees will gain hands-on experience with advanced revision techniques, focusing on optimal patient outcomes and minimizing complications. The course features live surgical demonstrations, interactive case discussions, and practical laboratory sessions with our latest hip replacement systems.';
      case 'Knee Replacement':
        return 'This advanced HALF-DAY course is tailored for orthopedic surgeons seeking mastery in knee replacement procedures, from partial to complete revision surgeries. Participants will explore cutting-edge techniques with the FlexMotion™ system, emphasizing precision, longevity, and patient mobility. The curriculum includes surgical simulations, biomechanical analysis, and expert-led workshops.';
      case 'Spine Solutions':
        return 'This VIRTUAL WORKSHOP is designed for spine surgeons and neurosurgeons interested in minimally invasive cervical disc procedures. Attendees will receive comprehensive training on the SpineTech™ system, featuring real-time surgical demonstrations, 3D anatomical visualization, and interactive Q&A sessions with leading spine specialists.';
      case 'Surgical Instruments':
        return 'This FULL-DAY intensive training is designed for surgeons adopting robotic-assisted surgical platforms. Participants will master the SurgiGuide™ robotic system through hands-on practice, simulation exercises, and expert mentorship. The course covers system setup, surgical planning, intraoperative navigation, and troubleshooting techniques.';
      case 'Trauma & Extremities':
        return 'This FULL-DAY symposium is designed for trauma surgeons and orthopedic specialists managing complex extremity injuries. Attendees will explore advanced fixation techniques using the OrthoLock™ system, with emphasis on polytrauma management, fracture stabilization, and optimal healing protocols. The program includes cadaveric workshops and case-based learning.';
      case 'Sports Medicine':
        return 'This HALF-DAY virtual summit is designed for sports medicine specialists and orthopedic surgeons treating athletic injuries. Participants will discover innovative approaches to ligament reconstruction, cartilage repair, and return-to-play protocols. The summit features expert panels, research presentations, and interactive breakout sessions.';
      default:
        return 'This professional development course is designed for clinicians whose scope of practice includes advanced surgical techniques. Attendees will be provided a superior learning experience with hands-on training, focusing on optimizing patient outcomes and surgical excellence.';
    }
  };

  return (
    <>
    <div
      className="rounded-2xl p-6 transition-all duration-300 cursor-pointer"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        boxShadow: isHovered 
          ? '0 20px 60px rgba(12, 123, 192, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.6)'
          : '0 8px 32px rgba(12, 123, 192, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Category Badge */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="px-3 py-1 rounded-full text-xs"
          style={{
            background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
            color: '#FFFFFF',
            fontFamily: 'Noto Sans, sans-serif',
            fontWeight: 600,
          }}
        >
          {event.category}
        </span>
        <span
          style={{
            fontFamily: 'Noto Sans, sans-serif',
            fontWeight: 600,
            fontSize: '12px',
            color: '#6B7280',
          }}
        >
          {event.eid}
        </span>
      </div>

      {/* Event Title */}
      <h4 
        style={{
          fontFamily: 'Noto Sans, sans-serif',
          fontWeight: 700,
          fontSize: '16px',
          color: '#140B42',
          marginBottom: '16px',
          lineHeight: '1.4',
          minHeight: '44px',
        }}
      >
        {event.title}
      </h4>

      {/* Event Details */}
      <div className="space-y-3 mb-4">
        {/* Date & Time */}
        <div className="flex items-start gap-2">
          <Calendar className="w-4 h-4 text-[#0C7BC0] mt-0.5 flex-shrink-0" />
          <div>
            <p 
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 600,
                fontSize: '13px',
                color: '#374151',
              }}
            >
              {new Date(event.date).toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
              })}
            </p>
            <p 
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 400,
                fontSize: '12px',
                color: '#6B7280',
              }}
            >
              {event.startTime} - {event.endTime} {event.timezone}
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-2">
          {event.isVirtual ? (
            <Monitor className="w-4 h-4 text-[#78BE20] mt-0.5 flex-shrink-0" />
          ) : (
            <MapPin className="w-4 h-4 text-[#9F1F63] mt-0.5 flex-shrink-0" />
          )}
          <div>
            <p 
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 600,
                fontSize: '13px',
                color: '#374151',
              }}
            >
              {event.isVirtual ? 'Virtual Event' : event.location}
            </p>
            {!event.isVirtual && event.city && event.country && (
              <p 
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 400,
                  fontSize: '12px',
                  color: '#6B7280',
                }}
              >
                {event.city}, {event.country}
              </p>
            )}
          </div>
        </div>

        {/* Attendee Count */}
        {event.attendeeCount && (
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#6B7280]" />
            <p 
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 400,
                fontSize: '12px',
                color: '#6B7280',
              }}
            >
              {event.attendeeCount} attending
            </p>
          </div>
        )}
      </div>

      {/* Action Button */}
      <button
        onClick={() => setShowModal(true)}
        className="w-full py-2.5 rounded-xl transition-all duration-200"
        style={{
          background: isHovered 
            ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)'
            : 'rgba(12, 123, 192, 0.1)',
          color: isHovered ? '#FFFFFF' : '#0C7BC0',
          fontFamily: 'Noto Sans, sans-serif',
          fontWeight: 600,
          fontSize: '14px',
          border: `1px solid ${isHovered ? 'transparent' : '#0C7BC020'}`,
        }}
      >
        Register
      </button>
    </div>

    {/* Registration Modal */}
    {showModal && (
      <EventRegistrationModal 
        event={event}
        onClose={() => setShowModal(false)}
        getCourseDescription={getCourseDescription}
        registrationDeadline={registrationDeadline}
        agreedToConsent={agreedToConsent}
        setAgreedToConsent={setAgreedToConsent}
      />
    )}
    </>
  );
}