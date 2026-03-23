import { useState } from "react";
import { format } from "date-fns";
import { Logo } from "./Logo";
import { ProfileDropdown } from "./ProfileDropdown";
import { ProfileModal } from "./ProfileModal";
import { Button } from "./ui/button";
import { Search, ChevronDown, ChevronUp, Upload, Package, Tag, Route, Building2, Calendar as CalendarIcon, Filter, FileText, Settings, Users, MapPin } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import imgDoctor from "figma:asset/af4cef760bdfb5cff25f2c41912bbaa8cf7a0bc9.png";
import imgEllipse33 from "figma:asset/83dd89e2bb4f460b0a74e450252a099e47047034.png";
import imgEllipse37 from "figma:asset/f2018a110bcd378cf0af26535044e308bc28eefe.png";

interface SalesRepViewRequestsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToUpcomingVisitations?: () => void;
}

// Sample requests data for View Requests view
const requestsData = [
  {
    id: 1,
    surgeonName: "James Carter",
    surgeonImage: imgDoctor,
    productCategory: "Knee",
    product: "Product XY",
    philosophy: "Personalized/Functional Alignment",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "06/19/2026",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    credentialsRequired: ["Sample Document"],
  },
  {
    id: 2,
    surgeonName: "Sarah Mitchell",
    surgeonImage: imgEllipse33,
    productCategory: "Knee",
    product: "Product XY",
    philosophy: "Personalized/Functional Alignment",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "07/08/2026",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    credentialsRequired: ["Medical License", "Board Certification"],
  },
  {
    id: 3,
    surgeonName: "Michael Chen",
    surgeonImage: imgEllipse37,
    productCategory: "Knee",
    product: "Product XY",
    philosophy: "Personalized/Functional Alignment",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "07/24/2026",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    credentialsRequired: [],
  },
];

