import { useState, useCallback } from "react";
import svgPathsCard from "../imports/svg-ry1nunmcfb";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ProfileDropdown } from "./ProfileDropdown";
import { ProfileModal } from "./ProfileModal";
import { Logo } from "./Logo";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar, Search, ChevronDown, ChevronUp, Package, Tag, Route, Building2, Users, CheckCircle, XCircle, X, FileText, Link2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { format } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface AdminVisitationsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToProfileManagement?: () => void;
  onNavigateToHsAvailability?: () => void;
  onNavigateToEventReports?: () => void;
  onNavigateToVisitationStatus?: () => void;
  onNavigateToSiteDetails?: () => void;
}

// Sample appointments data - visitation requests for admin approval
const appointmentsData = [
  {
    id: 1,
    requestorName: "Courtney Henry",
    requestorImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfHx8fDE3NTkxNzU0MzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    hostName: "Devon Lane",
    hostImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwb3J0cmFpdCUyMHdvbWFufGVufDF8fHx8MTc1OTE3NTQzNXww&ixlib=rb-4.1.0&q=80&w=1080",
    eventDate: "06/15/2026",
    productSegment: "Hip Systems",
    product: "KR - Heritage Hip Solutions",
    approach: "Anterior Direct – Table-Mounted",
    instituteDetails: "IQVIA UNITYPOINT HEALTH - MERITER, MADISON",
    hasAdditionalAttendees: true,
    additionalAttendeeName: "Sarah Mitchell",
    additionalAttendeeEmail: "sarah.mitchell@iqvia.com",
  },
  {
    id: 2,
    requestorName: "Guy Hawkins",
    requestorImage: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBtYW58ZW58MXx8fHwxNzU5MTc1NDM1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    hostName: "Eleanor Pena",
    hostImage: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTE3NTQzNXww&ixlib=rb-4.1.0&q=80&w=1080",
    eventDate: "06/22/2026",
    productSegment: "Hip Systems",
    product: "KR - Heritage Hip Solutions",
    approach: "Anterior Direct – Table-Mounted",
    instituteDetails: "IQVIA UNITYPOINT HEALTH - MERITER, MADISON",
    hasAdditionalAttendees: true,
    additionalAttendeeName: "James Rodriguez",
    additionalAttendeeEmail: "james.rodriguez@iqvia.com",
  },
];

