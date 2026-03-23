import { useState } from "react";
import { Logo } from "./Logo";
import { ProfileDropdown } from "./ProfileDropdown";
import { ProfileModal } from "./ProfileModal";
import { Button } from "./ui/button";
import { Search, ChevronDown, ChevronUp, Package, Tag, Route, Building2, Calendar as CalendarIcon, Filter, MapPin, Briefcase, Hash, Settings, Users } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import svgPathsFilter from "../imports/svg-g8eyay0mav";
import svgPaths from "../imports/svg-wcsw6xd25q";
import imgEllipse33 from "figma:asset/83dd89e2bb4f460b0a74e450252a099e47047034.png";
import imgEllipse34 from "figma:asset/54aeaa2cb084e2a3016b26832d9a48d736267745.png";
import imgEllipse35 from "figma:asset/638c73b97f1e711bbaafb0aa76396e492fe8877b.png";
import imgEllipse36 from "figma:asset/6b5bcd6249b856dc96f8715572aeaa0085f7a5b7.png";
import imgEllipse37 from "figma:asset/f2018a110bcd378cf0af26535044e308bc28eefe.png";
import imgEllipse38 from "figma:asset/7d61685bca163abf8a0f073d899fec965c028bc8.png";
import imgEllipse39 from "figma:asset/da23ba2b03697ef0376c56f60167c52aac66972b.png";
import imgEllipse40 from "figma:asset/e060c877554adbe12d06b8878ea2f63e136718f1.png";

interface SalesRepAppointmentsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToViewRequests?: () => void;
}

// Sample appointments data
const appointmentsData = [
  {
    id: 1,
    hostName: "Marcus Thompson",
    hostImage: imgEllipse33,
    requestorName: "Kristin Watson",
    requestorImage: imgEllipse34,
    productCategory: "Knee",
    product: "Product XY",
    philosophy: "Personalized/Functional Alignment",
    agencyRefNumber: "AGREF2026874392",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "06/16/2026",
    eid: "E2026060301",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    dateOfSubmission: "06/01/2026",
  },
  {
    id: 2,
    hostName: "Michelle Chen",
    hostImage: imgEllipse35,
    requestorName: "Samuel Mitchell",
    requestorImage: imgEllipse36,
    productCategory: "Knee",
    product: "Product XY",
    philosophy: "Personalized/Functional Alignment",
    agencyRefNumber: "AGREF2026874393",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "07/06/2026",
    eid: "E2026060302",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    dateOfSubmission: "06/10/2026",
  },
  {
    id: 3,
    hostName: "Darrell Steward",
    hostImage: imgEllipse37,
    requestorName: "Annette Black",
    requestorImage: imgEllipse38,
    productCategory: "Knee",
    product: "Product XY",
    philosophy: "Personalized/Functional Alignment",
    agencyRefNumber: "AGREF2026874394",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "07/16/2026",
    eid: "E2026060303",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    dateOfSubmission: "06/22/2026",
  },
  {
    id: 4,
    hostName: "Jessica Martinez",
    hostImage: imgEllipse39,
    requestorName: "Diana Anderson",
    requestorImage: imgEllipse40,
    productCategory: "Knee",
    product: "Product XY",
    philosophy: "Personalized/Functional Alignment",
    agencyRefNumber: "AGREF2026874395",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "08/05/2026",
    eid: "E2026060304",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    dateOfSubmission: "07/08/2026",
  },
];

