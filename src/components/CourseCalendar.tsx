import { useState } from 'react';
import { ArrowLeft, Search, Calendar, MapPin, Monitor, Clock, X, Filter, ChevronDown, AlertCircle } from 'lucide-react';

interface CourseCalendarProps {
  onNavigateToHome: () => void;
}

interface CourseEvent {
  id: string;
  title: string;
  category: string;
  additionalTags: string[];
  date: string;
  startTime: string;
  endTime: string;
  timezone: string;
  location: string;
  isVirtual: boolean;
  eid: string;
  description: string;
  targetAudience: string[];
  instructor: string;
  capacity: string;
}

const mockEvents: CourseEvent[] = [
  {
    id: '1',
    title: 'Primary to Revision Hip Arthroplasty Advanced Lab',
    category: 'Hip Replacement',
    additionalTags: ['Resident and/or Fellows', 'Hands-On Training'],
    date: '2026-04-15',
    startTime: '10:00 AM',
    endTime: '4:00 PM',
    timezone: 'ET',
    location: 'Carolinas Surgical Skills Center Atrium Health Mercy',
    isVirtual: false,
    eid: 'EID76343',
    description: 'Comprehensive hands-on training covering primary and revision hip arthroplasty techniques. This advanced laboratory session provides participants with direct experience using the latest FlexMotion™ Hip System technology.',
    targetAudience: ['Orthopedic Surgeons', 'Residents', 'Fellows'],
    instructor: 'Dr. Sarah Mitchell, MD',
    capacity: '20 participants',
  },
  {
    id: '2',
    title: 'FlexMotion™ Knee Partial to Revision Advanced Course',
    category: 'Knee Replacement',
    additionalTags: ['Resident and/or Fellows', 'Certification Course'],
    date: '2026-04-15',
    startTime: '4:00 PM',
    endTime: '9:00 PM',
    timezone: 'ET',
    location: 'Castele Learning Center',
    isVirtual: false,
    eid: 'EID76346',
    description: 'Advanced certification course focusing on partial and total knee revision techniques using the FlexMotion™ system. Interactive sessions with case studies and surgical planning.',
    targetAudience: ['Orthopedic Surgeons', 'Residents', 'Fellows'],
    instructor: 'Dr. James Rodriguez, MD',
    capacity: '15 participants',
  },
  {
    id: '3',
    title: 'SpineTech™ Cervical Disc Virtual Workshop',
    category: 'Spine Solutions',
    additionalTags: ['Virtual Event', 'All Practitioners'],
    date: '2026-04-18',
    startTime: '2:00 PM',
    endTime: '5:00 PM',
    timezone: 'ET',
    location: 'Virtual Event',
    isVirtual: true,
    eid: 'EID76401',
    description: 'Virtual workshop covering cervical disc replacement procedures using SpineTech™ Cervical Disc system. Includes live demonstration, Q&A session, and interactive case reviews.',
    targetAudience: ['Spine Surgeons', 'Neurosurgeons', 'All Practitioners'],
    instructor: 'Dr. Emily Chen, MD, PhD',
    capacity: '100 participants',
  },
  {
    id: '4',
    title: 'SurgiGuide™ Robotic Platform Master Training',
    category: 'Surgical Instruments',
    additionalTags: ['Advanced Level', 'Certification Required'],
    date: '2026-04-22',
    startTime: '9:00 AM',
    endTime: '5:00 PM',
    timezone: 'CT',
    location: 'Advanced Surgical Institute - Chicago',
    isVirtual: false,
    eid: 'EID76455',
    description: 'Comprehensive master training on the SurgiGuide™ Robotic Platform. Full-day intensive session covering system setup, calibration, surgical planning, and intra-operative techniques.',
    targetAudience: ['Orthopedic Surgeons', 'Surgical Teams'],
    instructor: 'Dr. Michael Thompson, MD',
    capacity: '12 participants',
  },
  {
    id: '5',
    title: 'OrthoLock™ Trauma Management Symposium',
    category: 'Trauma & Extremities',
    additionalTags: ['Multi-Day Event', 'CME Credits'],
    date: '2026-04-25',
    startTime: '8:00 AM',
    endTime: '6:00 PM',
    timezone: 'PT',
    location: 'West Coast Trauma Center - San Francisco',
    isVirtual: false,
    eid: 'EID76502',
    description: 'Two-day symposium covering advanced trauma management techniques using the OrthoLock™ Plating System. Includes lectures, live surgery broadcasts, and hands-on workshops.',
    targetAudience: ['Trauma Surgeons', 'Orthopedic Surgeons', 'Emergency Medicine'],
    instructor: 'Dr. Lisa Anderson, MD, FACS',
    capacity: '50 participants',
  },
  {
    id: '6',
    title: 'FlexiAnchor™ Soft Tissue Repair Webinar Series',
    category: 'Sports Medicine',
    additionalTags: ['Virtual Event', 'Webinar Series', 'Free Registration'],
    date: '2026-04-28',
    startTime: '1:00 PM',
    endTime: '3:00 PM',
    timezone: 'ET',
    location: 'Virtual Event',
    isVirtual: true,
    eid: 'EID76578',
    description: 'Part of our continuing education webinar series. This session focuses on rotator cuff and soft tissue repair techniques using the FlexiAnchor™ system.',
    targetAudience: ['Sports Medicine Specialists', 'Orthopedic Surgeons'],
    instructor: 'Dr. Kevin Park, MD',
    capacity: 'Unlimited',
  },
];