export default function AdminVisitations({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
  onNavigateToProfileManagement,
  onNavigateToHsAvailability,
  onNavigateToEventReports,
  onNavigateToVisitationStatus,
  onNavigateToSiteDetails,
}: AdminVisitationsProps) {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProductSegment, setSelectedProductSegment] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [selectedApproach, setSelectedApproach] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDropdown, setSelectedDropdown] = useState("Event Manager");
  const [dismissedCards, setDismissedCards] = useState<Set<number>>(new Set());
  const [approvingCardId, setApprovingCardId] = useState<number | null>(null);
  const [fadingOutCardId, setFadingOutCardId] = useState<number | null>(null);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [rejectionCardId, setRejectionCardId] = useState<number | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [rejectionSelectedReason, setRejectionSelectedReason] = useState("");
  const [rejectionDropdownOpen, setRejectionDropdownOpen] = useState(false);
  const [attendeeModalData, setAttendeeModalData] = useState<{ name: string; email: string } | null>(null);
  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [approveModalCardId, setApproveModalCardId] = useState<number | null>(null);
  const [approveEid, setApproveEid] = useState("");
  const [approveCventUrl, setApproveCventUrl] = useState("");
  const [approveSalesRep, setApproveSalesRep] = useState("");
  const [approveSalesRepSearch, setApproveSalesRepSearch] = useState("");
  const [approveSalesRepDropdownOpen, setApproveSalesRepDropdownOpen] = useState(false);
  const [profileModalData, setProfileModalData] = useState<{
    name: string;
    title: string;
    image: string;
    productCategory?: string;
    siteDetails?: string;
  } | null>(null);

  const salesRepresentatives = [
    "Michael Thompson",
    "Sarah Johnson",
    "David Martinez",
    "Jennifer Williams",
    "Robert Anderson",
    "Emily Davis",
    "Christopher Brown",
    "Amanda Wilson",
    "Daniel Taylor",
    "Jessica Moore",
    "Matthew Garcia",
    "Lauren Jackson",
  ];

  const filteredSalesReps = salesRepresentatives.filter((rep) =>
    rep.toLowerCase().includes(approveSalesRepSearch.toLowerCase())
  );

  const handleApproveClick = useCallback((id: number) => {
    setApproveModalCardId(id);
    setApproveEid("");
    setApproveCventUrl("");
    setApproveSalesRep("");
    setApproveSalesRepSearch("");
    setApproveSalesRepDropdownOpen(false);
    setApproveModalOpen(true);
  }, []);

  const handleApproveConfirm = useCallback(() => {
    if (approveModalCardId !== null) {
      setApproveModalOpen(false);
      setApprovingCardId(approveModalCardId);
      // After animation plays, fade out and remove
      setTimeout(() => {
        setFadingOutCardId(approveModalCardId);
        setTimeout(() => {
          setDismissedCards((prev) => new Set(prev).add(approveModalCardId));
          setApprovingCardId(null);
          setFadingOutCardId(null);
          setApproveModalCardId(null);
        }, 400);
      }, 1600);
    }
  }, [approveModalCardId]);

  const handleRejectClick = useCallback((id: number) => {
    setRejectionCardId(id);
    setRejectionReason("");
    setRejectionSelectedReason("");
    setRejectionDropdownOpen(false);
    setRejectionModalOpen(true);
  }, []);

  const handleRejectConfirm = useCallback(() => {
    if (rejectionCardId !== null) {
      setRejectionModalOpen(false);
      setFadingOutCardId(rejectionCardId);
      setTimeout(() => {
        setDismissedCards((prev) => new Set(prev).add(rejectionCardId));
        setFadingOutCardId(null);
        setRejectionCardId(null);
        setRejectionReason("");
        setRejectionSelectedReason("");
        setRejectionDropdownOpen(false);
      }, 400);
    }
  }, [rejectionCardId]);

  const visibleAppointments = appointmentsData.filter(
    (a) => !dismissedCards.has(a.id)
  );

  return (
    <div className="bg-[#E8EEF3] h-screen flex flex-col overflow-hidden">
      {/* Header/Navbar */}
      <div className="bg-white relative shrink-0 w-full border-b border-[gainsboro] h-14 min-h-14 flex items-center">
        <div className="navbar-wrap w-full">
          {/* Logo Section */}
          <div className="mt-[6px]"><Logo /></div>

          {/* Event Manager Dropdown */}
          <div className="navbar-dropdown">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="h-[33px] flex items-center justify-between px-3 py-2 bg-white/80 backdrop-blur-sm border border-[#4080A5]/30 rounded-lg min-w-0 sm:min-w-[170px] max-w-[170px] hover:bg-white transition-all shadow-sm">
                  <span className="font-['Noto_Sans:Bold',_sans-serif] font-bold text-[#140B42] text-[12px] truncate">
                    {selectedDropdown}
                  </span>
                  <ChevronDown className="size-3 text-[#005587]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-[170px]">
                <DropdownMenuItem onClick={() => setSelectedDropdown("Event Management")}>
                  Event Management
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => {
                  setSelectedDropdown("Profile Management");
                  onNavigateToProfileManagement?.();
                }}>
                  Profile Management
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => {
                  setSelectedDropdown("Event Report");
                  onNavigateToEventReports?.();
                }}>
                  Event Report
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => {
                  setSelectedDropdown("HS-Availability");
                  onNavigateToHsAvailability?.();
                }}>
                  HS-Availability
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => {
                  setSelectedDropdown("Site Details");
                  onNavigateToSiteDetails?.();
                }}>
                  Site Details
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Profile Dropdown */}
          <div className="navbar-profile">
            <ProfileDropdown
              onViewProfile={() => setIsProfileModalOpen(true)}
              onLogout={onLogout}
              userRole="admin"
              userName="Sarah Johnson"
              userEmail="sarah.johnson@iqvia.com"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-gradient-to-br from-[#f8f9fb] via-white to-[#f0f4f8] overflow-hidden max-w-5xl mx-auto w-full">
        {/* Combined Header with Filter */}
        <div className="bg-white/80 backdrop-blur-sm rounded-none p-4 mb-2 shadow-sm sticky top-0 z-10">
          <div className="flex flex-col gap-2.5">
            {/* Surgeon Connect Visitations Header */}
            <div className="glass-card rounded-2xl py-2 px-4 border-b-2 border-[#005587]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
                  <h2 className="text-[#140B42] text-base font-bold">
                    Surgeon Connect Visitations
                  </h2>
                </div>
                <button 
                  onClick={onNavigateToVisitationStatus}
                  className="glossy-button text-white px-4 py-2.5 rounded-xl text-sm font-bold"
                >
                  Visitation Status
                </button>
              </div>
            </div>

            {/* Filter Appointments Collapsible */}
            <Collapsible open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <CollapsibleTrigger className="glass-card relative rounded-2xl shrink-0 w-full hover:opacity-90 transition-all cursor-pointer">
                <div className="flex flex-row items-center relative size-full">
                  <div className="box-border content-stretch flex flex-row items-center justify-between px-4 py-2.5 relative w-full">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-4 bg-[#005587] rounded-full" />
                      <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[14px] text-left text-nowrap">
                        <p className="block leading-[normal] whitespace-pre">
                          Filter Appointments
                        </p>
                      </div>
                    </div>
                    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end p-0 relative shrink-0">
                      <ChevronDown 
                        className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
                          isFilterOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="glass-card relative rounded-2xl shrink-0 w-full animate-in slide-in-from-top-2 duration-200 mt-2.5">
                  <div className="flex flex-row items-center relative size-full">
                    <div className="relative w-full rounded-lg shadow-lg bg-white/50 backdrop-blur-sm">
                      <div className="w-full p-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                  {/* Product Segment */}
                  <div className="flex flex-col gap-2">
                    <label className="font-['Noto_Sans',_sans-serif] font-semibold text-[#303030] text-[13px] px-1">
                      Product Segment
                    </label>
                    <Select
                      value={selectedProductSegment}
                      onValueChange={setSelectedProductSegment}
                    >
                      <SelectTrigger className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] transition-all">
                        <SelectValue placeholder="Knee" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="knee">Knee</SelectItem>
                        <SelectItem value="hip">Hip</SelectItem>
                        <SelectItem value="shoulder">Shoulder</SelectItem>
                        <SelectItem value="extremities">Extremities</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Product */}
                  <div className="flex flex-col gap-2">
                    <label className="font-['Noto_Sans',_sans-serif] font-semibold text-[#303030] text-[13px] px-1">
                      Product
                    </label>
                    <Select
                      value={selectedProduct}
                      onValueChange={setSelectedProduct}
                    >
                      <SelectTrigger className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] transition-all">
                        <SelectValue placeholder="Signature" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="signature">Signature</SelectItem>
                        <SelectItem value="guardian">Guardian</SelectItem>
                        <SelectItem value="evolution">Evolution</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Approach */}
                  <div className="flex flex-col gap-2">
                    <label className="font-['Noto_Sans',_sans-serif] font-semibold text-[#303030] text-[13px] px-1">
                      Approach
                    </label>
                    <Select
                      value={selectedApproach}
                      onValueChange={setSelectedApproach}
                    >
                      <SelectTrigger className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] transition-all">
                        <SelectValue placeholder="Anterior" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="anterior">Anterior</SelectItem>
                        <SelectItem value="posterior">Posterior</SelectItem>
                        <SelectItem value="lateral">Lateral</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Event Date */}
                  <div className="flex flex-col gap-2">
                    <label className="font-['Noto_Sans',_sans-serif] font-semibold text-[#303030] text-[13px] px-1">
                      Event Date
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <div className="w-full justify-start text-left bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] cursor-pointer flex items-center justify-between transition-all">
                          {selectedDate ? (
                            <span className="text-[#140B42] font-['Noto_Sans',_sans-serif] font-medium">
                              {format(selectedDate, "MM/dd/yyyy")}
                            </span>
                          ) : (
                            <span className="text-[#303030] font-['Noto_Sans',_sans-serif]">06/15/2026</span>
                          )}
                          <Calendar className="size-4 text-[#005587]" />
                        </div>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          initialFocus
                          disabled={(date) => {
                            const day = date.getDay();
                            return day === 0 || day === 6;
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Search Button - Full Width on Mobile, Auto Width on Desktop */}
                  <div className="flex items-end lg:col-span-2 justify-end pt-2">
                    <Button className="bg-[#140B42] hover:bg-[#140B42]/90 text-white rounded-[4px] w-full lg:w-auto lg:px-8 h-10 flex items-center justify-center gap-2">
                      <Search className="size-3.5" />
                      Search
                    </Button>
                  </div>
                </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>

        {/* Appointment Details Section */}
        <div className="flex-1 flex flex-col bg-[#f6f6f6] px-4 overflow-hidden">
          {/* Section Header */}
          <div className="py-1 my-2 flex items-center justify-start shrink-0">
            <h3 className="text-[#140B42] text-[14px] text-left py-1">
              Pending Approval
            </h3>
          </div>

          {/* Search Box */}
          <div className="mb-3 shrink-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#dddddd] rounded-[8px] pl-3 pr-10 py-2.5 text-[12px] text-[#303030] focus:outline-none focus:ring-1 focus:ring-[#140B42] placeholder:text-[#c1c1c1]"
              />
              <Search className="absolute right-[14px] top-1/2 -translate-y-1/2 size-3 text-[#898989]" />
            </div>
          </div>

          {/* Appointments Cards - Scrollable Container */}
          <div className="flex-1 overflow-y-auto pb-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {visibleAppointments.map((appointment) => (
                <Card
                  key={appointment.id}
                  className={`bg-white relative rounded-[4px] border border-[#ededed] transition-all duration-400 ${
                    fadingOutCardId === appointment.id
                      ? "opacity-0 scale-95"
                      : "opacity-100 scale-100"
                  }`}
                >
                  {/* Success Animation Overlay */}
                  {approvingCardId === appointment.id && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/90 rounded-[4px]">
                      <div className="flex flex-col items-center gap-3">
                        <div className="relative" style={{ width: 120, height: 120 }}>
                          {/* Confetti particles */}
                          {/* Pink crescent - top left */}
                          <svg className="absolute" style={{ top: 4, left: 20, animation: 'confettiPop 0.4s ease-out 0.6s forwards', opacity: 0, transform: 'scale(0)' }} width="14" height="20" viewBox="0 0 14 20">
                            <path d="M12 2C8 0 4 4 2 8C0 12 2 16 6 18" stroke="#FF6B9D" strokeWidth="3" strokeLinecap="round" fill="none" />
                          </svg>
                          {/* Orange dot - top center */}
                          <svg className="absolute" style={{ top: -2, left: 52, animation: 'confettiPop 0.4s ease-out 0.5s forwards', opacity: 0, transform: 'scale(0)' }} width="14" height="14" viewBox="0 0 14 14">
                            <circle cx="7" cy="7" r="6" fill="#FFA940" />
                          </svg>
                          {/* Orange teardrop - top right */}
                          <svg className="absolute" style={{ top: 10, right: 2, animation: 'confettiPop 0.4s ease-out 0.8s forwards', opacity: 0, transform: 'scale(0)' }} width="18" height="22" viewBox="0 0 18 22">
                            <path d="M9 2C12 6 16 10 14 15C12 20 6 20 4 15C2 10 6 6 9 2Z" fill="none" stroke="#FFA940" strokeWidth="2.5" strokeLinecap="round" />
                          </svg>
                          {/* Blue dot - right of teardrop */}
                          <svg className="absolute" style={{ top: 18, right: -4, animation: 'confettiPop 0.4s ease-out 0.65s forwards', opacity: 0, transform: 'scale(0)' }} width="12" height="12" viewBox="0 0 12 12">
                            <circle cx="6" cy="6" r="5.5" fill="#2F6DE2" />
                          </svg>
                          {/* Pink dot - left */}
                          <svg className="absolute" style={{ top: 42, left: -6, animation: 'confettiPop 0.4s ease-out 0.55s forwards', opacity: 0, transform: 'scale(0)' }} width="16" height="16" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" r="7" fill="#FF7EB3" />
                          </svg>
                          {/* Purple dot - right */}
                          <svg className="absolute" style={{ top: 78, right: -2, animation: 'confettiPop 0.4s ease-out 0.75s forwards', opacity: 0, transform: 'scale(0)' }} width="12" height="12" viewBox="0 0 12 12">
                            <circle cx="6" cy="6" r="5" fill="#B07CD8" />
                          </svg>
                          {/* Purple S squiggle - bottom left */}
                          <svg className="absolute" style={{ bottom: 2, left: 8, animation: 'confettiPop 0.4s ease-out 0.7s forwards', opacity: 0, transform: 'scale(0)' }} width="14" height="18" viewBox="0 0 14 18">
                            <path d="M4 2C8 2 10 5 8 8C6 11 2 11 4 15" stroke="#9B8EC4" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                          </svg>
                          {/* Blue dot - bottom center */}
                          <svg className="absolute" style={{ bottom: -4, left: 44, animation: 'confettiPop 0.4s ease-out 0.6s forwards', opacity: 0, transform: 'scale(0)' }} width="14" height="14" viewBox="0 0 14 14">
                            <circle cx="7" cy="7" r="6" fill="#2F6DE2" />
                          </svg>
                          {/* Dark navy squiggle - bottom right */}
                          <svg className="absolute" style={{ bottom: 6, right: 6, animation: 'confettiPop 0.4s ease-out 0.85s forwards', opacity: 0, transform: 'scale(0)' }} width="20" height="10" viewBox="0 0 20 10">
                            <path d="M2 8C6 2 10 8 18 4" stroke="#1B2A4A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                          </svg>
                          {/* Main green circle with checkmark */}
                          <svg
                            className="absolute top-1/2 left-1/2"
                            style={{ transform: 'translate(-50%, -50%)', animation: 'circleScaleIn 0.5s ease-out 0.1s forwards', opacity: 0 }}
                            width="80"
                            height="80"
                            viewBox="0 0 80 80"
                          >
                            <circle cx="40" cy="40" r="40" fill="#4ECB71" />
                            <path
                              d="M24 40 L35 52 L56 30"
                              fill="none"
                              stroke="white"
                              strokeWidth="5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeDasharray="50"
                              strokeDashoffset="50"
                              style={{ animation: 'drawCheck 0.4s ease-out 0.5s forwards' }}
                            />
                          </svg>
                        </div>
                        <span className="font-['Noto_Sans:Bold',_sans-serif] text-[14px] text-[#4ECB71] font-semibold" style={{ animation: 'fadeInText 0.3s ease-out 0.9s forwards', opacity: 0 }}>
                          Approved Successfully
                        </span>
                      </div>
                      {/* Keyframe animations */}
                      <style>{`
                        @keyframes circleScaleIn {
                          0% { opacity: 0; transform: translate(-50%, -50%) scale(0); }
                          60% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
                          100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                        }
                        @keyframes drawCheck {
                          to { stroke-dashoffset: 0; }
                        }
                        @keyframes confettiPop {
                          0% { opacity: 0; transform: scale(0) rotate(-20deg); }
                          60% { opacity: 1; transform: scale(1.2) rotate(5deg); }
                          100% { opacity: 1; transform: scale(1) rotate(0deg); }
                        }
                        @keyframes fadeInText {
                          to { opacity: 1; }
                        }
                      `}</style>
                    </div>
                  )}
                  <CardContent className="p-3">
                    {/* Requestor and Host Header */}
                    <div className="flex gap-2.5 items-stretch mb-3">
                      {/* Requestor */}
                      <button
                        onClick={() => setProfileModalData({
                          name: appointment.requestorName,
                          title: "Requestor",
                          image: appointment.requestorImage,
                          productCategory: appointment.productSegment,
                          siteDetails: appointment.instituteDetails,
                        })}
                        className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors text-left"
                      >
                        <div className="bg-[#140B42] flex items-center justify-center w-[11px] rounded-[2px]" style={{ alignSelf: 'stretch', marginTop: '-4px', marginBottom: '-4px', marginLeft: '-4px', borderRadius: '4px 0 0 4px' }}>
                          <div className="rotate-[270deg]">
                            <p className="font-bold text-[#f6f6f6] text-[6px] whitespace-nowrap">
                              Requestor
                            </p>
                          </div>
                        </div>
                        <div className="relative shrink-0 size-[40px]">
                          <img
                            alt={appointment.requestorName}
                            className="block size-full rounded-full object-cover"
                            src={appointment.requestorImage}
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-center gap-1 min-w-0">
                          <p className="font-bold text-[#303030] text-[12px] truncate">
                            {appointment.requestorName}
                          </p>
                        </div>
                      </button>

                      {/* Host */}
                      <button
                        onClick={() => setProfileModalData({
                          name: appointment.hostName,
                          title: "Host",
                          image: appointment.hostImage,
                          productCategory: appointment.productSegment,
                          siteDetails: appointment.instituteDetails,
                        })}
                        className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors text-left"
                      >
                        <div className="bg-[#3b78c4] flex items-center justify-center w-[11px] rounded-[2px]" style={{ alignSelf: 'stretch', marginTop: '-4px', marginBottom: '-4px', marginLeft: '-4px', borderRadius: '4px 0 0 4px' }}>
                          <div className="rotate-[270deg]">
                            <p className="font-bold text-[#f6f6f6] text-[6px] whitespace-nowrap">
                              Host
                            </p>
                          </div>
                        </div>
                        <div className="relative shrink-0 size-[40px]">
                          <img
                            alt={appointment.hostName}
                            className="block size-full rounded-full object-cover"
                            src={appointment.hostImage}
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-center gap-1 min-w-0">
                          <p className="font-bold text-[#303030] text-[12px] truncate">
                            {appointment.hostName}
                          </p>
                        </div>
                      </button>
                    </div>

                    {/* Separator */}
                    <div className="border-t border-[#E5E7EB] opacity-30 my-2.5" />

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-3">
                      {/* Left Column */}
                      <div className="space-y-2">
                        {/* Product Category */}
                        <div>
                          <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] mb-1">
                            <div className="size-3">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                                <path d={svgPathsCard.p3f79a0f0} fill="var(--fill-0, #262626)" />
                              </svg>
                            </div>
                            <span className="font-bold text-[#303030] text-[12px]">
                              Product Category
                            </span>
                          </div>
                          <div className="px-2">
                            <span className="font-normal text-[#303030] text-[12px]">
                              {appointment.productSegment}
                            </span>
                          </div>
                        </div>

                        {/* Product */}
                        <div>
                          <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] mb-1">
                            <div className="size-3">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 10">
                                <path d={svgPathsCard.p28255980} fill="var(--fill-0, #262626)" />
                              </svg>
                            </div>
                            <span className="font-bold text-[#303030] text-[12px]">
                              Product
                            </span>
                          </div>
                          <div className="px-2">
                            <span className="font-normal text-[#303030] text-[12px]">
                              {appointment.product}
                            </span>
                          </div>
                        </div>

                        {/* Philosophy */}
                        <div>
                          <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] mb-1">
                            <div className="size-2">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 12">
                                <g clipPath="url(#clip0_181_3090)">
                                  <path d={svgPathsCard.peba1a00} fill="var(--fill-0, #262626)" />
                                </g>
                                <defs>
                                  <clipPath id="clip0_181_3090">
                                    <rect fill="white" height="11.492" width="8.044" />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                            <span className="font-bold text-[#303030] text-[12px]">
                              Philosophy
                            </span>
                          </div>
                          <div className="px-2">
                            <span className="font-normal text-[#303030] text-[12px]">
                              {appointment.approach}
                            </span>
                          </div>
                        </div>

                        {/* Type of Visit */}
                        <div>
                          <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] mb-1">
                            <Route className="size-3 text-[#262626]" />
                            <span className="font-bold text-[#303030] text-[12px]">
                              Type of Visit
                            </span>
                          </div>
                          <div className="px-2">
                            <span className="font-normal text-[#303030] text-[12px]">
                              In Person
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right Column */}
                      <div className="space-y-2">
                        {/* Event Date */}
                        <div>
                          <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] mb-1">
                            <Calendar className="size-3 text-[#262626]" />
                            <span className="font-bold text-[#303030] text-[12px]">
                              Event Date
                            </span>
                          </div>
                          <div className="px-2">
                            <span className="font-normal text-[#303030] text-[12px]">
                              {appointment.eventDate}
                            </span>
                          </div>
                        </div>

                        {/* Site Details */}
                        <div>
                          <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] mb-1">
                            <div className="size-2.5">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                                <path d="M8.33333 4.16667C8.33333 6.66667 5 9.16667 5 9.16667C5 9.16667 1.66667 6.66667 1.66667 4.16667C1.66667 3.28261 2.01786 2.43477 2.64298 1.80964C3.2681 1.18452 4.11594 0.833333 5 0.833333C5.88405 0.833333 6.7319 1.18452 7.35702 1.80964C7.98214 2.43477 8.33333 3.28261 8.33333 4.16667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                <path d="M5 5.41667C5.69036 5.41667 6.25 4.85702 6.25 4.16667C6.25 3.47631 5.69036 2.91667 5 2.91667C4.30964 2.91667 3.75 3.47631 3.75 4.16667C3.75 4.85702 4.30964 5.41667 5 5.41667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                              </svg>
                            </div>
                            <span className="font-bold text-[#303030] text-[12px]">
                              Site Details
                            </span>
                          </div>
                          <div className="px-2">
                            <span className="font-normal text-[#303030] text-[12px]">
                              {appointment.instituteDetails}
                            </span>
                          </div>
                        </div>

                        {/* OR Settings */}
                        <div>
                          <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] mb-1">
                            <Building2 className="size-3 text-[#262626]" />
                            <span className="font-bold text-[#303030] text-[12px]">
                              OR Settings
                            </span>
                          </div>
                          <div className="px-2">
                            <span className="font-normal text-[#303030] text-[12px]">
                              Hospital
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional Attendees Notice */}
                    {appointment.hasAdditionalAttendees && (
                      <div className="mb-3 flex justify-end">
                        <button
                          onClick={() => setAttendeeModalData({ name: appointment.additionalAttendeeName, email: appointment.additionalAttendeeEmail })}
                          className="bg-gray-100 border border-[#d05656] rounded-[8px] px-2 py-1.5 flex items-center gap-1.5 cursor-pointer hover:bg-gray-200 transition-colors"
                        >
                          <div className="size-3.5 shrink-0">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                              <g clipPath="url(#clip0_info)">
                                <path d="M7 12.8333C10.2217 12.8333 12.8333 10.2217 12.8333 7C12.8333 3.77834 10.2217 1.16667 7 1.16667C3.77834 1.16667 1.16667 3.77834 1.16667 7C1.16667 10.2217 3.77834 12.8333 7 12.8333Z" stroke="#DC5D5D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                <path d="M7 9.33333V7" stroke="#DC5D5D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                <path d="M7 4.66667H7.00583" stroke="#DC5D5D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                              </g>
                              <defs>
                                <clipPath id="clip0_info">
                                  <rect fill="white" height="14" width="14" />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                          <span className="font-bold text-[12px] text-gray-800">
                            This event has additional attendees
                          </span>
                        </button>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      {appointment.id === 2 ? (
                        <span className="bg-[#E8EEF3] text-[#898989] rounded-[12px] px-3 py-1.5 text-[12px] inline-flex items-center">
                          No credentials required
                        </span>
                      ) : (
                        <Button className="bg-[#E8EEF3] hover:bg-[#E8EEF3]/90 text-[#140B42] rounded-[4px] px-2 py-1.5 flex items-center gap-1">
                          <div className="size-3">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
                              <g>
                                <path d="M5.41667 10.8333H2.16667C1.87935 10.8333 1.6038 10.7192 1.40063 10.516C1.19747 10.3129 1.08333 10.0373 1.08333 9.75V2.70833C1.08333 2.1125 1.57083 1.625 2.16667 1.625H4.29542C4.47385 1.62592 4.64929 1.67091 4.80616 1.75595C4.96302 1.841 5.09645 1.96348 5.19458 2.1125L5.63875 2.7625C5.73689 2.91152 5.87031 3.034 6.02718 3.11905C6.18404 3.20409 6.35948 3.24908 6.53792 3.25H10.8333C11.1207 3.25 11.3962 3.36414 11.5994 3.5673C11.8025 3.77047 11.9167 4.04602 11.9167 4.33333V5.41667" stroke="#140B42" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                <path d="M11.9167 7.58333L9.47917 10.0208" stroke="#140B42" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                <path d="M8.66667 11.9167C9.26498 11.9167 9.75 11.4316 9.75 10.8333C9.75 10.235 9.26498 9.75 8.66667 9.75C8.06836 9.75 7.58333 10.235 7.58333 10.8333C7.58333 11.4316 8.06836 11.9167 8.66667 11.9167Z" stroke="#140B42" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                <path d="M11.375 8.125L11.9167 8.66667" stroke="#140B42" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                              </g>
                            </svg>
                          </div>
                          <span className="font-bold text-[12px]">Download credential</span>
                        </Button>
                      )}

                      <div className="flex items-center gap-2.5">
                        <Button onClick={() => handleRejectClick(appointment.id)} className="bg-[#E8EEF3] hover:bg-[#E8EEF3]/90 text-[#140B42] rounded-[4px] px-2 py-1.5 flex items-center gap-1">
                          <div className="size-2.5">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                              <path d="M1.9081 5.7241H7.6311V4.77006H1.9081V5.7241ZM1.9081 4.29307H7.6311V3.33909H1.9081V4.29307ZM1.9081 2.8621H7.6311V1.90806H1.9081V2.8621ZM9.53911 9.5391L7.6311 7.63108H0.954107C0.828587 7.63297 0.704007 7.60911 0.588079 7.56095C0.47215 7.51279 0.367334 7.44133 0.280103 7.35105C0.189828 7.26382 0.118402 7.159 0.0702414 7.04307C0.0220812 6.92714 -0.00178806 6.80262 0.000104331 6.6771V0.954078C-0.00172876 0.828566 0.0221686 0.704031 0.0703253 0.588111C0.118482 0.472191 0.189876 0.367333 0.280103 0.280066C0.36737 0.189839 0.472197 0.118445 0.588117 0.0702886C0.704037 0.0221319 0.828595 -0.00173497 0.954107 9.81251e-05H8.5851C8.71061 -0.00173497 8.83517 0.0221319 8.95109 0.0702886C9.06701 0.118445 9.17184 0.189839 9.25911 0.280066C9.34933 0.367333 9.42073 0.472191 9.46888 0.588111C9.51704 0.704031 9.54094 0.828566 9.53911 0.954078V9.5391ZM0.954107 6.6771H8.03711L8.5851 7.21409V0.954078H0.954107V6.6771Z" fill="#140B42" />
                            </svg>
                          </div>
                          <span className="font-bold text-[12px]">Reject</span>
                        </Button>

                        <Button onClick={() => handleApproveClick(appointment.id)} disabled={approvingCardId === appointment.id} className="bg-[#140B42] hover:bg-[#140B42]/90 text-white rounded-[4px] px-2 py-1.5 flex items-center gap-1">
                          <div className="size-2.5">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 13">
                              <path d="M4.37515 10.6252H5.62515V8.01614L6.62515 9.01614L7.50015 8.12515L5.00015 5.62515L2.50015 8.12515L3.39116 9.00015L4.37515 8.01614V10.6252ZM1.25015 12.5002C1.08567 12.5028 0.922422 12.4715 0.770522 12.4084C0.618622 12.3453 0.481324 12.2516 0.367156 12.1331C0.248728 12.019 0.155037 11.8817 0.0919027 11.7298C0.0287688 11.5779 -0.00246341 11.4146 0.000151642 11.2502V1.25015C-0.00246341 1.08567 0.0287688 0.922437 0.0919027 0.770537C0.155037 0.618638 0.248728 0.481324 0.367156 0.367156C0.481324 0.248728 0.618622 0.155021 0.770522 0.0918875C0.922422 0.0287536 1.08567 -0.00246334 1.25015 0.000151708H6.25015L10.0002 3.75015V11.2502C10.0028 11.4146 9.97153 11.5779 9.9084 11.7298C9.84527 11.8817 9.75157 12.019 9.63315 12.1331C9.51898 12.2516 9.38168 12.3453 9.22978 12.4084C9.07788 12.4715 8.91463 12.5028 8.75015 12.5002H1.25015ZM5.62515 4.37515V1.25015H1.25015V11.2502H8.75015V4.37515H5.62515Z" fill="white" />
                            </svg>
                          </div>
                          <span className="font-bold text-[12px]">Approve</span>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Profile Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onNavigateToProfile={onNavigateToProfile}
      />

      {/* Requestor/Host Profile Modal */}
      {profileModalData && (
        <ProfileModal
          isOpen={true}
          onClose={() => setProfileModalData(null)}
          surgeon={{
            name: profileModalData.name,
            title: profileModalData.title,
            image: profileModalData.image,
            productCategory: profileModalData.productCategory,
            siteDetails: profileModalData.siteDetails,
          }}
        />
      )}

      {/* Rejection Reason Modal */}
      {rejectionModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setRejectionModalOpen(false);
              setRejectionCardId(null);
            }
          }}
        >
          <div className="bg-white relative rounded-[8px] w-full max-w-[480px] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
            <div
              aria-hidden="true"
              className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
            />

            {/* Close Button */}
            <button
              onClick={() => {
                setRejectionModalOpen(false);
                setRejectionCardId(null);
              }}
              className="absolute right-4 top-4 flex items-center justify-center size-[35px] hover:bg-gray-100 rounded-md transition-colors z-10"
              type="button"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-[#303030]" />
            </button>

            {/* Modal Content */}
            <div className="flex flex-col p-4">
              {/* Header */}
              <div className="flex flex-col gap-2 items-start justify-start relative shrink-0 w-full mb-4">
                <div className="flex items-center gap-2">
                  <div className="size-5 flex items-center justify-center rounded-full bg-red-100">
                    <XCircle className="size-4 text-red-500" />
                  </div>
                  <p className="font-['Noto_Sans:Bold',_sans-serif] text-[16px] font-bold text-[#2e2e2e]">
                    Reject Visitation Request
                  </p>
                </div>
                <div className="h-0 opacity-[0.34] relative shrink-0 w-full mt-1">
                  <div
                    aria-hidden="true"
                    className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
                  />
                </div>
              </div>

              {/* Requestor info */}
              {rejectionCardId !== null && (() => {
                const appt = appointmentsData.find(a => a.id === rejectionCardId);
                if (!appt) return null;
                return (
                  <div className="mb-4 bg-[#f6f6f6] rounded-[4px] p-3 flex items-center gap-3">
                    <img
                      alt={appt.requestorName}
                      className="size-[36px] rounded-full object-cover"
                      src={appt.requestorImage}
                    />
                    <div>
                      <p className="font-['Noto_Sans:Bold',_sans-serif] text-[13px] text-[#303030] font-semibold">
                        {appt.requestorName}
                      </p>
                      <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#898989]">
                        Event Date: {appt.eventDate}
                      </p>
                    </div>
                  </div>
                );
              })()}

              {/* Reason field */}
              <div className="flex flex-col gap-1.5 mb-4">
                <div className="flex flex-row gap-2.5 items-center px-1">
                  <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#505050]">
                    Reason for Rejection <span className="text-red-500">*</span>
                  </span>
                </div>

                {/* Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setRejectionDropdownOpen(!rejectionDropdownOpen)}
                    className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 flex items-center justify-between text-[12px] focus:outline-none focus:ring-1 focus:ring-[#140B42] cursor-pointer font-['Noto_Sans',_sans-serif]"
                  >
                    <span className={rejectionSelectedReason ? "text-[#303030]" : "text-[#c1c1c1]"}>
                      {rejectionSelectedReason || "Select a reason..."}
                    </span>
                    <ChevronDown className={`size-3.5 text-[#898989] shrink-0 transition-transform ${rejectionDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  {rejectionDropdownOpen && (
                    <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-[#dddddd] rounded-[4px] shadow-lg max-h-[180px] overflow-y-auto">
                      {[
                        "Scheduling conflict with host surgeon",
                        "Visitor credentials incomplete or expired",
                        "Maximum visitor capacity reached for this date",
                        "Host surgeon unavailable on requested date",
                        "Site facility under maintenance or restricted access",
                        "Duplicate or redundant visitation request",
                        "Non-compliant with site visitor policy",
                        "Insurance or liability documentation missing",
                        "Request submitted outside allowed booking window",
                        "Other",
                      ].map((reason) => (
                        <button
                          key={reason}
                          type="button"
                          onClick={() => {
                            setRejectionSelectedReason(reason);
                            setRejectionDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-[12px] font-['Noto_Sans',_sans-serif] transition-colors ${
                            reason === rejectionSelectedReason
                              ? "bg-[#E8EEF3] text-[#140B42] font-semibold"
                              : "text-[#303030] hover:bg-[#E8EEF3]"
                          }`}
                        >
                          {reason}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Comment - always available as optional */}
                <div className="flex flex-col gap-1 mt-1">
                    <div className="flex flex-row gap-0.5 items-center px-1">
                      <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#505050]">
                        Comment <span className="text-[#898989] font-normal">(optional)</span>
                      </span>
                    </div>
                    <textarea
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      rows={3}
                      placeholder="Add an optional comment..."
                      className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 text-[12px] text-[#303030] placeholder:text-[#c1c1c1] focus:outline-none focus:ring-1 focus:ring-[#140B42] font-['Noto_Sans',_sans-serif] resize-none"
                    />
                  </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex justify-end gap-3 pt-3 border-t border-[#eeeeee]">
                <button
                  onClick={() => {
                    setRejectionModalOpen(false);
                    setRejectionCardId(null);
                  }}
                  className="px-5 py-2 border border-[#dddddd] rounded-[4px] text-[#303030] text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-gray-50 transition-colors"
                  type="button"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRejectConfirm}
                  disabled={!rejectionSelectedReason}
                  className="px-5 py-2 bg-[#dc2626] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#b91c1c] transition-colors font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                  type="button"
                >
                  Confirm Rejection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Additional Attendee Modal */}
      {attendeeModalData && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAttendeeModalData(null);
          }}
        >
          <div className="bg-white relative rounded-[8px] w-full max-w-[380px] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
            <div
              aria-hidden="true"
              className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
            />

            {/* IQVIA Gradient Accent Bar */}
            <div className="h-[3px] rounded-t-[8px]" style={{ background: 'linear-gradient(90deg, #140B42, #005587, #140B42)' }} />

            {/* Close Button */}
            <button
              onClick={() => setAttendeeModalData(null)}
              className="absolute right-3 top-3 flex items-center justify-center size-[28px] hover:bg-gray-100 rounded-md transition-colors z-10"
              type="button"
              aria-label="Close modal"
            >
              <X className="w-4 h-4 text-[#303030]" />
            </button>

            {/* Modal Content */}
            <div className="flex flex-col p-4 pt-3">
              {/* Header */}
              <div className="flex items-center gap-2 mb-3">
                <div className="size-5 flex items-center justify-center rounded-full bg-[#E8EEF3]">
                  <Users className="size-3.5 text-[#005587]" />
                </div>
                <p className="font-['Noto_Sans',_sans-serif] text-[15px] font-bold text-[#140B42]">
                  Additional Attendee Details
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-[#ededed] mb-3" />

              {/* Attendee Info */}
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] text-[#898989] uppercase tracking-wide font-bold">Name</span>
                  <div className="bg-[#E8EEF3] rounded-[4px] px-3 py-2">
                    <span className="font-semibold text-[13px] text-[#303030]">
                      {attendeeModalData.name}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] text-[#898989] uppercase tracking-wide font-bold">Email</span>
                  <div className="bg-[#E8EEF3] rounded-[4px] px-3 py-2">
                    <span className="font-semibold text-[13px] text-[#303030]">
                      {attendeeModalData.email}
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end mt-4 pt-3 border-t border-[#eeeeee]">
                <button
                  onClick={() => setAttendeeModalData(null)}
                  className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
                  type="button"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Event Details Modal */}
      {approveModalOpen && (() => {
        const appt = appointmentsData.find(a => a.id === approveModalCardId);
        return (
          <div
            className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setApproveModalOpen(false);
                setApproveModalCardId(null);
              }
            }}
          >
            <div className="bg-white relative rounded-[8px] w-full max-w-[480px] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
              <div
                aria-hidden="true"
                className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
              />

              {/* IQVIA Gradient Accent Bar */}
              <div className="h-[3px] rounded-t-[8px]" style={{ background: 'linear-gradient(90deg, #140B42, #005587, #140B42)' }} />

              {/* Close Button */}
              <button
                onClick={() => {
                  setApproveModalOpen(false);
                  setApproveModalCardId(null);
                }}
                className="absolute right-4 top-4 flex items-center justify-center size-[35px] hover:bg-gray-100 rounded-md transition-colors z-10"
                type="button"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-[#303030]" />
              </button>

              {/* Modal Content */}
              <div className="flex flex-col p-4 pt-3">
                {/* Header */}
                <div className="flex flex-col gap-2 items-start justify-start relative shrink-0 w-full mb-4">
                  <div className="flex items-center gap-2">
                    <div className="size-5 flex items-center justify-center rounded-full bg-[#E8EEF3]">
                      <FileText className="size-3.5 text-[#005587]" />
                    </div>
                    <p className="font-['Noto_Sans',_sans-serif] text-[16px] font-bold text-[#140B42]">
                      Add Event Details
                    </p>
                  </div>
                  <div className="h-0 opacity-[0.34] relative shrink-0 w-full mt-1">
                    <div
                      aria-hidden="true"
                      className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
                    />
                  </div>
                </div>

                {/* Requestor info */}
                {appt && (
                  <div className="mb-4 bg-[#f6f6f6] rounded-[4px] p-3 flex items-center gap-3">
                    <img
                      alt={appt.requestorName}
                      className="size-[36px] rounded-full object-cover"
                      src={appt.requestorImage}
                    />
                    <div>
                      <p className="font-['Noto_Sans:Bold',_sans-serif] text-[13px] text-[#303030] font-semibold">
                        {appt.requestorName}
                      </p>
                      <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#898989]">
                        Event Date: {appt.eventDate}
                      </p>
                    </div>
                  </div>
                )}

                {/* Info Banner */}
                <div className="mb-4 bg-[#f8fafc] border-l-[3px] border-[#005587] rounded-r-[4px] px-3 py-2.5">
                  <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#505050]">
                    Please fill in the event details below before approving this visitation request.
                  </p>
                </div>

                {/* EID Field */}
                <div className="flex flex-col gap-1.5 mb-3">
                  <div className="flex flex-row gap-0.5 items-center px-1">
                    <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#505050]">
                      EID <span className="text-red-500">*</span>
                    </span>
                  </div>
                  <input
                    type="text"
                    value={approveEid}
                    onChange={(e) => setApproveEid(e.target.value)}
                    placeholder="Enter Event ID..."
                    className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 text-[12px] text-[#303030] placeholder:text-[#c1c1c1] focus:outline-none focus:ring-1 focus:ring-[#140B42] font-['Noto_Sans',_sans-serif]"
                  />
                </div>

                {/* Cvent URL Field */}
                <div className="flex flex-col gap-1.5 mb-3">
                  <div className="flex flex-row gap-1 items-center px-1">
                    <Link2 className="size-3 text-[#505050]" />
                    <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#505050]">
                      Cvent URL <span className="text-red-500">*</span>
                    </span>
                  </div>
                  <input
                    type="url"
                    value={approveCventUrl}
                    onChange={(e) => setApproveCventUrl(e.target.value)}
                    placeholder="https://cvent.com/event/..."
                    className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 text-[12px] text-[#303030] placeholder:text-[#c1c1c1] focus:outline-none focus:ring-1 focus:ring-[#140B42] font-['Noto_Sans',_sans-serif]"
                  />
                </div>

                {/* Sales Representative Dropdown with Search */}
                <div className="flex flex-col gap-1.5 mb-4">
                  <div className="flex flex-row gap-0.5 items-center px-1">
                    <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#505050]">
                      Sales Representative <span className="text-red-500">*</span>
                    </span>
                  </div>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setApproveSalesRepDropdownOpen(!approveSalesRepDropdownOpen)}
                      className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 flex items-center justify-between text-[12px] focus:outline-none focus:ring-1 focus:ring-[#140B42] cursor-pointer font-['Noto_Sans',_sans-serif]"
                    >
                      <span className={approveSalesRep ? "text-[#303030]" : "text-[#c1c1c1]"}>
                        {approveSalesRep || "Select a sales representative..."}
                      </span>
                      <ChevronDown className={`size-3.5 text-[#898989] shrink-0 transition-transform ${approveSalesRepDropdownOpen ? "rotate-180" : ""}`} />
                    </button>

                    {approveSalesRepDropdownOpen && (
                      <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-[#dddddd] rounded-[4px] shadow-lg overflow-hidden">
                        {/* Search Input */}
                        <div className="p-2 border-b border-[#ededed]">
                          <div className="relative">
                            <input
                              type="text"
                              value={approveSalesRepSearch}
                              onChange={(e) => setApproveSalesRepSearch(e.target.value)}
                              placeholder="Search by name..."
                              className="w-full bg-[#f6f6f6] border border-[#dddddd] rounded-[3px] pl-7 pr-2.5 py-2 text-[12px] text-[#303030] placeholder:text-[#c1c1c1] focus:outline-none focus:ring-1 focus:ring-[#140B42] font-['Noto_Sans',_sans-serif]"
                              autoFocus
                            />
                            <Search className="absolute left-2 top-1/2 -translate-y-1/2 size-3 text-[#898989]" />
                          </div>
                        </div>

                        {/* Options List */}
                        <div className="max-h-[160px] overflow-y-auto">
                          {filteredSalesReps.length > 0 ? (
                            filteredSalesReps.map((rep) => (
                              <button
                                key={rep}
                                type="button"
                                onClick={() => {
                                  setApproveSalesRep(rep);
                                  setApproveSalesRepSearch("");
                                  setApproveSalesRepDropdownOpen(false);
                                }}
                                className={`w-full text-left px-3 py-2 text-[12px] font-['Noto_Sans',_sans-serif] transition-colors ${
                                  rep === approveSalesRep
                                    ? "bg-[#E8EEF3] text-[#140B42] font-semibold"
                                    : "text-[#303030] hover:bg-[#E8EEF3]"
                                }`}
                              >
                                {rep}
                              </button>
                            ))
                          ) : (
                            <div className="px-3 py-3 text-[12px] text-[#898989] text-center font-['Noto_Sans',_sans-serif]">
                              No representatives found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-end gap-3 pt-3 border-t border-[#eeeeee]">
                  <button
                    onClick={() => {
                      setApproveModalOpen(false);
                      setApproveModalCardId(null);
                    }}
                    className="px-5 py-2 border border-[#dddddd] rounded-[4px] text-[#303030] text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-gray-50 transition-colors"
                    type="button"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApproveConfirm}
                    disabled={!approveEid.trim() || !approveCventUrl.trim() || !approveSalesRep}
                    className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                    type="button"
                  >
                    Approve & Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}