export default function SalesRepAppointments({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
  onNavigateToViewRequests,
}: SalesRepAppointmentsProps) {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [selectedProductSegment, setSelectedProductSegment] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [selectedApproach, setSelectedApproach] = useState<string>("");
  const [selectedEventDate, setSelectedEventDate] = useState<string>("");
  const [surgeonProfile, setSurgeonProfile] = useState<{ name: string; title: string; image: string; productCategory?: string; siteDetails?: string } | null>(null);

  // Filter appointments based on search
  const filteredAppointments = appointmentsData.filter((appointment) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      appointment.hostName.toLowerCase().includes(searchLower) ||
      appointment.requestorName.toLowerCase().includes(searchLower) ||
      appointment.siteDetails.toLowerCase().includes(searchLower) ||
      appointment.productCategory.toLowerCase().includes(searchLower) ||
      appointment.product.toLowerCase().includes(searchLower)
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
        {/* Page Title and Action Button */}
        <div className="px-4 shrink-0">
          <div className="glass-card rounded-2xl py-2 px-4 border-b-2 border-[#005587] mt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
                <h2 className="font-bold text-[#140B42] text-base">
                  Upcoming Visitations
                </h2>
              </div>
              <button 
                onClick={onNavigateToViewRequests}
                className="glossy-button text-white px-4 py-2.5 rounded-xl text-sm"
              >
                View Requests
              </button>
            </div>
          </div>
        </div>

        {/* Filter Appointments - Collapsible */}
        <div className="px-4 py-[10px] shrink-0">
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
              <div className="relative rounded-[4px]">
                <div aria-hidden="true" className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[4px] mt-2" />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                  {/* Product Category */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#140B42] text-sm font-medium px-1">
                      Product Category
                    </label>
                    <Select
                      value={selectedProductSegment}
                      onValueChange={setSelectedProductSegment}
                    >
                      <SelectTrigger className="w-full bg-white border border-gray-300 rounded-lg h-10 text-sm">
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
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#140B42] text-sm font-medium px-1">
                      Product
                    </label>
                    <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                      <SelectTrigger className="w-full bg-white border border-gray-300 rounded-lg h-10 text-sm">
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
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#140B42] text-sm font-medium px-1">
                      Philosophy
                    </label>
                    <Select value={selectedApproach} onValueChange={setSelectedApproach}>
                      <SelectTrigger className="w-full bg-white border border-gray-300 rounded-lg h-10 text-sm">
                        <SelectValue placeholder="Anterior" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="anterior">Anterior</SelectItem>
                        <SelectItem value="robotic-knee">
                          Robotic knee replacement
                        </SelectItem>
                        <SelectItem value="anterior-supine">
                          Anterior Supine Hip
                        </SelectItem>
                        <SelectItem value="traditional-knee">
                          Traditional Total Knee
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Event Date */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#140B42] text-sm font-medium px-1">
                      Event Date
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={selectedEventDate}
                        onChange={(e) => setSelectedEventDate(e.target.value)}
                        placeholder="09/17/2026"
                        className="w-full bg-white border border-gray-300 rounded-lg h-10 px-3 text-sm text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#005587]"
                      />
                      <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Search Button */}
                  <div className="lg:col-span-2 flex justify-end pt-2">
                    <button className="glossy-button text-white px-8 py-2.5 rounded-xl text-sm w-full lg:w-auto">
                      <div className="flex items-center justify-center gap-2">
                        <Search className="size-4" />
                        <span>Search</span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* Appointment List Section */}
        <div className="flex-1 flex flex-col bg-[#f6f6f6] px-4 overflow-hidden">
          {/* Section Header */}
          <div className="py-1 my-2 flex items-center justify-start shrink-0">
            <h3 className="text-[#140B42] text-[14px] text-left py-1">
              Appointment List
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

          {/* Appointments Cards - Scrollable Container */}
          <div className="flex-1 overflow-y-auto pb-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="bg-white rounded-[4px] p-3"
                  >
                    {/* Surgeons Header */}
                    <div className="flex gap-2.5 items-stretch mb-3">
                      {/* Requestor Surgeon */}
                      <div
                        className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-1 cursor-pointer hover:bg-[#dce5ec] transition-colors"
                        onClick={() => setSurgeonProfile({ name: appointment.requestorName, title: "Orthopaedic Surgeon", image: appointment.requestorImage, productCategory: appointment.productCategory, siteDetails: appointment.siteDetails })}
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
                      </div>

                      {/* Host Surgeon */}
                      <div
                        className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-1 cursor-pointer hover:bg-[#dce5ec] transition-colors"
                        onClick={() => setSurgeonProfile({ name: appointment.hostName, title: "Orthopaedic Surgeon", image: appointment.hostImage, productCategory: appointment.productCategory, siteDetails: appointment.siteDetails })}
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
                      </div>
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
                              {appointment.productCategory}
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
                            <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.philosophy}>
                              {appointment.philosophy}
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
                              {appointment.orSettings}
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
                              {appointment.eventDate}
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
                              {appointment.product}
                            </p>
                          </div>
                        </div>

                        {/* Agency Reference Number */}
                        <div className="flex flex-col gap-0.5">
                          <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                            <Hash className="size-3 text-[#140B42]" />
                            <p className="font-bold text-[#303030] text-[12px]">
                              Agency Reference Number
                            </p>
                          </div>
                          <div className="px-2 py-1">
                            <p className="font-normal text-[#303030] text-[12px]">
                              {appointment.agencyRefNumber}
                            </p>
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
                              {appointment.typeOfVisit}
                            </p>
                          </div>
                        </div>

                        {/* EID */}
                        <div className="flex flex-col gap-0.5">
                          <div className="bg-[#E8EEF3] inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                            <Briefcase className="size-3 text-[#140B42]" />
                            <p className="font-bold text-[#303030] text-[12px]">
                              EID
                            </p>
                          </div>
                          <div className="px-2 py-1">
                            <p className="font-normal text-[#303030] text-[12px]">
                              {appointment.eid}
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
                          {appointment.siteDetails}
                        </p>
                      </div>
                    </div>

                    {/* Date of Submission */}
                    <div className="border-t border-[#ededed] mt-2.5 pt-2 flex justify-end">
                      <p className="font-['Noto_Sans',_sans-serif] text-[#898989] text-[11px]">
                        Date of Submission: {appointment.dateOfSubmission}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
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