const categories = [
  'All Categories',
  'Knee Replacement',
  'Hip Replacement',
  'Spine Solutions',
  'Surgical Instruments',
  'Trauma & Extremities',
  'Sports Medicine',
];

export function CourseCalendar({ onNavigateToHome }: CourseCalendarProps) {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState<'date' | 'category'>('date');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CourseEvent | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const filteredEvents = mockEvents
    .filter((event) => {
      const matchesKeyword =
        searchKeyword === '' ||
        event.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        event.category.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        event.location.toLowerCase().includes(searchKeyword.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All Categories' || event.category === selectedCategory;

      const eventDate = new Date(event.date);
      const matchesFromDate = fromDate === '' || eventDate >= new Date(fromDate);
      const matchesToDate = toDate === '' || eventDate <= new Date(toDate);

      return matchesKeyword && matchesCategory && matchesFromDate && matchesToDate;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      } else {
        return a.category.localeCompare(b.category);
      }
    });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div
      className="min-h-screen pb-8"
      style={{
        background: '#FFFFFF',
      }}
    >
      {/* Banner Section */}
      <div
        className="px-6 pt-12 pb-16 mb-8"
        style={{
          background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.2) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(120, 190, 32, 0.2) 0%, transparent 50%)',
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <h1
            className="mb-3"
            style={{
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(28px, 4vw, 36px)',
              color: '#FFFFFF',
              lineHeight: '1.2',
              letterSpacing: '-0.03em',
            }}
          >
            Medical Education Calendar
          </h1>
          <p
            style={{
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 400,
              fontSize: 'clamp(14px, 2vw, 16px)',
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: '1.6',
              maxWidth: '800px',
            }}
          >
            The following are the U.S. courses currently open for registration. International courses
            are not listed, please contact your local representative. If you have questions regarding
            a U.S. course not listed, please contact our Education Team.
          </p>
        </div>
      </div>

      {/* Header with Back Button */}
      <div className="px-6 pb-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col-reverse md:flex-row justify-between items-end md:items-center gap-4 mb-6">
            {/* Demo Disclaimer */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white/90 border border-gray-200 rounded-lg w-full md:w-auto shadow-sm">
                <AlertCircle className="w-4 h-4 text-[#0C7BC0] flex-shrink-0" />
                <p
                  className="text-[14px] text-gray-600 font-medium"
                  style={{ fontFamily: 'Noto Sans, sans-serif' }}
                >
                  For Demo Purpose Only
                </p>
              </div>
            </div>

            {/* Back Button */}
            <button
              onClick={onNavigateToHome}
              className="flex items-center gap-2 px-4 py-2 rounded-[12px] transition-all backdrop-blur-md"
              style={{
                background: 'rgba(12, 123, 192, 0.1)',
                border: '1px solid rgba(12, 123, 192, 0.3)',
                color: '#0C7BC0',
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                minWidth: '160px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(12, 123, 192, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(12, 123, 192, 0.1)';
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="px-6 pb-6">
        <div className="max-w-7xl mx-auto">
          <div
            className="p-8 backdrop-blur-xl"
            style={{
              background: 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(40px) saturate(180%)',
              WebkitBackdropFilter: 'blur(40px) saturate(180%)',
              borderRadius: '24px',
              border: '1px solid rgba(12, 123, 192, 0.2)',
              boxShadow:
                '0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
            }}
          >
            {/* Search and Date Range in One Row */}
            <div className="mb-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Search Bar - Takes 2 columns */}
                <div className="lg:col-span-2 relative">
                  <input
                    type="text"
                    placeholder="Search courses by keyword, category, or location..."
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    className="w-full bg-white border-2 border-[#dddddd] rounded-[16px] pl-14 pr-14 py-3 text-[16px] text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#0C7BC0] focus:border-[#0C7BC0] placeholder:text-[#c1c1c1]"
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                    }}
                  />
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[#0C7BC0]" />
                  {searchKeyword && (
                    <button
                      onClick={() => setSearchKeyword('')}
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-[#898989] hover:text-[#303030] transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  )}
                </div>

                {/* Date Range - Takes 1 column */}
                <div>
                  <div className="relative">
                  <input
                    type="text"
                    value={
                      fromDate && toDate
                        ? `${new Date(fromDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - ${new Date(toDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
                        : fromDate
                        ? `From ${new Date(fromDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
                        : toDate
                        ? `Until ${new Date(toDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
                        : ''
                    }
                    placeholder="Date range..."
                    readOnly
                    onClick={() => setShowDatePicker(!showDatePicker)}
                    className="w-full bg-white border-2 border-[#dddddd] rounded-[16px] pl-14 pr-14 py-3 text-[16px] text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#0C7BC0] focus:border-[#0C7BC0] placeholder:text-[#c1c1c1] cursor-pointer"
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                    }}
                  />
                  <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[#0C7BC0]" />
                  {(fromDate || toDate) && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setFromDate('');
                        setToDate('');
                      }}
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-[#898989] hover:text-[#303030] transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  )}

                  {/* Date Picker Dropdown */}
                  {showDatePicker && (
                    <div
                      className="absolute top-full mt-2 left-0 right-0 z-20 p-6 backdrop-blur-xl shadow-2xl"
                      style={{
                        background: 'rgba(255, 255, 255, 0.98)',
                        borderRadius: '16px',
                        border: '1px solid rgba(12, 123, 192, 0.2)',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                      }}
                    >
                      <div className="grid grid-cols-1 gap-4 mb-4">
                        <div>
                          <label
                            className="block mb-2"
                            style={{
                              fontFamily: 'Noto Sans, sans-serif',
                              fontWeight: 600,
                              fontSize: '13px',
                              color: '#140B42',
                            }}
                          >
                            From Date
                          </label>
                          <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="w-full bg-white border border-[#dddddd] rounded-[12px] px-4 py-3 text-[14px] text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#0C7BC0]"
                            style={{
                              fontFamily: 'Noto Sans, sans-serif',
                            }}
                          />
                        </div>
                        <div>
                          <label
                            className="block mb-2"
                            style={{
                              fontFamily: 'Noto Sans, sans-serif',
                              fontWeight: 600,
                              fontSize: '13px',
                              color: '#140B42',
                            }}
                          >
                            To Date
                          </label>
                          <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="w-full bg-white border border-[#dddddd] rounded-[12px] px-4 py-3 text-[14px] text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#0C7BC0]"
                            style={{
                              fontFamily: 'Noto Sans, sans-serif',
                            }}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => {
                            setFromDate('');
                            setToDate('');
                          }}
                          className="px-4 py-2 rounded-[10px] transition-all"
                          style={{
                            background: 'rgba(12, 123, 192, 0.1)',
                            color: '#0C7BC0',
                            fontFamily: 'Noto Sans, sans-serif',
                            fontWeight: 600,
                            fontSize: '13px',
                          }}
                        >
                          Clear
                        </button>
                        <button
                          onClick={() => setShowDatePicker(false)}
                          className="px-4 py-2 rounded-[10px] transition-all"
                          style={{
                            background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
                            color: '#FFFFFF',
                            fontFamily: 'Noto Sans, sans-serif',
                            fontWeight: 600,
                            fontSize: '13px',
                          }}
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  )}
                  </div>
                </div>
              </div>
            </div>

            {/* Filter Toggle */}
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-6 py-3 rounded-[12px] flex items-center justify-center gap-2 transition-all"
                style={{
                  background: showFilters
                    ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)'
                    : 'rgba(12, 123, 192, 0.1)',
                  border: '1px solid rgba(12, 123, 192, 0.3)',
                  color: showFilters ? '#FFFFFF' : '#0C7BC0',
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                <Filter className="w-5 h-5" />
                <span>Category Filters</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`}
                />
              </button>
            </div>

            {/* Category Filters - Collapsible on Mobile, Always Visible on Desktop */}
            <div className={`${showFilters ? 'block' : 'hidden'}`}>
              <h3
                className="mb-4"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 700,
                  fontSize: '16px',
                  color: '#140B42',
                }}
              >
                Filter by Category
              </h3>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className="px-5 py-3 rounded-[12px] transition-all"
                    style={{
                      background:
                        selectedCategory === category
                          ? 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)'
                          : '#FFFFFF',
                      border:
                        selectedCategory === category
                          ? '2px solid #0C7BC0'
                          : '2px solid #dddddd',
                      color: selectedCategory === category ? '#FFFFFF' : '#303030',
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: selectedCategory === category ? 700 : 500,
                      fontSize: '15px',
                      boxShadow: selectedCategory === category 
                        ? '0 4px 12px rgba(12, 123, 192, 0.3)' 
                        : '0 2px 4px rgba(0, 0, 0, 0.05)',
                    }}
                    onMouseEnter={(e) => {
                      if (selectedCategory !== category) {
                        e.currentTarget.style.borderColor = '#0C7BC0';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedCategory !== category) {
                        e.currentTarget.style.borderColor = '#dddddd';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }
                    }}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Events Section */}
      <div className="px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header with Sort */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <h2
              style={{
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 700,
                fontSize: '22px',
                color: '#140B42',
              }}
            >
              Recent Events
            </h2>
            <div className="flex items-center gap-3">
              <span
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#666666',
                }}
              >
                Sort By
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'category')}
                className="bg-white border border-[#dddddd] rounded-[12px] px-4 py-2 text-[14px] text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#0C7BC0]"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 500,
                }}
              >
                <option value="date">Date</option>
                <option value="category">Product Category</option>
              </select>
            </div>
          </div>

          {/* Events List */}
          {filteredEvents.length === 0 ? (
            <div
              className="p-12 text-center backdrop-blur-xl"
              style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(40px) saturate(180%)',
                WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                boxShadow:
                  '0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
              }}
            >
              <Calendar className="w-16 h-16 text-[#0C7BC0]/30 mx-auto mb-4" />
              <p
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 600,
                  fontSize: '18px',
                  color: '#140B42',
                }}
              >
                No events found
              </p>
              <p
                className="mt-2"
                style={{
                  fontFamily: 'Noto Sans, sans-serif',
                  fontWeight: 400,
                  fontSize: '14px',
                  color: '#666666',
                }}
              >
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEvents.map((event) => (
                <div
                  key={event.id}
                  className="backdrop-blur-xl transition-all duration-300 overflow-hidden group"
                  style={{
                    background: 'rgba(255, 255, 255, 0.98)',
                    backdropFilter: 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                    borderRadius: '24px',
                    border: '1px solid rgba(12, 123, 192, 0.12)',
                    boxShadow:
                      '0 4px 24px rgba(12, 123, 192, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      '0 8px 40px rgba(12, 123, 192, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow =
                      '0 4px 24px rgba(12, 123, 192, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.5)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Left: Image Banner with Date Badge */}
                    <div className="relative md:w-64 h-48 md:h-auto flex-shrink-0">
                      {/* Background Image */}
                      <div className="absolute inset-0">
                        <img
                          src={
                            event.category === 'Hip Replacement'
                              ? 'https://images.unsplash.com/photo-1763198302745-57cb94135f11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBib25lJTIwYW5hdG9teSUyMG1lZGljYWx8ZW58MXx8fHwxNzczODM0NTgyfDA&ixlib=rb-4.1.0&q=80&w=1080'
                              : event.category === 'Knee Replacement'
                              ? 'https://images.unsplash.com/photo-1768644675720-2f274f84c87a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrbmVlJTIwam9pbnQlMjBhbmF0b215JTIwbWVkaWNhbHxlbnwxfHx8fDE3NzM4MzQ1ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
                              : event.category === 'Spine Solutions'
                              ? 'https://images.unsplash.com/photo-1539814858141-928517f6afd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGluZSUyMGFuYXRvbXklMjBtZWRpY2FsJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc3MzgzNDU4M3ww&ixlib=rb-4.1.0&q=80&w=1080'
                              : event.category === 'Surgical Instruments'
                              ? 'https://images.unsplash.com/photo-1758204054779-72eb0cdfd732?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJnaWNhbCUyMGluc3RydW1lbnRzJTIwbWVkaWNhbCUyMHRvb2xzfGVufDF8fHx8MTc3MzgzNDU4M3ww&ixlib=rb-4.1.0&q=80&w=1080'
                              : event.category === 'Trauma & Extremities'
                              ? 'https://images.unsplash.com/photo-1582380375444-275b280990a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib25lJTIwZnJhY3R1cmUlMjB4cmF5JTIwdHJhdW1hfGVufDF8fHx8MTc3MzgzNDU4NHww&ixlib=rb-4.1.0&q=80&w=1080'
                              : 'https://images.unsplash.com/photo-1715531786031-7c4e30a45c62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBtZWRpY2luZSUyMHBoeXNpb3RoZXJhcHklMjBrbmVlfGVufDF8fHx8MTc3MzgzNDU4NHww&ixlib=rb-4.1.0&q=80&w=1080'
                          }
                          alt={event.category}
                          className="w-full h-full object-cover"
                        />
                        {/* Gradient Overlay */}
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(135deg, rgba(12, 123, 192, 0.4) 0%, rgba(20, 11, 66, 0.3) 100%)',
                          }}
                        />
                      </div>

                      {/* Date Badge - Top Left */}
                      <div className="absolute top-4 left-4 z-10">
                        <div
                          className="backdrop-blur-xl px-4 py-3 rounded-[16px]"
                          style={{
                            background: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid rgba(255, 255, 255, 0.5)',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                          }}
                        >
                          <div
                            className="text-center leading-none"
                            style={{
                              fontFamily: 'Noto Sans, sans-serif',
                            }}
                          >
                            <div
                              style={{
                                fontSize: '11px',
                                fontWeight: 600,
                                color: '#0C7BC0',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px',
                              }}
                            >
                              {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                            </div>
                            <div
                              className="mt-1"
                              style={{
                                fontSize: '24px',
                                fontWeight: 700,
                                color: '#140B42',
                                lineHeight: '1',
                              }}
                            >
                              {new Date(event.date).getDate()}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Virtual/Physical Badge - Top Right */}
                      <div className="absolute top-4 right-4 z-10">
                        <div
                          className="backdrop-blur-xl px-3 py-2 rounded-full flex items-center gap-2"
                          style={{
                            background: event.isVirtual
                              ? 'rgba(12, 123, 192, 0.95)'
                              : 'rgba(120, 190, 32, 0.95)',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                          }}
                        >
                          {event.isVirtual ? (
                            <Monitor className="w-4 h-4 text-white" />
                          ) : (
                            <MapPin className="w-4 h-4 text-white" />
                          )}
                          <span
                            style={{
                              fontFamily: 'Noto Sans, sans-serif',
                              fontSize: '12px',
                              fontWeight: 600,
                              color: '#FFFFFF',
                            }}
                          >
                            {event.isVirtual ? 'Virtual' : 'In-Person'}
                          </span>
                        </div>
                      </div>

                      {/* Category Tag - Bottom */}
                      <div className="absolute bottom-4 left-4 right-4 z-10">
                        <div
                          className="backdrop-blur-xl px-4 py-2 rounded-[12px] text-center"
                          style={{
                            background: 'rgba(255, 255, 255, 0.25)',
                            border: '1px solid rgba(255, 255, 255, 0.4)',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: 'Noto Sans, sans-serif',
                              fontSize: '13px',
                              fontWeight: 700,
                              color: '#FFFFFF',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                            }}
                          >
                            {event.category}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Content Section */}
                    <div className="flex-1 p-6 flex flex-col">
                      {/* Title */}
                      <h3
                        className="mb-4"
                        style={{
                          fontFamily: 'Noto Sans, sans-serif',
                          fontWeight: 700,
                          fontSize: '20px',
                          color: '#140B42',
                          lineHeight: '1.3',
                        }}
                      >
                        {event.title}
                      </h3>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {event.additionalTags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 rounded-[8px]"
                            style={{
                              background: 'rgba(12, 123, 192, 0.08)',
                              color: '#0C7BC0',
                              fontFamily: 'Noto Sans, sans-serif',
                              fontWeight: 600,
                              fontSize: '12px',
                              border: '1px solid rgba(12, 123, 192, 0.2)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Event Info Grid */}
                      <div className="grid grid-cols-1 gap-3 mb-5 flex-grow">
                        {/* Time */}
                        <div className="flex items-start gap-3">
                          <div
                            className="p-2 rounded-[10px] flex-shrink-0"
                            style={{
                              background: 'rgba(12, 123, 192, 0.1)',
                            }}
                          >
                            <Clock className="w-5 h-5 text-[#0C7BC0]" />
                          </div>
                          <div>
                            <p
                              style={{
                                fontFamily: 'Noto Sans, sans-serif',
                                fontSize: '12px',
                                fontWeight: 600,
                                color: '#666666',
                                marginBottom: '2px',
                              }}
                            >
                              Time
                            </p>
                            <p
                              style={{
                                fontFamily: 'Noto Sans, sans-serif',
                                fontSize: '14px',
                                fontWeight: 500,
                                color: '#140B42',
                              }}
                            >
                              {event.startTime} - {event.endTime} {event.timezone}
                            </p>
                          </div>
                        </div>

                        {/* Location */}
                        {!event.isVirtual && (
                          <div className="flex items-start gap-3">
                            <div
                              className="p-2 rounded-[10px] flex-shrink-0"
                              style={{
                                background: 'rgba(120, 190, 32, 0.1)',
                              }}
                            >
                              <MapPin className="w-5 h-5 text-[#78BE20]" />
                            </div>
                            <div>
                              <p
                                style={{
                                  fontFamily: 'Noto Sans, sans-serif',
                                  fontSize: '12px',
                                  fontWeight: 600,
                                  color: '#666666',
                                  marginBottom: '2px',
                                }}
                              >
                                Location
                              </p>
                              <p
                                style={{
                                  fontFamily: 'Noto Sans, sans-serif',
                                  fontSize: '14px',
                                  fontWeight: 500,
                                  color: '#140B42',
                                }}
                              >
                                {event.location}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Bottom Section: EID and Button */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-[#eeeeee]">
                        <div className="flex items-center gap-2">
                          <span
                            className="px-3 py-1.5 rounded-[8px]"
                            style={{
                              background: 'rgba(140, 11, 66, 0.08)',
                              fontFamily: 'Noto Sans, sans-serif',
                              fontSize: '13px',
                              fontWeight: 700,
                              color: '#140B42',
                            }}
                          >
                            EID: {event.eid}
                          </span>
                        </div>

                        <button
                          onClick={() => setSelectedEvent(event)}
                          className="px-6 py-3 rounded-[12px] transition-all whitespace-nowrap w-full sm:w-auto"
                          style={{
                            background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
                            border: 'none',
                            color: '#FFFFFF',
                            fontFamily: 'Noto Sans, sans-serif',
                            fontWeight: 600,
                            fontSize: '14px',
                            boxShadow: '0 4px 12px rgba(12, 123, 192, 0.3)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(12, 123, 192, 0.4)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(12, 123, 192, 0.3)';
                            e.currentTarget.style.transform = 'translateY(0)';
                          }}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            background: 'rgba(20, 11, 66, 0.7)',
            backdropFilter: 'blur(8px)',
          }}
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto backdrop-blur-xl"
            style={{
              background: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(40px) saturate(180%)',
              WebkitBackdropFilter: 'blur(40px) saturate(180%)',
              borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              className="p-6 border-b"
              style={{
                background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
                borderTopLeftRadius: '24px',
                borderTopRightRadius: '24px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h2
                    className="mb-2"
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 700,
                      fontSize: '22px',
                      color: '#FFFFFF',
                      lineHeight: '1.3',
                    }}
                  >
                    {selectedEvent.title}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className="px-3 py-1 rounded-full"
                      style={{
                        background: 'rgba(255, 255, 255, 0.25)',
                        color: '#FFFFFF',
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 600,
                        fontSize: '12px',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                      }}
                    >
                      {selectedEvent.category}
                    </span>
                    <span
                      className="px-3 py-1 rounded-full"
                      style={{
                        background: 'rgba(120, 190, 32, 0.3)',
                        color: '#FFFFFF',
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 600,
                        fontSize: '12px',
                        border: '1px solid rgba(120, 190, 32, 0.5)',
                      }}
                    >
                      {selectedEvent.eid}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="p-2 rounded-full transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Description */}
              <div>
                <h3
                  className="mb-2"
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    color: '#140B42',
                  }}
                >
                  Description
                </h3>
                <p
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 400,
                    fontSize: '14px',
                    color: '#666666',
                    lineHeight: '1.6',
                  }}
                >
                  {selectedEvent.description}
                </p>
              </div>

              {/* Event Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Date & Time */}
                <div
                  className="p-4 rounded-[12px]"
                  style={{
                    background: 'rgba(12, 123, 192, 0.05)',
                    border: '1px solid rgba(12, 123, 192, 0.15)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-[#0C7BC0]" />
                    <span
                      style={{
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 600,
                        fontSize: '13px',
                        color: '#0C7BC0',
                      }}
                    >
                      Date & Time
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 400,
                      fontSize: '13px',
                      color: '#666666',
                      lineHeight: '1.5',
                    }}
                  >
                    {formatDate(selectedEvent.date)}
                    <br />
                    {selectedEvent.startTime} - {selectedEvent.endTime} {selectedEvent.timezone}
                  </p>
                </div>

                {/* Location */}
                <div
                  className="p-4 rounded-[12px]"
                  style={{
                    background: 'rgba(12, 123, 192, 0.05)',
                    border: '1px solid rgba(12, 123, 192, 0.15)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {selectedEvent.isVirtual ? (
                      <Monitor className="w-4 h-4 text-[#0C7BC0]" />
                    ) : (
                      <MapPin className="w-4 h-4 text-[#0C7BC0]" />
                    )}
                    <span
                      style={{
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 600,
                        fontSize: '13px',
                        color: '#0C7BC0',
                      }}
                    >
                      Location
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 400,
                      fontSize: '13px',
                      color: '#666666',
                      lineHeight: '1.5',
                    }}
                  >
                    {selectedEvent.location}
                  </p>
                </div>
              </div>

              {/* Target Audience */}
              <div>
                <h3
                  className="mb-2"
                  style={{
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    color: '#140B42',
                  }}
                >
                  Target Audience
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedEvent.targetAudience.map((audience, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-[8px]"
                      style={{
                        background: 'rgba(120, 190, 32, 0.1)',
                        color: '#78BE20',
                        fontFamily: 'Noto Sans, sans-serif',
                        fontWeight: 600,
                        fontSize: '13px',
                        border: '1px solid rgba(120, 190, 32, 0.3)',
                      }}
                    >
                      {audience}
                    </span>
                  ))}
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4
                    className="mb-1"
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 700,
                      fontSize: '14px',
                      color: '#140B42',
                    }}
                  >
                    Instructor
                  </h4>
                  <p
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 400,
                      fontSize: '13px',
                      color: '#666666',
                    }}
                  >
                    {selectedEvent.instructor}
                  </p>
                </div>
                <div>
                  <h4
                    className="mb-1"
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 700,
                      fontSize: '14px',
                      color: '#140B42',
                    }}
                  >
                    Capacity
                  </h4>
                  <p
                    style={{
                      fontFamily: 'Noto Sans, sans-serif',
                      fontWeight: 400,
                      fontSize: '13px',
                      color: '#666666',
                    }}
                  >
                    {selectedEvent.capacity}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#eeeeee]">
                <button
                  className="flex-1 py-3 rounded-[12px] transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #0C7BC0 0%, #140B42 100%)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 4px 12px rgba(12, 123, 192, 0.3)',
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#FFFFFF',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(12, 123, 192, 0.4)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(12, 123, 192, 0.3)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                  onClick={() => alert('Registration functionality would be implemented here')}
                >
                  Register for Event
                </button>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="flex-1 py-3 rounded-[12px] transition-all"
                  style={{
                    background: 'rgba(12, 123, 192, 0.1)',
                    border: '1px solid rgba(12, 123, 192, 0.3)',
                    color: '#0C7BC0',
                    fontFamily: 'Noto Sans, sans-serif',
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(12, 123, 192, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(12, 123, 192, 0.1)';
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}