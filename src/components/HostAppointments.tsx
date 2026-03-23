import { useState } from "react";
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
import { GoalsModal } from "./GoalsModal";
import { Logo } from "./Logo";
import { Calendar as CalendarComponent } from "./ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import {
  Calendar,
  Hash,
  User,
  Eye,
  Wrench,
  Package,
  ChevronDown,
  ChevronUp,
  Search,
  UserCircle2,
  Tag,
  Route,
  Building2,
  ExternalLink,
  UserCheck,
} from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Card, CardContent } from "./ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { format } from "date-fns";

interface HostAppointmentsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
}

type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "all";

// Sample appointments data - visitation requests received by the host surgeon
const appointmentsData = {
  pending: [
    {
      id: 1,
      requestingSurgeonName: "David Miller",
      specialty: "Orthopaedic Surgeon",
      eventDate: "08/23/2026",
      eventId: "E2026060301",
      productCategory: "Knee",
      product: "Product XY",
      philosophy: "Personalized/Functional Alignment",
      orSettings: "Hospital",
      typeOfVisit: "In Person",
      salesRepName: "IqviaSales Binoy",
      cventUrl: "https://events.cvent.com/d/123abc456",
      siteDetails: "Iqvia AURORA BAYCARE MEDICAL CTR, GREEN BAY",
      status: "Pending",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfHx8fDE3NTkxNzU0MzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 2,
      requestingSurgeonName: "Sarah Johnson",
      specialty: "Orthopaedic Surgeon",
      eventDate: "08/23/2026",
      eventId: "E2026060301",
      productCategory: "Knee",
      product: "Product XY",
      philosophy: "Personalized/Functional Alignment",
      orSettings: "Hospital",
      typeOfVisit: "In Person",
      salesRepName: "IqviaSales Binoy",
      cventUrl: "https://events.cvent.com/d/123abc456",
      siteDetails: "Iqvia AURORA BAYCARE MEDICAL CTR, GREEN BAY",
      status: "Pending",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwb3J0cmFpdCUyMHdvbWFufGVufDF8fHx8MTc1OTE3NTQzNXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ],
  confirmed: [
    {
      id: 3,
      requestingSurgeonName: "Michael Chen",
      specialty: "Orthopaedic Surgeon",
      eventDate: "08/23/2026",
      eventId: "E2026060301",
      productCategory: "Knee",
      product: "Product XY",
      philosophy: "Personalized/Functional Alignment",
      orSettings: "Hospital",
      typeOfVisit: "In Person",
      salesRepName: "IqviaSales Binoy",
      cventUrl: "https://events.cvent.com/d/123abc456",
      siteDetails: "Iqvia AURORA BAYCARE MEDICAL CTR, GREEN BAY",
      status: "Confirmed",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBtYW58ZW58MXx8fHwxNzU5MTc1NDM1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ],
  completed: [
    {
      id: 4,
      requestingSurgeonName: "Emily Rodriguez",
      specialty: "Orthopaedic Surgeon",
      eventDate: "08/23/2026",
      eventId: "E2026060301",
      productCategory: "Knee",
      product: "Product XY",
      philosophy: "Personalized/Functional Alignment",
      orSettings: "Hospital",
      typeOfVisit: "In Person",
      salesRepName: "IqviaSales Binoy",
      cventUrl: "https://events.cvent.com/d/123abc456",
      siteDetails: "Iqvia AURORA BAYCARE MEDICAL CTR, GREEN BAY",
      status: "Completed",
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTE3NTQzNXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ],
};

export default function HostAppointments({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
}: HostAppointmentsProps) {
  const [selectedStatus, setSelectedStatus] =
    useState<AppointmentStatus>("all");
  const [isProfileModalOpen, setIsProfileModalOpen] =
    useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProductSegment, setSelectedProductSegment] =
    useState<string>("");
  const [selectedProduct, setSelectedProduct] =
    useState<string>("");
  const [selectedApproach, setSelectedApproach] =
    useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [searchQuery, setSearchQuery] = useState("");
  const [profileSurgeon, setProfileSurgeon] = useState<any>(null);
  const [isSurgeonProfileModalOpen, setIsSurgeonProfileModalOpen] = useState(false);
  const [isGoalsModalOpen, setIsGoalsModalOpen] = useState(false);
  const [goalsAppointment, setGoalsAppointment] = useState<any>(null);

  const handleViewGoals = (appointment: any) => {
    setGoalsAppointment(appointment);
    setIsGoalsModalOpen(true);
  };

  const handleViewSurgeonProfile = (appointment: any) => {
    setProfileSurgeon({
      name: appointment.requestingSurgeonName,
      title: appointment.specialty,
      image: appointment.image,
      productCategory: appointment.productCategory,
      siteDetails: appointment.siteDetails,
    });
    setIsSurgeonProfileModalOpen(true);
  };

  // Get filtered appointments based on selected status
  const getFilteredAppointments = () => {
    if (selectedStatus === "all") {
      return [
        ...appointmentsData.pending,
        ...appointmentsData.confirmed,
        ...appointmentsData.completed,
      ];
    }
    return appointmentsData[selectedStatus] || [];
  };

  const filteredAppointments = getFilteredAppointments();

  return (
    <div className="bg-[#E8EEF3] h-screen flex flex-col overflow-hidden">
      {/* Header/Navbar */}
      <div className="bg-white h-[45px] relative shrink-0 w-full border-b border-[gainsboro]">
        <div className="box-border content-stretch flex flex-col gap-[10px] h-[45px] items-start pb-[8px] pt-[10px] px-[20px] relative w-full">
          <div className="h-[21px] relative shrink-0 w-full flex items-center justify-between">
            {/* Logo Section */}
            <div className="mt-[6px]"><Logo /></div>

            {/* Profile Dropdown */}
            <ProfileDropdown
              onViewProfile={() => setIsProfileModalOpen(true)}
              onLogout={onLogout}
              userRole="host-surgeon"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-gradient-to-br from-[#f8f9fb] via-white to-[#f0f4f8] overflow-hidden max-w-5xl mx-auto w-full">
        {/* Page Title Section */}
        <div className="px-4 pt-4 pb-4 shrink-0">
          <div className="flex flex-col gap-2.5">
            {/* My Visitations Header */}
            <div className="glass-card rounded-2xl py-2 px-4 border-b-2 border-[#005587]">
              <div className="flex items-center gap-3">
                <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
                <h2 className="text-[#140B42] text-base font-bold">
                  My Visitations
                </h2>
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
                              Product Category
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
                                <SelectValue placeholder="Product XY" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="product-xy">Product XY</SelectItem>
                                <SelectItem value="vanguard">Vanguard</SelectItem>
                                <SelectItem value="nexgen">NexGen</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Philosophy */}
                          <div className="flex flex-col gap-2">
                            <label className="font-['Noto_Sans',_sans-serif] font-semibold text-[#303030] text-[13px] px-1">
                              Philosophy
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
                                    <span className="text-[#303030] font-['Noto_Sans',_sans-serif]">08/23/2026</span>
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
        <div className="flex-1 flex flex-col bg-[#f6f6f6] px-4 overflow-hidden w-full">
          {/* Section Header */}
          <div className="py-1 my-2 flex items-center justify-start shrink-0">
            <h3 className="text-[#140B42] text-[14px] text-left py-1">
              Appointment Details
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
                className="w-full bg-white/90 backdrop-blur-sm border border-[#E5E7EB] rounded-xl pl-3 pr-10 py-3 text-sm text-[#303030] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] transition-all shadow-sm hover:shadow-md"
              />
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 size-4 text-[#6B7280] z-10" />
            </div>
          </div>

          {/* Appointments Cards - Scrollable Container */}
          <div className="flex-1 overflow-y-auto pb-3 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 w-full">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((appointment) => (
                  <Card
                    key={appointment.id}
                    className="bg-white relative rounded-[4px]"
                  >
                    <CardContent className="p-3">
                      {/* Surgeon Header */}
                      <div className="h-[40px] relative shrink-0 w-full">
                        <div className="absolute content-stretch flex gap-[10px] inset-0 items-center">
                          <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
                            <div className="basis-0 content-stretch flex grow h-full items-center justify-between min-h-px min-w-px relative shrink-0">
                              <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
                                <div className="relative shrink-0 size-[40px]">
                                  <img
                                    alt={
                                      appointment.requestingSurgeonName
                                    }
                                    className="block max-w-none size-full rounded-full object-cover"
                                    src={appointment.image}
                                  />
                                </div>
                                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[148px]">
                                  <div
                                    className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap"
                                    style={{
                                      fontVariationSettings:
                                        "'wdth' 100",
                                    }}
                                  >
                                    <p className="leading-[normal] whitespace-pre">
                                      {
                                        appointment.requestingSurgeonName
                                      }
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div
                                onClick={() => handleViewSurgeonProfile(appointment)}
                                className="bg-[#140B42] box-border content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[4px] shrink-0 cursor-pointer hover:bg-[#140B42]/90 transition-colors"
                              >
                                <div
                                  className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[0] relative shrink-0 text-[12px] text-nowrap text-white"
                                  style={{
                                    fontVariationSettings:
                                      "'wdth' 100",
                                  }}
                                >
                                  <p className="leading-[normal] whitespace-pre">
                                    View Profile
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="w-full py-[10px]">
                        <div className="border-t border-[#ededed] w-full opacity-30" />
                      </div>

                      {/* Two Column Grid */}
                      <div className="grid grid-cols-2 gap-2 w-full">
                        {/* Left Column */}
                        <div className="flex flex-col gap-[8px] min-w-0">
                          {/* Product Category */}
                          <div className="flex flex-col gap-px">
                            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                              <div className="h-[11.826px] w-[11.235px]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                                  <path d={svgPathsCard.p3f79a0f0} fill="#262626" />
                                </svg>
                              </div>
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre">Product Category</p>
                              </div>
                            </div>
                            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre font-normal">{appointment.productCategory}</p>
                              </div>
                            </div>
                          </div>

                          {/* Product */}
                          <div className="flex flex-col gap-px">
                            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                              <div className="h-[9.6px] w-[12px]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 10">
                                  <path d={svgPathsCard.p28255980} fill="#262626" />
                                </svg>
                              </div>
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre">Product</p>
                              </div>
                            </div>
                            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre font-normal">{appointment.product}</p>
                              </div>
                            </div>
                          </div>

                          {/* Philosophy */}
                          <div className="flex flex-col gap-px">
                            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                              <div className="h-[11.492px] w-[8.044px]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 12">
                                  <g clipPath="url(#clip0_host_phil)">
                                    <path d={svgPathsCard.peba1a00} fill="#262626" />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_host_phil">
                                      <rect fill="white" height="11.492" width="8.044" />
                                    </clipPath>
                                  </defs>
                                </svg>
                              </div>
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre">Philosophy</p>
                              </div>
                            </div>
                            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] truncate max-w-[120px] font-bold">
                                <p className="leading-[normal] truncate max-w-[120px] font-normal">{appointment.philosophy}</p>
                              </div>
                            </div>
                          </div>

                          {/* OR Settings */}
                          <div className="flex flex-col gap-px">
                            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                              <Building2 className="h-3 w-3 text-[#262626]" />
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre">OR Settings</p>
                              </div>
                            </div>
                            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre font-normal">{appointment.orSettings}</p>
                              </div>
                            </div>
                          </div>

                          {/* Type of Visit */}
                          <div className="flex flex-col gap-px">
                            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                              <Route className="h-3 w-3 text-[#262626]" />
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre">Type of Visit</p>
                              </div>
                            </div>
                            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre font-normal">{appointment.typeOfVisit}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Column */}
                        <div className="flex flex-col gap-[8px] min-w-0">
                          {/* Event Date */}
                          <div className="flex flex-col gap-px">
                            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                              <Calendar className="h-3 w-3 text-[#262626]" />
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre">Event Date</p>
                              </div>
                            </div>
                            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre font-normal">{appointment.eventDate}</p>
                              </div>
                            </div>
                          </div>

                          {/* EID */}
                          <div className="flex flex-col gap-px">
                            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                              <Hash className="h-3 w-3 text-[#262626]" />
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre">EID</p>
                              </div>
                            </div>
                            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre font-normal">{appointment.eventId}</p>
                              </div>
                            </div>
                          </div>

                          {/* Cvent URL */}
                          <div className="flex flex-col gap-px">
                            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                              <ExternalLink className="h-3 w-3 text-[#262626]" />
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre">Cvent URL</p>
                              </div>
                            </div>
                            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] truncate max-w-[140px] font-bold">
                                {appointment.cventUrl ? (
                                  <a href={appointment.cventUrl} target="_blank" rel="noopener noreferrer" className="leading-[normal] truncate block text-[#005587] hover:underline font-normal">
                                    {appointment.cventUrl}
                                  </a>
                                ) : (
                                  <p className="leading-[normal] whitespace-pre">—</p>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Sales Rep */}
                          <div className="flex flex-col gap-px">
                            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                              <UserCheck className="h-3 w-3 text-[#262626]" />
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre">Sales Rep</p>
                              </div>
                            </div>
                            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                <p className="leading-[normal] whitespace-pre font-normal">{appointment.salesRepName}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Site Details - Full Width */}
                      <div className="flex flex-col gap-px w-full pt-[8px]">
                        <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                          <Building2 className="h-3 w-3 text-[#262626]" />
                          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                            <p className="leading-[normal] whitespace-pre">Site Details</p>
                          </div>
                        </div>
                        <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] font-bold">
                            <p className="leading-[normal] font-normal">{appointment.siteDetails}</p>
                          </div>
                        </div>
                      </div>

                      {/* View Goals Button */}
                      <div className="flex justify-between items-center w-full pt-[14px]">
                        <div className="flex gap-1 items-center px-[8px]">
                          <Calendar className="h-3 w-3 text-[#898989]" />
                          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#898989] text-[11px] font-bold">
                            <p className="leading-[normal] whitespace-pre font-[Noto_Sans] font-normal">Submitted: 08/15/2026</p>
                          </div>
                        </div>
                        <div
                          onClick={() => handleViewGoals(appointment)}
                          className="bg-[#E8EEF3] flex gap-[4px] items-center justify-center p-[8px] rounded-[4px] cursor-pointer hover:bg-[#d0dce5] transition-colors"
                        >
                          <Eye className="h-3.5 w-3.5 text-[#140B42]" />
                          <div className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[0] text-[#140B42] text-[12px] text-nowrap">
                            <p className="leading-[normal] whitespace-pre">View Goals</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-[#303030] text-[14px]">
                    No appointments found.
                  </p>
                </div>
              )}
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

      {/* Surgeon Profile Modal */}
      {profileSurgeon && (
        <ProfileModal
          isOpen={isSurgeonProfileModalOpen}
          onClose={() => {
            setIsSurgeonProfileModalOpen(false);
            setProfileSurgeon(null);
          }}
          surgeon={profileSurgeon}
        />
      )}

      {/* Goals Modal */}
      {goalsAppointment && (
        <GoalsModal
          isOpen={isGoalsModalOpen}
          onClose={() => {
            setIsGoalsModalOpen(false);
            setGoalsAppointment(null);
          }}
          surgeonName={goalsAppointment.requestingSurgeonName}
          eventId={goalsAppointment.eventId}
          goals={goalsAppointment.goals || [
            "Observe the host surgeon's technique for anterior approach total hip arthroplasty and understand patient positioning protocols.",
            "Evaluate the integration of robotic-assisted navigation during knee replacement procedures.",
            "Review post-operative recovery protocols and patient outcomes data for cementless total knee replacement."
          ]}
        />
      )}
    </div>
  );
}