export default function SalesRepViewRequests({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
  onNavigateToUpcomingVisitations,
}: SalesRepViewRequestsProps) {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [selectedProductSegment, setSelectedProductSegment] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [selectedApproach, setSelectedApproach] = useState<string>("");
  const [selectedEventDate, setSelectedEventDate] = useState<string>("");
  const [selectedOrSettings, setSelectedOrSettings] = useState<string>("");
  const [selectedTypeOfVisit, setSelectedTypeOfVisit] = useState<string>("");
  const [firstChoiceDate, setFirstChoiceDate] = useState<Date | undefined>(undefined);
  const [secondChoiceDate, setSecondChoiceDate] = useState<Date | undefined>(undefined);
  const [dayOfWeek, setDayOfWeek] = useState<string>("");
  const [surgeonProfile, setSurgeonProfile] = useState<{
    name: string;
    title: string;
    image: string;
    productCategory: string;
    siteDetails: string;
  } | null>(null);

  // Filter requests based on search
  const filteredRequests = requestsData.filter((request) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      request.surgeonName.toLowerCase().includes(searchLower) ||
      request.siteDetails.toLowerCase().includes(searchLower) ||
      request.product.toLowerCase().includes(searchLower) ||
      request.philosophy.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="bg-[#E8EEF3] h-screen flex flex-col overflow-hidden">
      {/* Header/Navbar */}
      <div className="bg-white h-[45px] relative shrink-0 w-full border-b border-[gainsboro]">
        <div className="box-border content-stretch flex flex-col gap-[10px] h-[45px] items-start pb-[8px] pt-[10px] px-[20px] relative w-full">
          <div className="h-[21px] relative shrink-0 w-full flex items-center gap-2">
            {/* Logo Section */}
            <div className="mt-[6px]"><Logo /></div>

            {/* Right side: Profile */}
            <div className="flex items-center gap-2 ml-auto">
              {/* Profile Dropdown */}
              <ProfileDropdown
                onViewProfile={() => setIsProfileModalOpen(true)}
                onLogout={onLogout}
                userRole="sales-rep"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-white overflow-hidden max-w-5xl mx-auto w-full">
        {/* Page Title and Toggle Buttons */}
        <div className="px-4 shrink-0">
          <div className="glass-card rounded-2xl py-2 px-4 border-b-2 border-[#005587] mt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
                <h2 className="font-bold text-[#140B42] text-base">
                  View Requests
                </h2>
              </div>
              <button 
                onClick={onNavigateToUpcomingVisitations}
                className="font-bold glossy-button text-white px-4 py-2.5 rounded-xl text-sm"
              >
                Upcoming Visitations
              </button>
            </div>
          </div>
        </div>

        {/* Filter Appointments - Collapsible */}
        <div className="px-4 py-[10px] shrink-0 bg-white">
          <Collapsible open={isFilterExpanded} onOpenChange={setIsFilterExpanded}>
            <CollapsibleTrigger className="w-full bg-white/90 backdrop-blur-sm border border-[#E5E7EB] rounded-xl px-4 py-3 flex items-center justify-between hover:shadow-md transition-all shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
                <span className="font-['Noto_Sans',_sans-serif] text-[#140B42] text-[14px] font-bold">
                  Filter Appointments
                </span>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-[#005587] transition-transform duration-200 ${
                  isFilterExpanded ? 'rotate-180' : ''
                }`}
              />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="w-full p-4">
                
                {/* Date Selection Section */}
                <div className="bg-white/40 backdrop-blur-sm rounded-xl mb-4 border border-white/50">
                  <div className="box-border content-stretch flex flex-col gap-3.5 items-start justify-start px-3 py-3 border-2 border-[#E5E7EB] rounded-xl bg-white/50 backdrop-blur-sm">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 w-full">
                      {/* Preferred Date - First Choice */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[#140B42] text-sm font-medium px-1">
                          Preferred Date of Visit (First choice)
                        </label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <div className="w-full justify-start text-left bg-white border border-gray-300 rounded-lg px-3 py-2.5 h-10 text-sm hover:bg-gray-50 cursor-pointer flex items-center gap-2">
                              <CalendarIcon className="w-4 h-4 text-gray-400" />
                              {firstChoiceDate ? (
                                <span className="text-[#303030] text-sm">
                                  {format(firstChoiceDate, "PPP")}
                                </span>
                              ) : (
                                <span className="text-gray-400 text-sm">
                                  Select date
                                </span>
                              )}
                            </div>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={firstChoiceDate}
                              onSelect={setFirstChoiceDate}
                              disabled={(date) => date < new Date()}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      {/* Preferred Date - Second Choice */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[#140B42] text-sm font-medium px-1">
                          Preferred Date of Visit (Second choice)
                        </label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <div className="w-full justify-start text-left bg-white border border-gray-300 rounded-lg px-3 py-2.5 h-10 text-sm hover:bg-gray-50 cursor-pointer flex items-center gap-2">
                              <CalendarIcon className="w-4 h-4 text-gray-400" />
                              {secondChoiceDate ? (
                                <span className="text-[#303030] text-sm">
                                  {format(secondChoiceDate, "PPP")}
                                </span>
                              ) : (
                                <span className="text-gray-400 text-sm">
                                  Select date
                                </span>
                              )}
                            </div>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={secondChoiceDate}
                              onSelect={setSecondChoiceDate}
                              disabled={(date) => date < new Date()}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    {/* Preferred Day of Week */}
                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="text-[#140B42] text-sm font-medium px-1">
                        Preferred Day of Week
                      </label>
                      <Select value={dayOfWeek} onValueChange={setDayOfWeek}>
                        <SelectTrigger className="w-full bg-white border border-gray-300 rounded-lg h-10 text-sm">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="monday">Monday</SelectItem>
                          <SelectItem value="tuesday">Tuesday</SelectItem>
                          <SelectItem value="wednesday">Wednesday</SelectItem>
                          <SelectItem value="thursday">Thursday</SelectItem>
                          <SelectItem value="friday">Friday</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Mandatory Note */}
                    <div className="w-full">
                      <p className="text-[#505050] text-[10px] font-['Noto_Sans:SemiBold',_sans-serif] px-1">
                        One of these three fields are mandatory
                      </p>
                    </div>
                  </div>
                </div>

                {/* OR Setting & Type of Visit - 2 Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {/* OR Settings */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#140B42] text-sm font-medium px-1">
                      OR Setting
                    </label>
                    <Select value={selectedOrSettings} onValueChange={setSelectedOrSettings}>
                      <SelectTrigger className="w-full bg-white border border-gray-300 rounded-lg h-10 text-sm">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asc">ASC</SelectItem>
                        <SelectItem value="hospital">Hospital</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Type of Visit */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#140B42] text-sm font-medium px-1">
                      Type of Visit*
                    </label>
                    <Select value={selectedTypeOfVisit} onValueChange={setSelectedTypeOfVisit}>
                      <SelectTrigger className="w-full bg-white border border-gray-300 rounded-lg h-10 text-sm">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="in-person">In Person</SelectItem>
                        <SelectItem value="virtual">Virtual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Product Fields Wrapper */}
                <div className="mb-4 border-2 border-[#D1D5DB]/60 rounded-xl p-3 bg-white/40 backdrop-blur-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Product Category */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[#140B42] text-sm font-medium px-1">
                        Product Category*
                      </label>
                      <Select value={selectedProductSegment} onValueChange={setSelectedProductSegment}>
                        <SelectTrigger className="w-full bg-white border border-gray-300 rounded-lg h-10 text-sm">
                          <SelectValue placeholder="Select" />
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
                    <div className="flex flex-col gap-1.5">
                      <label className={`text-sm font-medium px-1 ${!selectedProductSegment ? 'text-gray-400' : 'text-[#140B42]'}`}>
                        Product*
                      </label>
                      <Select value={selectedProduct} onValueChange={setSelectedProduct} disabled={!selectedProductSegment}>
                        <SelectTrigger className={`w-full border border-gray-300 rounded-lg h-10 text-sm ${!selectedProductSegment ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50'}`}>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="product-xy">Product XY</SelectItem>
                          <SelectItem value="vanguard">Vanguard</SelectItem>
                          <SelectItem value="nexgen">NexGen</SelectItem>
                          <SelectItem value="arcos">Arcos</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Philosophy and Search Button */}
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-end">
                    <div className="flex flex-col gap-1.5">
                      <label className={`text-sm font-medium px-1 ${!selectedProduct ? 'text-gray-400' : 'text-[#140B42]'}`}>
                        Philosophy
                      </label>
                      <Select value={selectedApproach} onValueChange={setSelectedApproach} disabled={!selectedProduct}>
                        <SelectTrigger className={`w-full border border-gray-300 rounded-lg h-10 text-sm ${!selectedProduct ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50'}`}>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="anterior">Anterior Supine</SelectItem>
                          <SelectItem value="direct-anterior-off">Direct Anterior - Off table</SelectItem>
                          <SelectItem value="direct-anterior-on">Direct Anterior - On table</SelectItem>
                          <SelectItem value="posterior">Posterior</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <button className="glossy-button text-white px-6 py-2.5 h-10 relative rounded-lg text-sm whitespace-nowrap">
                      Search
                    </button>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* View Requests Content */}
        <div className="flex-1 flex flex-col bg-[#f6f6f6] px-4 overflow-hidden">
          {/* Section Header */}
          <div className="py-1 my-2 flex items-center justify-start shrink-0">
            <h3 className="text-[#140B42] text-[14px] text-left py-1">
              Requests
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
                className="w-full bg-white border border-gray-300 rounded-lg pl-3 pr-10 py-2.5 text-sm placeholder:text-gray-400 text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#005587]"
              />
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 size-3 text-[#898989]" />
            </div>
          </div>

          {/* Requests List - Scrollable */}
          <div className="flex-1 overflow-y-auto pb-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {filteredRequests.length > 0 ? (
                filteredRequests.map((request) => (
                  <div
                    key={request.id}
                    className="bg-white rounded-[4px] p-3"
                  >
                    {/* Surgeon Header - Simple layout without background */}
                    <div className="flex gap-2.5 items-center justify-between mb-3">
                      <div 
                        className="flex-1 rounded-[4px] p-1 flex items-center gap-1 cursor-pointer hover:bg-[#f9f9f9] transition-colors"
                        onClick={() => setSurgeonProfile({
                          name: request.surgeonName,
                          title: "Orthopaedic Surgeon",
                          image: request.surgeonImage,
                          productCategory: request.productCategory,
                          siteDetails: request.siteDetails
                        })}
                      >
                        <div className="relative shrink-0 size-[40px]">
                          <img 
                            alt={request.surgeonName} 
                            className="block size-full rounded-full object-cover" 
                            src={request.surgeonImage}
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-center gap-1 min-w-0">
                          <p className="font-bold text-[#303030] text-[12px] truncate">
                            {request.surgeonName}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSurgeonProfile({
                          name: request.surgeonName,
                          title: "Orthopaedic Surgeon",
                          image: request.surgeonImage,
                          productCategory: request.productCategory,
                          siteDetails: request.siteDetails
                        })}
                        className="bg-[#140B42] box-border content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[8px] rounded-[4px] shrink-0 hover:bg-[#0D0830] transition-colors"
                      >
                        <p className="font-bold leading-[normal] text-white text-[12px] text-nowrap whitespace-pre">
                          View Profile
                        </p>
                      </button>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-[#ededed] opacity-30 my-2.5" />

                    {/* Details Grid */}
                    <div className="flex gap-4 justify-between">
                      {/* Left Column */}
                      <div className="flex-1 flex flex-col gap-2">
                        {/* Product Category */}
                        <div className="flex flex-col gap-0.5">
                          <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                            <Package className="size-3 text-[#140B42]" />
                            <p className="font-bold text-[#303030] text-[12px]">
                              Product Category
                            </p>
                          </div>
                          <div className="px-2 py-1">
                            <p className="font-normal text-[#303030] text-[12px]">
                              {request.productCategory}
                            </p>
                          </div>
                        </div>

                        {/* Philosophy */}
                        <div className="flex flex-col gap-0.5">
                          <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                            <Route className="size-3 text-[#140B42]" />
                            <p className="font-bold text-[#303030] text-[12px]">
                              Philosophy
                            </p>
                          </div>
                          <div className="px-2 py-1">
                            <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={request.philosophy}>
                              {request.philosophy}
                            </p>
                          </div>
                        </div>

                        {/* OR Settings */}
                        <div className="flex flex-col gap-0.5">
                          <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                            <Settings className="size-3 text-[#140B42]" />
                            <p className="font-bold text-[#303030] text-[12px]">
                              OR Settings
                            </p>
                          </div>
                          <div className="px-2 py-1">
                            <p className="font-normal text-[#303030] text-[12px]">
                              {request.orSettings}
                            </p>
                          </div>
                        </div>

                        {/* Event Date */}
                        <div className="flex flex-col gap-0.5">
                          <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                            <CalendarIcon className="size-3 text-[#140B42]" />
                            <p className="font-bold text-[#303030] text-[12px]">
                              Event Date
                            </p>
                          </div>
                          <div className="px-2 py-1">
                            <p className="font-normal text-[#303030] text-[12px]">
                              {request.eventDate}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Right Column */}
                      <div className="flex-1 flex flex-col gap-2">
                        {/* Product */}
                        <div className="flex flex-col gap-0.5">
                          <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                            <Tag className="size-3 text-[#140B42]" />
                            <p className="font-bold text-[#303030] text-[12px]">
                              Product
                            </p>
                          </div>
                          <div className="px-2 py-1">
                            <p className="font-normal text-[#303030] text-[12px]">
                              {request.product}
                            </p>
                          </div>
                        </div>

                        {/* Credentials Required */}
                        <div className="flex flex-col gap-0.5">
                          <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                            <FileText className="size-3 text-[#140B42]" />
                            <p className="font-bold text-[#303030] text-[12px]">
                              Credentials Required
                            </p>
                          </div>
                          <div className="px-2 py-1">
                            {request.credentialsRequired.length > 0 ? (
                              <ol className="font-normal text-[#303030] text-[12px] list-decimal" start={1}>
                                {request.credentialsRequired.map((doc, idx) => (
                                  <li key={idx} className="ms-[18px]">
                                    <span className="leading-[27px]">{doc}</span>
                                  </li>
                                ))}
                              </ol>
                            ) : (
                              <p className="font-normal text-[12px] text-[#969696]">
                                None
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Type of Visit */}
                        <div className="flex flex-col gap-0.5">
                          <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                            <Users className="size-3 text-[#140B42]" />
                            <p className="font-bold text-[#303030] text-[12px]">
                              Type of Visit
                            </p>
                          </div>
                          <div className="px-2 py-1">
                            <p className="font-normal text-[#303030] text-[12px]">
                              {request.typeOfVisit}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Site Details - Full Width */}
                    <div className="flex flex-col gap-0.5 mt-2">
                      <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                        <MapPin className="size-3 text-[#140B42]" />
                        <p className="font-bold text-[#303030] text-[12px]">
                          Site Details
                        </p>
                      </div>
                      <div className="px-2 py-1">
                        <p className="font-normal text-[#303030] text-[12px]">
                          {request.siteDetails}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-[#303030] text-[14px]">
                    No requests found.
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
      />

      {/* Surgeon Profile Modal */}
      {surgeonProfile && (
        <ProfileModal
          isOpen={!!surgeonProfile}
          onClose={() => setSurgeonProfile(null)}
          surgeon={surgeonProfile}
        />
      )}
    </div>
  );
}