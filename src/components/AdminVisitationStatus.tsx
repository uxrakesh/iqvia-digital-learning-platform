import { useState } from "react";
import { Logo } from "./Logo";
import { ProfileDropdown } from "./ProfileDropdown";
import { ProfileModal } from "./ProfileModal";
import { Button } from "./ui/button";
import { Search, ChevronDown, ChevronUp, Package, Tag, Route, Building2, Calendar as CalendarIcon, Hash, XCircle, Filter, X, Eye, AlertCircle, Link as LinkIcon, User, TriangleAlert, Settings, Pencil, ClipboardList, CheckCircle } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { format } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import imgEllipse33 from "figma:asset/b88464f63f7aa2c402ece2d88bfdbc5a5a60ad21.png";
import imgEllipse34 from "figma:asset/d7fa50d8e08ff972ae17d03966973dcdb814dae4.png";
import imgEllipse35 from "figma:asset/53a91290b3de02f2afa40e0c7f9b9b1e2a2638e6.png";
import imgEllipse36 from "figma:asset/f43a42d24bddc7a8b831ff178737526e0c20f783.png";
import imgEllipse37 from "figma:asset/587b220d2678ae34cc27867abcf31e1034ec6152.png";
import imgEllipse38 from "figma:asset/89e783e98749ccaa1255b5e93108f1f9395ef82e.png";

interface AdminVisitationStatusProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToVisitations?: () => void;
  onNavigateToProfileManagement?: () => void;
  onNavigateToHsAvailability?: () => void;
  onNavigateToEventReports?: () => void;
  onNavigateToSiteDetails?: () => void;
}

type StatusFilter = "pending" | "approved-travel-pending" | "approved-travel-booked" | "rejected" | "cancelled" | "completed";

const mockRejectedAppointments = [
  {
    id: 1,
    hostName: "Leslie Alexander",
    hostImage: imgEllipse33,
    requestorName: "Ralph Edwards",
    requestorImage: imgEllipse34,
    eventDate: "06/05/2026",
    productCategory: "Hip Systems",
    product: "KR - Heritage Hip Solutions",
    philosophy: "Anterior Direct – Table-Mounted",
    orSettings: "Hospital",
    typeOfVisit: "Virtual",
    eid: "12473",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    rejectionReason: "Schedule conflict",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Sarah Mitchell", role: "Orthopaedic Surgeon", email: "sarah.mitchell@example.com" },
      { name: "Dr. James Chen", role: "Resident", email: "james.chen@example.com" },
    ],
  },
  {
    id: 2,
    hostName: "Jenny Wilson",
    hostImage: imgEllipse35,
    requestorName: "Ronald Richards",
    requestorImage: imgEllipse36,
    eventDate: "06/11/2026",
    productCategory: "Hip Systems",
    product: "KR - Heritage Hip Solutions",
    philosophy: "Anterior Direct – Table-Mounted",
    orSettings: "Hospital",
    typeOfVisit: "Virtual",
    eid: "12473",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    rejectionReason: "Insufficient credentials",
    hasAdditionalAttendees: false,
    additionalAttendees: [],
  },
  {
    id: 3,
    hostName: "Cody Fisher",
    hostImage: imgEllipse37,
    requestorName: "Arlene McCoy",
    requestorImage: imgEllipse38,
    eventDate: "06/17/2026",
    productCategory: "Hip Systems",
    product: "KR - Heritage Hip Solutions",
    philosophy: "Anterior Direct – Table-Mounted",
    orSettings: "Hospital",
    typeOfVisit: "Virtual",
    eid: "12473",
    siteDetails: "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    rejectionReason: "Facility unavailable",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Emily Watson", role: "Fellow", email: "emily.watson@example.com" },
    ],
  },
];

const mockCancelledAppointments = [
  {
    id: 301,
    hostName: "Floyd Miles",
    hostImage: imgEllipse38,
    requestorName: "Jane Cooper",
    requestorImage: imgEllipse37,
    productCategory: "Knee Systems",
    product: "Signature - The Customized Knee Platform",
    philosophy: "Gap Balancing",
    orSettings: "Hospital",
    typeOfVisit: "Virtual",
    eventDate: "07/09/2026",
    eid: "E2026031001",
    cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
    salesRep: "IqviaSales Binoy",
    siteDetails: "Iqvia UNITYPOINT HEALTH - MERITER, MADISON",
    cancellationReason: "Surgeon requested cancellation due to scheduling conflict with another conference.",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Sarah Mitchell", role: "Orthopaedic Surgeon", email: "sarah.mitchell@example.com" },
      { name: "Dr. James Chen", role: "Resident", email: "james.chen@example.com" },
    ],
  },
  {
    id: 302,
    hostName: "Devon Lane",
    hostImage: imgEllipse36,
    requestorName: "Kathryn Murphy",
    requestorImage: imgEllipse35,
    productCategory: "Knee Systems",
    product: "Signature - The Customized Knee Platform",
    philosophy: "Gap Balancing",
    orSettings: "Hospital",
    typeOfVisit: "Virtual",
    eventDate: "07/15/2026",
    eid: "E2026031002",
    cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
    salesRep: "IqviaSales Binoy",
    siteDetails: "Iqvia UNITYPOINT HEALTH - MERITER, MADISON",
    cancellationReason: "Event venue no longer available for the scheduled date.",
    hasAdditionalAttendees: false,
    additionalAttendees: [],
  },
  {
    id: 303,
    hostName: "Albert Flores",
    hostImage: imgEllipse34,
    requestorName: "Bessie Cooper",
    requestorImage: imgEllipse33,
    productCategory: "Knee Systems",
    product: "Signature - The Customized Knee Platform",
    philosophy: "Gap Balancing",
    orSettings: "Hospital",
    typeOfVisit: "Virtual",
    eventDate: "07/21/2026",
    eid: "E2026031003",
    cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
    salesRep: "IqviaSales Binoy",
    siteDetails: "Iqvia UNITYPOINT HEALTH - MERITER, MADISON",
    cancellationReason: "Host surgeon is on leave during the proposed visit period.",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Emily Watson", role: "Fellow", email: "emily.watson@example.com" },
    ],
  },
];

const mockCompletedAppointments = [
  {
    id: 401,
    hostName: "Darrell Steward",
    hostImage: imgEllipse36,
    requestorName: "Darlene Robertson",
    requestorImage: imgEllipse35,
    productCategory: "Hip Systems",
    product: "Zenith XX",
    philosophy: "Anterior Direct – Free-Standing",
    agencyRefNumber: "A2026270101",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "08/06/2026",
    eid: "E2027022701",
    cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
    salesRep: "IqviaSales BinoyAntoy",
    siteDetails: "Iqvia AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    completionNotes: "Event completed successfully. All participants attended and the surgical observation went as planned. Positive feedback received from both the requestor and host surgeon.",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Sarah Mitchell", role: "Orthopaedic Surgeon", email: "sarah.mitchell@example.com" },
      { name: "Dr. James Chen", role: "Resident", email: "james.chen@example.com" },
    ],
  },
  {
    id: 402,
    hostName: "Kristin Watson",
    hostImage: imgEllipse37,
    requestorName: "Annette Black",
    requestorImage: imgEllipse38,
    productCategory: "Hip Systems",
    product: "Zenith XX",
    philosophy: "Anterior Direct – Free-Standing",
    agencyRefNumber: "A2026270102",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "08/12/2026",
    eid: "E2027022702",
    cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
    salesRep: "IqviaSales BinoyAntoy",
    siteDetails: "Iqvia AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    completionNotes: "Visitation concluded with excellent outcomes. The host demonstrated the procedure effectively and the visiting surgeon gained valuable hands-on experience.",
    hasAdditionalAttendees: false,
    additionalAttendees: [],
  },
  {
    id: 403,
    hostName: "Marvin McKinney",
    hostImage: imgEllipse34,
    requestorName: "Dianne Russell",
    requestorImage: imgEllipse33,
    productCategory: "Hip Systems",
    product: "Zenith XX",
    philosophy: "Anterior Direct – Free-Standing",
    agencyRefNumber: "A2026270103",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "08/17/2026",
    eid: "E2027022703",
    cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
    salesRep: "IqviaSales BinoyAntoy",
    siteDetails: "Iqvia AURORA BAYCARE MEDICAL CTR, GREEN BAY",
    completionNotes: "Event wrapped up on schedule. Both surgeons expressed interest in future collaboration opportunities. Follow-up meeting recommended within 30 days.",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Emily Watson", role: "Fellow", email: "emily.watson@example.com" },
    ],
  },
];

const mockApprovedTravelPendingAppointments = [
  {
    id: 101,
    hostName: "Kristin Watson",
    hostImage: imgEllipse35,
    requestorName: "Theresa Webb",
    requestorImage: imgEllipse36,
    productCategory: "Hip Systems",
    product: "Zenith XX",
    philosophy: "Anterior Direct Revision – Free-Standing",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "06/25/2026",
    eid: "E2026030601",
    cventUrl: "https://events.cvent.com/dummy-event-2026",
    salesRep: "Marcus Johnson",
    siteDetails: "UNITYPOINT HEALTH - MERITER, MADISON",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Sarah Chen", role: "Observing Surgeon", email: "sarah.chen@example.com" },
      { name: "Dr. James Park", role: "Fellow", email: "james.park@example.com" },
    ],
  },
  {
    id: 102,
    hostName: "Robert Fox",
    hostImage: imgEllipse37,
    requestorName: "Savannah Nguyen",
    requestorImage: imgEllipse38,
    productCategory: "Hip Systems",
    product: "Zenith XX",
    philosophy: "Anterior Direct Revision – Free-Standing",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "07/01/2026",
    eid: "E2026030602",
    cventUrl: "https://events.cvent.com/dummy-event-2026-b",
    salesRep: "Lisa Thompson",
    siteDetails: "UNITYPOINT HEALTH - MERITER, MADISON",
    hasAdditionalAttendees: false,
    additionalAttendees: [],
  },
  {
    id: 103,
    hostName: "Brooklyn Simmons",
    hostImage: imgEllipse34,
    requestorName: "Cameron Williamson",
    requestorImage: imgEllipse33,
    productCategory: "Hip Systems",
    product: "Zenith XX",
    philosophy: "Anterior Direct Revision – Free-Standing",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "07/07/2026",
    eid: "E2026030603",
    cventUrl: "https://events.cvent.com/dummy-event-2026-c",
    salesRep: "David Kim",
    siteDetails: "UNITYPOINT HEALTH - MERITER, MADISON",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Emily Rodriguez", role: "Resident", email: "emily.rodriguez@example.com" },
    ],
  },
];

const mockApprovedTravelBookedAppointments = [
  {
    id: 201,
    hostName: "Jacob Jones",
    hostImage: imgEllipse33,
    requestorName: "Eleanor Pena",
    requestorImage: imgEllipse34,
    productCategory: "Hip Systems",
    product: "KR - Heritage Hip Solutions",
    philosophy: "Anterior Direct – Table-Mounted",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "06/30/2026",
    eid: "E2026031501",
    cventUrl: "https://events.cvent.com/booked-event-2026-a",
    salesRep: "Marcus Johnson",
    siteDetails: "UNITYPOINT HEALTH - MERITER, MADISON",
    agencyRefNumber: "AGN-2026-04781",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Sarah Chen", role: "Observing Surgeon", email: "sarah.chen@example.com" },
    ],
  },
  {
    id: 202,
    hostName: "Jerome Bell",
    hostImage: imgEllipse35,
    requestorName: "Courtney Henry",
    requestorImage: imgEllipse36,
    productCategory: "Hip Systems",
    product: "KR - Heritage Hip Solutions",
    philosophy: "Anterior Direct – Table-Mounted",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "07/10/2026",
    eid: "E2026032201",
    cventUrl: "https://events.cvent.com/booked-event-2026-b",
    salesRep: "Lisa Thompson",
    siteDetails: "UNITYPOINT HEALTH - MERITER, MADISON",
    agencyRefNumber: "AGN-2026-04782",
    hasAdditionalAttendees: false,
    additionalAttendees: [],
  },
  {
    id: 203,
    hostName: "Guy Hawkins",
    hostImage: imgEllipse37,
    requestorName: "Esther Howard",
    requestorImage: imgEllipse38,
    productCategory: "Hip Systems",
    product: "KR - Heritage Hip Solutions",
    philosophy: "Anterior Direct – Table-Mounted",
    orSettings: "Hospital",
    typeOfVisit: "In Person",
    eventDate: "07/17/2026",
    eid: "E2026050101",
    cventUrl: "https://events.cvent.com/booked-event-2026-c",
    salesRep: "David Kim",
    siteDetails: "UNITYPOINT HEALTH - MERITER, MADISON",
    agencyRefNumber: "AGN-2026-04783",
    hasAdditionalAttendees: true,
    additionalAttendees: [
      { name: "Dr. Emily Rodriguez", role: "Resident", email: "emily.rodriguez@example.com" },
      { name: "Dr. James Park", role: "Fellow", email: "james.park@example.com" },
    ],
  },
];

const statusLabels: Record<StatusFilter, string> = {
  "pending": "Pending",
  "approved-travel-pending": "Approved - Travel Pending",
  "approved-travel-booked": "Approved - Travel Booked",
  "rejected": "Rejected",
  "cancelled": "Cancelled",
  "completed": "Completed",
};

export default function AdminVisitationStatus({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
  onNavigateToVisitations,
  onNavigateToProfileManagement,
  onNavigateToHsAvailability,
  onNavigateToEventReports,
  onNavigateToSiteDetails,
}: AdminVisitationStatusProps) {
  const [selectedDropdown, setSelectedDropdown] = useState("Visitation Status");
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("rejected");
  const [pendingStatusFilter, setPendingStatusFilter] = useState<StatusFilter>("rejected");
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [productSegment, setProductSegment] = useState("all");
  const [product, setProduct] = useState("all");
  const [approach, setApproach] = useState("all");
  const [date, setDate] = useState<Date>();
  const [rejectionReasonModal, setRejectionReasonModal] = useState<{
    isOpen: boolean;
    requestorName: string;
    requestorImage: string;
    hostName: string;
    hostImage: string;
    eventDate: string;
    eventId: string;
    reason: string;
  } | null>(null);
  const [attendeeModal, setAttendeeModal] = useState<{
    isOpen: boolean;
    attendees: { name: string; role: string; email: string }[];
    surgeonName: string;
  } | null>(null);
  const [cancelModal, setCancelModal] = useState<{
    isOpen: boolean;
    appointmentId: number;
    eid: string;
  } | null>(null);
  const [cancelComment, setCancelComment] = useState("");
  const [manageModal, setManageModal] = useState<{
    isOpen: boolean;
    appointmentId: number;
    eid: string;
    cventUrl: string;
    salesRep: string;
  } | null>(null);
  const [manageForm, setManageForm] = useState({
    agencyRefNumber: "",
    cventUrl: "",
    assignedSalesRep: "",
  });
  const [editingCventUrl, setEditingCventUrl] = useState(false);
  const [editingSalesRep, setEditingSalesRep] = useState(false);
  const [cancellationDetailsModal, setCancellationDetailsModal] = useState<{
    isOpen: boolean;
    requestorName: string;
    requestorImage: string;
    hostName: string;
    hostImage: string;
    eventDate: string;
    eid: string;
    reason: string;
  } | null>(null);
  const [completionDetailsModal, setCompletionDetailsModal] = useState<{
    isOpen: boolean;
    requestorName: string;
    requestorImage: string;
    hostName: string;
    hostImage: string;
    eventDate: string;
    eid: string;
    agencyRefNumber: string;
    notes: string;
  } | null>(null);

  const filteredRejectedAppointments = mockRejectedAppointments.filter((appointment) =>
    appointment.hostName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.requestorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.eid.includes(searchQuery)
  );

  const filteredApprovedTravelPending = mockApprovedTravelPendingAppointments.filter((appointment) =>
    appointment.hostName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.requestorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.eid.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredApprovedTravelBooked = mockApprovedTravelBookedAppointments.filter((appointment) =>
    appointment.hostName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.requestorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.eid.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCancelledAppointments = mockCancelledAppointments.filter((appointment) =>
    appointment.hostName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.requestorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.eid.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCompletedAppointments = mockCompletedAppointments.filter((appointment) =>
    appointment.hostName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.requestorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    appointment.eid.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderApprovedTravelPendingCards = () => {
    if (filteredApprovedTravelPending.length === 0) {
      return (
        <div className="text-center py-12 col-span-full">
          <p className="text-[#303030] text-[14px]">
            No approved (travel pending) appointments found.
          </p>
        </div>
      );
    }

    return filteredApprovedTravelPending.map((appointment) => (
      <div
        key={appointment.id}
        className="bg-white rounded-[4px] p-3 shadow-[0px_0px_10px_0px_rgba(0,0,0,0.13)]"
      >
        {/* Surgeons Header */}
        <div className="flex gap-2.5 items-stretch mb-3">
          {/* Requestor Surgeon */}
          <div
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Package className="size-3 text-[#262626]" />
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

            {/* Product */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Tag className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Product
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.product}>
                  {appointment.product}
                </p>
              </div>
            </div>

            {/* Philosophy */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="h-[11.492px] w-[8.044px]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 9 12"
                  >
                    <path
                      d="M2.298 11.492L1.522 8.87701C1.05829 8.50803 0.680815 8.04217 0.415999 7.51202C0.137794 6.96481 -0.0052082 6.35886 -0.00100874 5.745C-0.0052082 5.13114 0.137794 4.52524 0.415999 3.97803C0.680788 3.44787 1.05827 2.98194 1.522 2.61298L2.3 0H5.748L6.524 2.61499C6.98773 2.98396 7.36521 3.44982 7.63 3.97998C7.90821 4.52719 8.05119 5.13315 8.047 5.74701C8.05119 6.36087 7.90821 6.96676 7.63 7.51398C7.36519 8.04412 6.98771 8.51004 6.524 8.87903L5.748 11.494L2.298 11.492ZM4.022 8.61902C4.40028 8.62532 4.77583 8.55402 5.12549 8.40955C5.47515 8.26507 5.79148 8.05046 6.05499 7.77899C6.32646 7.51548 6.54106 7.19915 6.68553 6.84949C6.83 6.49983 6.9013 6.12425 6.895 5.74597C6.9013 5.36769 6.83 4.99218 6.68553 4.64252C6.54106 4.29286 6.32646 3.97652 6.05499 3.71301C5.79148 3.44154 5.47515 3.22693 5.12549 3.08246C4.77583 2.93799 4.40028 2.86669 4.022 2.87299C3.64372 2.86669 3.26816 2.93799 2.9185 3.08246C2.56884 3.22693 2.2525 3.44154 1.989 3.71301C1.71752 3.97652 1.50293 4.29286 1.35846 4.64252C1.21399 4.99218 1.1427 5.36769 1.149 5.74597C1.1427 6.12425 1.21399 6.49983 1.35846 6.84949C1.50293 7.19915 1.71752 7.51548 1.989 7.77899C2.2525 8.05046 2.56884 8.26507 2.9185 8.40955C3.26816 8.55402 3.64372 8.62532 4.022 8.61902ZM2.92999 1.867C3.12132 1.819 3.30567 1.78068 3.483 1.75201C3.66122 1.72319 3.84147 1.70878 4.022 1.70898C4.20253 1.70878 4.38279 1.72319 4.561 1.75201C4.73834 1.78068 4.92266 1.819 5.114 1.867L4.884 1.14899H3.16L2.92999 1.867ZM3.16 10.342H4.884L5.114 9.62402C4.93178 9.67012 4.74717 9.70614 4.561 9.73199C4.38235 9.75606 4.20227 9.7681 4.022 9.76801C3.84173 9.7681 3.66166 9.75606 3.483 9.73199C3.29683 9.70614 3.11221 9.67012 2.92999 9.62402L3.16 10.342Z"
                      fill="#262626"
                    />
                  </svg>
                </div>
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
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Building2 className="size-3 text-[#262626]" />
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

            {/* Type of Visit */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Route className="size-3 text-[#262626]" />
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
          </div>

          {/* Right Column */}
          <div className="flex-1 flex flex-col gap-2">
            {/* Event Date */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <CalendarIcon className="size-3 text-[#262626]" />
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

            {/* EID */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Hash className="size-3 text-[#262626]" />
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

            {/* Cvent URL */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <LinkIcon className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Cvent URL
                </p>
              </div>
              <div className="px-2 py-1">
                <a
                  href={appointment.cventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#005587] text-[12px] underline block truncate max-w-[180px]"
                  title={appointment.cventUrl}
                >
                  {appointment.cventUrl}
                </a>
              </div>
            </div>

            {/* Sales Rep */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <User className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Sales Rep
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.salesRep}>
                  {appointment.salesRep}
                </p>
              </div>
            </div>

            {/* Site Details */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="size-2.5">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                    <path d="M8.33333 4.16667C8.33333 6.66667 5 9.16667 5 9.16667C5 9.16667 1.66667 6.66667 1.66667 4.16667C1.66667 3.28261 2.01786 2.43477 2.64298 1.80964C3.2681 1.18452 4.11594 0.833333 5 0.833333C5.88405 0.833333 6.7319 1.18452 7.35702 1.80964C7.98214 2.43477 8.33333 3.28261 8.33333 4.16667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                    <path d="M5 5.41667C5.69036 5.41667 6.25 4.85702 6.25 4.16667C6.25 3.47631 5.69036 2.91667 5 2.91667C4.30964 2.91667 3.75 3.47631 3.75 4.16667C3.75 4.85702 4.30964 5.41667 5 5.41667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                  </svg>
                </div>
                <p className="font-bold text-[#303030] text-[12px]">
                  Site Details
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.siteDetails}>
                  {appointment.siteDetails}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="border-t border-[#ededed] opacity-30 my-2.5" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Additional Attendees Pill */}
          {appointment.hasAdditionalAttendees ? (
            <button
              onClick={() =>
                setAttendeeModal({
                  isOpen: true,
                  attendees: appointment.additionalAttendees,
                  surgeonName: appointment.requestorName,
                })
              }
              className="inline-flex items-center gap-2 bg-[#f6f6f6] border border-[#ededed] rounded-full px-4 py-2 hover:bg-[#eeeeee] transition-colors cursor-pointer"
            >
              <AlertCircle className="size-4 text-red-500" />
              <span className="text-[#303030] text-[13px]">This event has additional attendees</span>
              <Eye className="size-4 text-red-500" />
            </button>
          ) : <div className="hidden min-[610px]:block" />}
          
          <div className="flex items-center gap-2 w-full min-[610px]:w-auto justify-end">
            <Button
              onClick={() => {
                setCancelComment("");
                setCancelModal({ isOpen: true, appointmentId: appointment.id, eid: appointment.eid });
              }}
              className="bg-white hover:bg-gray-50 text-[#140B42] border border-[#d6d6dc] rounded-[4px] px-3 py-1.5 h-auto text-[12px] font-['Noto_Sans:Bold',_sans-serif] font-bold"
            >
              Cancel Event
            </Button>
            <Button
              onClick={() => {
                setManageForm({ agencyRefNumber: "", cventUrl: appointment.cventUrl, assignedSalesRep: `${appointment.salesRep} (${appointment.salesRep.toLowerCase().replace(/\s+/g, '.')}@iqvia.com)` });
                setEditingCventUrl(false);
                setEditingSalesRep(false);
                setManageModal({ isOpen: true, appointmentId: appointment.id, eid: appointment.eid, cventUrl: appointment.cventUrl, salesRep: appointment.salesRep });
              }}
              className="bg-[#140B42] hover:bg-[#0D0830] text-white rounded-[4px] px-3 py-1.5 h-auto text-[12px] font-['Noto_Sans:Bold',_sans-serif] font-bold"
            >
              Manage Event Details
            </Button>
          </div>
        </div>
      </div>
    ));
  };

  const renderApprovedTravelBookedCards = () => {
    if (filteredApprovedTravelBooked.length === 0) {
      return (
        <div className="text-center py-12 col-span-full">
          <p className="text-[#303030] text-[14px]">
            No approved (travel booked) appointments found.
          </p>
        </div>
      );
    }

    return filteredApprovedTravelBooked.map((appointment) => (
      <div
        key={appointment.id}
        className="bg-white rounded-[4px] p-3 shadow-[0px_0px_10px_0px_rgba(0,0,0,0.13)]"
      >
        {/* Surgeons Header */}
        <div className="flex gap-2.5 items-stretch mb-3">
          {/* Requestor Surgeon */}
          <div
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Package className="size-3 text-[#262626]" />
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

            {/* Product */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Tag className="size-3 text-[#262626]" />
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

            {/* Philosophy */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="h-[11.492px] w-[8.044px]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 9 12"
                  >
                    <path
                      d="M2.298 11.492L1.522 8.87701C1.05829 8.50803 0.680815 8.04217 0.415999 7.51202C0.137794 6.96481 -0.0052082 6.35886 -0.00100874 5.745C-0.0052082 5.13114 0.137794 4.52524 0.415999 3.97803C0.680788 3.44787 1.05827 2.98194 1.522 2.61298L2.3 0H5.748L6.524 2.61499C6.98773 2.98396 7.36521 3.44982 7.63 3.97998C7.90821 4.52719 8.05119 5.13315 8.047 5.74701C8.05119 6.36087 7.90821 6.96676 7.63 7.51398C7.36519 8.04412 6.98771 8.51004 6.524 8.87903L5.748 11.494L2.298 11.492ZM4.022 8.61902C4.40028 8.62532 4.77583 8.55402 5.12549 8.40955C5.47515 8.26507 5.79148 8.05046 6.05499 7.77899C6.32646 7.51548 6.54106 7.19915 6.68553 6.84949C6.83 6.49983 6.9013 6.12425 6.895 5.74597C6.9013 5.36769 6.83 4.99218 6.68553 4.64252C6.54106 4.29286 6.32646 3.97652 6.05499 3.71301C5.79148 3.44154 5.47515 3.22693 5.12549 3.08246C4.77583 2.93799 4.40028 2.86669 4.022 2.87299C3.64372 2.86669 3.26816 2.93799 2.9185 3.08246C2.56884 3.22693 2.2525 3.44154 1.989 3.71301C1.71752 3.97652 1.50293 4.29286 1.35846 4.64252C1.21399 4.99218 1.1427 5.36769 1.149 5.74597C1.1427 6.12425 1.21399 6.49983 1.35846 6.84949C1.50293 7.19915 1.71752 7.51548 1.989 7.77899C2.2525 8.05046 2.56884 8.26507 2.9185 8.40955C3.26816 8.55402 3.64372 8.62532 4.022 8.61902ZM2.92999 1.867C3.12132 1.819 3.30567 1.78068 3.483 1.75201C3.66122 1.72319 3.84147 1.70878 4.022 1.70898C4.20253 1.70878 4.38279 1.72319 4.561 1.75201C4.73834 1.78068 4.92266 1.819 5.114 1.867L4.884 1.14899H3.16L2.92999 1.867ZM3.16 10.342H4.884L5.114 9.62402C4.93178 9.67012 4.74717 9.70614 4.561 9.73199C4.38235 9.75606 4.20227 9.7681 4.022 9.76801C3.84173 9.7681 3.66166 9.75606 3.483 9.73199C3.29683 9.70614 3.11221 9.67012 2.92999 9.62402L3.16 10.342Z"
                      fill="#262626"
                    />
                  </svg>
                </div>
                <p className="font-bold text-[#303030] text-[12px]">
                  Philosophy
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate" title={appointment.philosophy}>
                  {appointment.philosophy}
                </p>
              </div>
            </div>

            {/* OR Settings */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Building2 className="size-3 text-[#262626]" />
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

            {/* Type of Visit */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Route className="size-3 text-[#262626]" />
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
          </div>

          {/* Right Column */}
          <div className="flex-1 flex flex-col gap-2">
            {/* Event Date */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <CalendarIcon className="size-3 text-[#262626]" />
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

            {/* EID */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Hash className="size-3 text-[#262626]" />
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

            {/* Agency Reference Number */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <ClipboardList className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Agency Ref #
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px]">
                  {appointment.agencyRefNumber}
                </p>
              </div>
            </div>

            {/* Cvent URL */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <LinkIcon className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Cvent URL
                </p>
              </div>
              <div className="px-2 py-1 min-w-0">
                <a
                  href={appointment.cventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#005587] text-[12px] underline block truncate max-w-[180px]"
                  title={appointment.cventUrl}
                >
                  {appointment.cventUrl}
                </a>
              </div>
            </div>

            {/* Sales Rep */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <User className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Sales Rep
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px]">
                  {appointment.salesRep}
                </p>
              </div>
            </div>

            {/* Site Details */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="size-2.5">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                    <path d="M8.33333 4.16667C8.33333 6.66667 5 9.16667 5 9.16667C5 9.16667 1.66667 6.66667 1.66667 4.16667C1.66667 3.28261 2.01786 2.43477 2.64298 1.80964C3.2681 1.18452 4.11594 0.833333 5 0.833333C5.88405 0.833333 6.7319 1.18452 7.35702 1.80964C7.98214 2.43477 8.33333 3.28261 8.33333 4.16667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                    <path d="M5 5.41667C5.69036 5.41667 6.25 4.85702 6.25 4.16667C6.25 3.47631 5.69036 2.91667 5 2.91667C4.30964 2.91667 3.75 3.47631 3.75 4.16667C3.75 4.85702 4.30964 5.41667 5 5.41667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                  </svg>
                </div>
                <p className="font-bold text-[#303030] text-[12px]">
                  Site Details
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.siteDetails}>
                  {appointment.siteDetails}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="border-t border-[#ededed] opacity-30 my-2.5" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Additional Attendees Pill */}
          {appointment.hasAdditionalAttendees ? (
            <button
              onClick={() =>
                setAttendeeModal({
                  isOpen: true,
                  attendees: appointment.additionalAttendees,
                  surgeonName: appointment.requestorName,
                })
              }
              className="inline-flex items-center gap-2 bg-[#f6f6f6] border border-[#ededed] rounded-full px-4 py-2 hover:bg-[#eeeeee] transition-colors cursor-pointer"
            >
              <AlertCircle className="size-4 text-red-500" />
              <span className="text-[#303030] text-[13px]">This event has additional attendees</span>
              <Eye className="size-4 text-red-500" />
            </button>
          ) : <div className="hidden min-[610px]:block" />}
          
          <div className="flex items-center gap-2 w-full justify-end">
            <Button
              onClick={() => {
                setManageForm({ agencyRefNumber: appointment.agencyRefNumber, cventUrl: appointment.cventUrl, assignedSalesRep: `${appointment.salesRep} (${appointment.salesRep.toLowerCase().replace(/\s+/g, '.')}@iqvia.com)` });
                setEditingCventUrl(false);
                setEditingSalesRep(false);
                setManageModal({ isOpen: true, appointmentId: appointment.id, eid: appointment.eid, cventUrl: appointment.cventUrl, salesRep: appointment.salesRep });
              }}
              className="bg-white hover:bg-gray-50 text-[#140B42] border border-[#d6d6dc] rounded-[4px] px-3 py-1.5 h-auto text-[12px] font-['Noto_Sans:Bold',_sans-serif] font-bold"
            >
              Manage Event
            </Button>
            <Button
              disabled
              className="bg-[#140B42] hover:bg-[#0D0830] text-white rounded-[4px] px-3 py-1.5 h-auto text-[12px] font-['Noto_Sans:Bold',_sans-serif] font-bold opacity-50 cursor-not-allowed"
            >
              <CheckCircle className="size-3.5 mr-1" />
              Complete Event
            </Button>
          </div>
        </div>
      </div>
    ));
  };

  const renderRejectedCards = () => {
    if (filteredRejectedAppointments.length === 0) {
      return (
        <div className="text-center py-12 col-span-full">
          <p className="text-[#303030] text-[14px]">
            No rejected appointments found.
          </p>
        </div>
      );
    }

    return filteredRejectedAppointments.map((appointment) => (
      <div
        key={appointment.id}
        className="bg-white rounded-[4px] p-3 shadow-[0px_0px_10px_0px_rgba(0,0,0,0.13)]"
      >
        {/* Surgeons Header */}
        <div className="flex gap-2.5 items-stretch mb-3">
          {/* Requestor Surgeon */}
          <div
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Package className="size-3 text-[#262626]" />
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

            {/* Product */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Tag className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Product
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.product}>
                  {appointment.product}
                </p>
              </div>
            </div>

            {/* Philosophy */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="h-[11.492px] w-[8.044px]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 9 12"
                  >
                    <path
                      d="M2.298 11.492L1.522 8.87701C1.05829 8.50803 0.680815 8.04217 0.415999 7.51202C0.137794 6.96481 -0.0052082 6.35886 -0.00100874 5.745C-0.0052082 5.13114 0.137794 4.52524 0.415999 3.97803C0.680788 3.44787 1.05827 2.98194 1.522 2.61298L2.3 0H5.748L6.524 2.61499C6.98773 2.98396 7.36521 3.44982 7.63 3.97998C7.90821 4.52719 8.05119 5.13315 8.047 5.74701C8.05119 6.36087 7.90821 6.96676 7.63 7.51398C7.36519 8.04412 6.98771 8.51004 6.524 8.87903L5.748 11.494L2.298 11.492ZM4.022 8.61902C4.40028 8.62532 4.77583 8.55402 5.12549 8.40955C5.47515 8.26507 5.79148 8.05046 6.05499 7.77899C6.32646 7.51548 6.54106 7.19915 6.68553 6.84949C6.83 6.49983 6.9013 6.12425 6.895 5.74597C6.9013 5.36769 6.83 4.99218 6.68553 4.64252C6.54106 4.29286 6.32646 3.97652 6.05499 3.71301C5.79148 3.44154 5.47515 3.22693 5.12549 3.08246C4.77583 2.93799 4.40028 2.86669 4.022 2.87299C3.64372 2.86669 3.26816 2.93799 2.9185 3.08246C2.56884 3.22693 2.2525 3.44154 1.989 3.71301C1.71752 3.97652 1.50293 4.29286 1.35846 4.64252C1.21399 4.99218 1.1427 5.36769 1.149 5.74597C1.1427 6.12425 1.21399 6.49983 1.35846 6.84949C1.50293 7.19915 1.71752 7.51548 1.989 7.77899C2.2525 8.05046 2.56884 8.26507 2.9185 8.40955C3.26816 8.55402 3.64372 8.62532 4.022 8.61902ZM2.92999 1.867C3.12132 1.819 3.30567 1.78068 3.483 1.75201C3.66122 1.72319 3.84147 1.70878 4.022 1.70898C4.20253 1.70878 4.38279 1.72319 4.561 1.75201C4.73834 1.78068 4.92266 1.819 5.114 1.867L4.884 1.14899H3.16L2.92999 1.867ZM3.16 10.342H4.884L5.114 9.62402C4.93178 9.67012 4.74717 9.70614 4.561 9.73199C4.38235 9.75606 4.20227 9.7681 4.022 9.76801C3.84173 9.7681 3.66166 9.75606 3.483 9.73199C3.29683 9.70614 3.11221 9.67012 2.92999 9.62402L3.16 10.342Z"
                      fill="#262626"
                    />
                  </svg>
                </div>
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
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Building2 className="size-3 text-[#262626]" />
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

          </div>

          {/* Right Column */}
          <div className="flex-1 flex flex-col gap-2">
            {/* Event Date */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <CalendarIcon className="size-3 text-[#262626]" />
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

            {/* EID */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Hash className="size-3 text-[#262626]" />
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

            {/* Site Details */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="size-2.5">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                    <path d="M8.33333 4.16667C8.33333 6.66667 5 9.16667 5 9.16667C5 9.16667 1.66667 6.66667 1.66667 4.16667C1.66667 3.28261 2.01786 2.43477 2.64298 1.80964C3.2681 1.18452 4.11594 0.833333 5 0.833333C5.88405 0.833333 6.7319 1.18452 7.35702 1.80964C7.98214 2.43477 8.33333 3.28261 8.33333 4.16667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                    <path d="M5 5.41667C5.69036 5.41667 6.25 4.85702 6.25 4.16667C6.25 3.47631 5.69036 2.91667 5 2.91667C4.30964 2.91667 3.75 3.47631 3.75 4.16667C3.75 4.85702 4.30964 5.41667 5 5.41667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                  </svg>
                </div>
                <p className="font-bold text-[#303030] text-[12px]">
                  Site Details
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.siteDetails}>
                  {appointment.siteDetails}
                </p>
              </div>
            </div>

            {/* Type of Visit */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Route className="size-3 text-[#262626]" />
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
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#ededed] opacity-30 my-2.5" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Additional Attendees Pill */}
          {appointment.hasAdditionalAttendees ? (
            <button
              onClick={() =>
                setAttendeeModal({
                  isOpen: true,
                  attendees: appointment.additionalAttendees,
                  surgeonName: appointment.requestorName,
                })
              }
              className="inline-flex items-center gap-2 bg-[#f6f6f6] border border-[#ededed] rounded-full px-4 py-2 hover:bg-[#eeeeee] transition-colors cursor-pointer"
            >
              <AlertCircle className="size-4 text-red-500" />
              <span className="text-[#303030] text-[13px]">This event has additional attendees</span>
              <Eye className="size-4 text-red-500" />
            </button>
          ) : <div className="hidden min-[610px]:block" />}
          
          <div className="w-full min-[610px]:w-auto flex justify-end">
            {/* Rejection Reason Button */}
            <Button
              onClick={() =>
                setRejectionReasonModal({
                  isOpen: true,
                  requestorName: appointment.requestorName,
                  requestorImage: appointment.requestorImage,
                  hostName: appointment.hostName,
                  hostImage: appointment.hostImage,
                  eventDate: appointment.eventDate,
                  eventId: appointment.eid,
                  reason: appointment.rejectionReason,
                })
              }
              className="bg-[#E8EEF3] hover:bg-[#E8EEF3]/90 text-[#140B42] border border-[#d6d6dc] rounded-[4px] px-2 py-1.5 h-auto"
            >
              Rejection Reason
            </Button>
          </div>
        </div>
      </div>
    ));
  };

  const renderCancelledCards = () => {
    if (filteredCancelledAppointments.length === 0) {
      return (
        <div className="text-center py-12 col-span-full">
          <p className="text-[#303030] text-[14px]">
            No cancelled appointments found.
          </p>
        </div>
      );
    }

    return filteredCancelledAppointments.map((appointment) => (
      <div
        key={appointment.id}
        className="bg-white rounded-[4px] p-3 shadow-[0px_0px_10px_0px_rgba(0,0,0,0.13)]"
      >
        {/* Surgeons Header */}
        <div className="flex gap-2.5 items-stretch mb-3">
          {/* Requestor Surgeon */}
          <div
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Package className="size-3 text-[#262626]" />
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

            {/* Product */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Tag className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Product
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.product}>
                  {appointment.product}
                </p>
              </div>
            </div>

            {/* Philosophy */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="h-[11.492px] w-[8.044px]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 9 12"
                  >
                    <path
                      d="M2.298 11.492L1.522 8.87701C1.05829 8.50803 0.680815 8.04217 0.415999 7.51202C0.137794 6.96481 -0.0052082 6.35886 -0.00100874 5.745C-0.0052082 5.13114 0.137794 4.52524 0.415999 3.97803C0.680788 3.44787 1.05827 2.98194 1.522 2.61298L2.3 0H5.748L6.524 2.61499C6.98773 2.98396 7.36521 3.44982 7.63 3.97998C7.90821 4.52719 8.05119 5.13315 8.047 5.74701C8.05119 6.36087 7.90821 6.96676 7.63 7.51398C7.36519 8.04412 6.98771 8.51004 6.524 8.87903L5.748 11.494L2.298 11.492ZM4.022 8.61902C4.40028 8.62532 4.77583 8.55402 5.12549 8.40955C5.47515 8.26507 5.79148 8.05046 6.05499 7.77899C6.32646 7.51548 6.54106 7.19915 6.68553 6.84949C6.83 6.49983 6.9013 6.12425 6.895 5.74597C6.9013 5.36769 6.83 4.99218 6.68553 4.64252C6.54106 4.29286 6.32646 3.97652 6.05499 3.71301C5.79148 3.44154 5.47515 3.22693 5.12549 3.08246C4.77583 2.93799 4.40028 2.86669 4.022 2.87299C3.64372 2.86669 3.26816 2.93799 2.9185 3.08246C2.56884 3.22693 2.2525 3.44154 1.989 3.71301C1.71752 3.97652 1.50293 4.29286 1.35846 4.64252C1.21399 4.99218 1.1427 5.36769 1.149 5.74597C1.1427 6.12425 1.21399 6.49983 1.35846 6.84949C1.50293 7.19915 1.71752 7.51548 1.989 7.77899C2.2525 8.05046 2.56884 8.26507 2.9185 8.40955C3.26816 8.55402 3.64372 8.62532 4.022 8.61902ZM2.92999 1.867C3.12132 1.819 3.30567 1.78068 3.483 1.75201C3.66122 1.72319 3.84147 1.70878 4.022 1.70898C4.20253 1.70878 4.38279 1.72319 4.561 1.75201C4.73834 1.78068 4.92266 1.819 5.114 1.867L4.884 1.14899H3.16L2.92999 1.867ZM3.16 10.342H4.884L5.114 9.62402C4.93178 9.67012 4.74717 9.70614 4.561 9.73199C4.38235 9.75606 4.20227 9.7681 4.022 9.76801C3.84173 9.7681 3.66166 9.75606 3.483 9.73199C3.29683 9.70614 3.11221 9.67012 2.92999 9.62402L3.16 10.342Z"
                      fill="#262626"
                    />
                  </svg>
                </div>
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
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Building2 className="size-3 text-[#262626]" />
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

            {/* Type of Visit */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Route className="size-3 text-[#262626]" />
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
          </div>

          {/* Right Column */}
          <div className="flex-1 flex flex-col gap-2">
            {/* Event Date */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <CalendarIcon className="size-3 text-[#262626]" />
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

            {/* EID */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Hash className="size-3 text-[#262626]" />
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

            {/* Cvent URL */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <LinkIcon className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Cvent URL
                </p>
              </div>
              <div className="px-2 py-1">
                <a
                  href={appointment.cventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#005587] text-[12px] underline block truncate max-w-[180px]"
                  title={appointment.cventUrl}
                >
                  {appointment.cventUrl}
                </a>
              </div>
            </div>

            {/* Sales Rep */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <User className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Sales Rep
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.salesRep}>
                  {appointment.salesRep}
                </p>
              </div>
            </div>

            {/* Site Details */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="size-2.5">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                    <path d="M8.33333 4.16667C8.33333 6.66667 5 9.16667 5 9.16667C5 9.16667 1.66667 6.66667 1.66667 4.16667C1.66667 3.28261 2.01786 2.43477 2.64298 1.80964C3.2681 1.18452 4.11594 0.833333 5 0.833333C5.88405 0.833333 6.7319 1.18452 7.35702 1.80964C7.98214 2.43477 8.33333 3.28261 8.33333 4.16667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                    <path d="M5 5.41667C5.69036 5.41667 6.25 4.85702 6.25 4.16667C6.25 3.47631 5.69036 2.91667 5 2.91667C4.30964 2.91667 3.75 3.47631 3.75 4.16667C3.75 4.85702 4.30964 5.41667 5 5.41667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                  </svg>
                </div>
                <p className="font-bold text-[#303030] text-[12px]">
                  Site Details
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.siteDetails}>
                  {appointment.siteDetails}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Additional Attendees Pill */}
        {/* Bottom Section - Cancellation Details Button */}
        <div className="border-t border-[#ededed] opacity-30 my-2.5" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Additional Attendees Pill */}
          {appointment.hasAdditionalAttendees ? (
            <button
              onClick={() =>
                setAttendeeModal({
                  isOpen: true,
                  attendees: appointment.additionalAttendees,
                  surgeonName: appointment.requestorName,
                })
              }
              className="inline-flex items-center gap-2 bg-[#f6f6f6] border border-[#ededed] rounded-full px-4 py-2 hover:bg-[#eeeeee] transition-colors cursor-pointer"
            >
              <AlertCircle className="size-4 text-red-500" />
              <span className="text-[#303030] text-[13px]">This event has additional attendees</span>
              <Eye className="size-4 text-red-500" />
            </button>
          ) : <div className="hidden min-[610px]:block" />}
          
          <div className="w-full min-[610px]:w-auto flex justify-end">
            <Button
              onClick={() =>
                setCancellationDetailsModal({
                  isOpen: true,
                  requestorName: appointment.requestorName,
                  requestorImage: appointment.requestorImage,
                  hostName: appointment.hostName,
                  hostImage: appointment.hostImage,
                  eventDate: appointment.eventDate,
                  eid: appointment.eid,
                  reason: appointment.cancellationReason,
                })
              }
              className="bg-[#E8EEF3] hover:bg-[#E8EEF3]/90 text-[#140B42] border border-[#d6d6dc] rounded-[4px] px-2 py-1.5 h-auto"
            >
              Cancellation Details
            </Button>
          </div>
        </div>
      </div>
    ));
  };

  const renderCompletedCards = () => {
    if (filteredCompletedAppointments.length === 0) {
      return (
        <div className="text-center py-12 col-span-full">
          <p className="text-[#303030] text-[14px]">
            No completed appointments found.
          </p>
        </div>
      );
    }

    return filteredCompletedAppointments.map((appointment) => (
      <div
        key={appointment.id}
        className="bg-white rounded-[4px] p-3 shadow-[0px_0px_10px_0px_rgba(0,0,0,0.13)]"
      >
        {/* Surgeons Header */}
        <div className="flex gap-2.5 items-stretch mb-3">
          {/* Requestor Surgeon */}
          <div
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
            className="flex-1 bg-[#E8EEF3] rounded-[4px] p-1 flex items-center gap-2 cursor-pointer hover:bg-[#dce5ec] transition-colors"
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
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Package className="size-3 text-[#262626]" />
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

            {/* Product */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Tag className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Product
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.product}>
                  {appointment.product}
                </p>
              </div>
            </div>

            {/* Philosophy */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="h-[11.492px] w-[8.044px]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 9 12"
                  >
                    <path
                      d="M2.298 11.492L1.522 8.87701C1.05829 8.50803 0.680815 8.04217 0.415999 7.51202C0.137794 6.96481 -0.0052082 6.35886 -0.00100874 5.745C-0.0052082 5.13114 0.137794 4.52524 0.415999 3.97803C0.680788 3.44787 1.05827 2.98194 1.522 2.61298L2.3 0H5.748L6.524 2.61499C6.98773 2.98396 7.36521 3.44982 7.63 3.97998C7.90821 4.52719 8.05119 5.13315 8.047 5.74701C8.05119 6.36087 7.90821 6.96676 7.63 7.51398C7.36519 8.04412 6.98771 8.51004 6.524 8.87903L5.748 11.494L2.298 11.492ZM4.022 8.61902C4.40028 8.62532 4.77583 8.55402 5.12549 8.40955C5.47515 8.26507 5.79148 8.05046 6.05499 7.77899C6.32646 7.51548 6.54106 7.19915 6.68553 6.84949C6.83 6.49983 6.9013 6.12425 6.895 5.74597C6.9013 5.36769 6.83 4.99218 6.68553 4.64252C6.54106 4.29286 6.32646 3.97652 6.05499 3.71301C5.79148 3.44154 5.47515 3.22693 5.12549 3.08246C4.77583 2.93799 4.40028 2.86669 4.022 2.87299C3.64372 2.86669 3.26816 2.93799 2.9185 3.08246C2.56884 3.22693 2.2525 3.44154 1.989 3.71301C1.71752 3.97652 1.50293 4.29286 1.35846 4.64252C1.21399 4.99218 1.1427 5.36769 1.149 5.74597C1.1427 6.12425 1.21399 6.49983 1.35846 6.84949C1.50293 7.19915 1.71752 7.51548 1.989 7.77899C2.2525 8.05046 2.56884 8.26507 2.9185 8.40955C3.26816 8.55402 3.64372 8.62532 4.022 8.61902ZM2.92999 1.867C3.12132 1.819 3.30567 1.78068 3.483 1.75201C3.66122 1.72319 3.84147 1.70878 4.022 1.70898C4.20253 1.70878 4.38279 1.72319 4.561 1.75201C4.73834 1.78068 4.92266 1.819 5.114 1.867L4.884 1.14899H3.16L2.92999 1.867ZM3.16 10.342H4.884L5.114 9.62402C4.93178 9.67012 4.74717 9.70614 4.561 9.73199C4.38235 9.75606 4.20227 9.7681 4.022 9.76801C3.84173 9.7681 3.66166 9.75606 3.483 9.73199C3.29683 9.70614 3.11221 9.67012 2.92999 9.62402L3.16 10.342Z"
                      fill="#262626"
                    />
                  </svg>
                </div>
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

            {/* Agency Reference Number */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <ClipboardList className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Agency Ref #
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px]">
                  {appointment.agencyRefNumber}
                </p>
              </div>
            </div>

            {/* OR Settings */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Building2 className="size-3 text-[#262626]" />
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
          </div>

          {/* Right Column */}
          <div className="flex-1 flex flex-col gap-2">
            {/* Event Date */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <CalendarIcon className="size-3 text-[#262626]" />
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

            {/* EID */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Hash className="size-3 text-[#262626]" />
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

            {/* Cvent URL */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <LinkIcon className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Cvent URL
                </p>
              </div>
              <div className="px-2 py-1">
                <a
                  href={appointment.cventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#005587] text-[12px] underline block truncate max-w-[180px]"
                  title={appointment.cventUrl}
                >
                  {appointment.cventUrl}
                </a>
              </div>
            </div>

            {/* Sales Rep */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <User className="size-3 text-[#262626]" />
                <p className="font-bold text-[#303030] text-[12px]">
                  Sales Rep
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.salesRep}>
                  {appointment.salesRep}
                </p>
              </div>
            </div>

            {/* Site Details */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <div className="size-2.5">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                    <path d="M8.33333 4.16667C8.33333 6.66667 5 9.16667 5 9.16667C5 9.16667 1.66667 6.66667 1.66667 4.16667C1.66667 3.28261 2.01786 2.43477 2.64298 1.80964C3.2681 1.18452 4.11594 0.833333 5 0.833333C5.88405 0.833333 6.7319 1.18452 7.35702 1.80964C7.98214 2.43477 8.33333 3.28261 8.33333 4.16667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                    <path d="M5 5.41667C5.69036 5.41667 6.25 4.85702 6.25 4.16667C6.25 3.47631 5.69036 2.91667 5 2.91667C4.30964 2.91667 3.75 3.47631 3.75 4.16667C3.75 4.85702 4.30964 5.41667 5 5.41667Z" stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                  </svg>
                </div>
                <p className="font-bold text-[#303030] text-[12px]">
                  Site Details
                </p>
              </div>
              <div className="px-2 py-1">
                <p className="font-normal text-[#303030] text-[12px] truncate max-w-[180px]" title={appointment.siteDetails}>
                  {appointment.siteDetails}
                </p>
              </div>
            </div>

            {/* Type of Visit */}
            <div className="flex flex-col gap-0.5">
              <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit">
                <Route className="size-3 text-[#262626]" />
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
          </div>
        </div>

        {/* Bottom Section - Completion Details Button */}
        <div className="border-t border-[#ededed] opacity-30 my-2.5" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Additional Attendees Pill */}
          {appointment.hasAdditionalAttendees ? (
            <button
              onClick={() =>
                setAttendeeModal({
                  isOpen: true,
                  attendees: appointment.additionalAttendees,
                  surgeonName: appointment.requestorName,
                })
              }
              className="inline-flex items-center gap-2 bg-[#f6f6f6] border border-[#ededed] rounded-full px-4 py-2 hover:bg-[#eeeeee] transition-colors cursor-pointer"
            >
              <AlertCircle className="size-4 text-red-500" />
              <span className="text-[#303030] text-[13px]">This event has additional attendees</span>
              <Eye className="size-4 text-red-500" />
            </button>
          ) : <div className="hidden min-[610px]:block" />}
          
          <div className="w-full min-[610px]:w-auto flex justify-end">
            <Button
              onClick={() =>
                setCompletionDetailsModal({
                  isOpen: true,
                  requestorName: appointment.requestorName,
                  requestorImage: appointment.requestorImage,
                  hostName: appointment.hostName,
                  hostImage: appointment.hostImage,
                  eventDate: appointment.eventDate,
                  eid: appointment.eid,
                  agencyRefNumber: appointment.agencyRefNumber,
                  notes: appointment.completionNotes,
                })
              }
              className="bg-[#E8EEF3] hover:bg-[#E8EEF3]/90 text-[#140B42] border border-[#d6d6dc] rounded-[4px] px-2 py-1.5 h-auto"
            >
              Completion Details
            </Button>
          </div>
        </div>
      </div>
    ));
  };

  const renderPlaceholder = (statusLabel: string) => (
    <div className="text-center py-12 col-span-full">
      <p className="text-[#303030] text-[14px]">
        No {statusLabel.toLowerCase()} appointments found.
      </p>
    </div>
  );

  const renderCards = () => {
    switch (statusFilter) {
      case "rejected":
        return renderRejectedCards();
      case "approved-travel-pending":
        return renderApprovedTravelPendingCards();
      case "approved-travel-booked":
        return renderApprovedTravelBookedCards();
      case "cancelled":
        return renderCancelledCards();
      case "completed":
        return renderCompletedCards();
      default:
        return renderPlaceholder(statusLabels[statusFilter]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#E8EEF3]">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-[#dcdcdc] h-14 min-h-14 flex items-center shrink-0 shadow-sm sticky top-0 z-10">
        <div className="navbar-wrap w-full flex items-center justify-between">
          <Logo onNavigateToHome={onNavigateToHome} />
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
                <DropdownMenuItem onClick={() => {
                  setSelectedDropdown("Event Management");
                  onNavigateToVisitations?.();
                }}>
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
                <DropdownMenuItem onClick={() => setSelectedDropdown("Visitation Status")}>
                  Visitation Status
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="navbar-profile">
            <ProfileDropdown
              onOpenProfile={() => setIsProfileModalOpen(true)}
              onLogout={onLogout}
              userRole="admin"
              userName="Sarah Johnson"
              userEmail="sarah.johnson@iqvia.com"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden max-w-5xl mx-auto w-full">
        {/* Combined Header and Filter Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-none p-4 shadow-sm shrink-0">
          <div className="flex flex-col gap-2.5">
            {/* Visitation Status Header */}
            <div className="glass-card rounded-2xl py-2 px-4 border-b-2 border-[#005587]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
                  <h2 className="text-[#140B42] text-base font-bold">
                    Visitation Status
                  </h2>
                </div>
                <button
                  onClick={onNavigateToVisitations}
                  className="glossy-button text-white px-4 py-2.5 rounded-xl text-sm"
                >
                  Surgeon Connect Visitations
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
                            <Select value={productSegment} onValueChange={setProductSegment}>
                              <SelectTrigger className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] transition-all">
                                <SelectValue placeholder="All" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                <SelectItem value="knee">Knee</SelectItem>
                                <SelectItem value="hip">Hip</SelectItem>
                                <SelectItem value="shoulder">Shoulder</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Product */}
                          <div className="flex flex-col gap-2">
                            <label className="font-['Noto_Sans',_sans-serif] font-semibold text-[#303030] text-[13px] px-1">
                              Product
                            </label>
                            <Select value={product} onValueChange={setProduct}>
                              <SelectTrigger className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] transition-all">
                                <SelectValue placeholder="All" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                <SelectItem value="product-xy">Product XY</SelectItem>
                                <SelectItem value="vanguard">Vanguard</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Approach */}
                          <div className="flex flex-col gap-2">
                            <label className="font-['Noto_Sans',_sans-serif] font-semibold text-[#303030] text-[13px] px-1">
                              Approach
                            </label>
                            <Select value={approach} onValueChange={setApproach}>
                              <SelectTrigger className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] transition-all">
                                <SelectValue placeholder="All" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                <SelectItem value="robotic">Robotic knee replacement</SelectItem>
                                <SelectItem value="manual">Manual</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Date */}
                          <div className="flex flex-col gap-2">
                            <label className="font-['Noto_Sans',_sans-serif] font-semibold text-[#303030] text-[13px] px-1">
                              Date
                            </label>
                            <Popover>
                              <PopoverTrigger asChild>
                                <div className="w-full justify-start text-left bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] cursor-pointer flex items-center justify-between transition-all">
                                  {date ? (
                                    <span className="text-[#140B42] font-['Noto_Sans',_sans-serif] font-medium">
                                      {format(date, "MM/dd/yyyy")}
                                    </span>
                                  ) : (
                                    <span className="text-[#303030] font-['Noto_Sans',_sans-serif]">09/06/2026</span>
                                  )}
                                  <CalendarIcon className="size-4 text-[#005587]" />
                                </div>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={date}
                                  onSelect={setDate}
                                  initialFocus
                                  disabled={(date) => {
                                    const day = date.getDay();
                                    return day === 0 || day === 6;
                                  }}
                                />
                              </PopoverContent>
                            </Popover>
                          </div>

                          {/* Status */}
                          <div className="flex flex-col gap-2 lg:col-span-2">
                            <label className="font-['Noto_Sans',_sans-serif] font-semibold text-[#303030] text-[13px] px-1">
                              Status
                            </label>
                            <Select value={pendingStatusFilter} onValueChange={(value) => setPendingStatusFilter(value as StatusFilter)}>
                              <SelectTrigger className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] transition-all">
                                <SelectValue placeholder="Rejected" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="approved-travel-booked">Approved - Travel Booked</SelectItem>
                                <SelectItem value="approved-travel-pending">Approved - Travel Pending</SelectItem>
                                <SelectItem value="cancelled">Cancelled</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Search Button - Full Width on Mobile, Auto Width on Desktop */}
                          <div className="flex items-end lg:col-span-2 justify-end pt-2">
                            <Button className="bg-[#140B42] hover:bg-[#140B42]/90 text-white rounded-[4px] w-full lg:w-auto lg:px-8 h-10 flex items-center justify-center gap-2" onClick={() => setStatusFilter(pendingStatusFilter)}>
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

        {/* Content Area */}
        <div className="flex-1 flex flex-col bg-[#f6f6f6] px-4 overflow-hidden w-full">
          {/* Section Header */}
          <div className="py-1 my-2 flex items-center justify-start shrink-0">
            <h3 className="text-[#140B42] text-[14px] text-left py-1">
              {statusLabels[statusFilter]}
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
          <div className="flex-1 overflow-y-auto pb-3 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 w-full">
              {renderCards()}
            </div>
          </div>
        </div>
      </div>

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />

      {/* Additional Attendees Modal */}
      {attendeeModal?.isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAttendeeModal(null);
          }}
        >
          <div className="bg-white relative rounded-[8px] w-full max-w-[480px] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
            <div
              aria-hidden="true"
              className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
            />

            {/* IQVIA Gradient Accent Bar */}
            <div className="h-[3px] rounded-t-[8px]" style={{ background: "linear-gradient(90deg, #140B42, #005587, #140B42)" }} />

            {/* Close Button */}
            <button
              onClick={() => setAttendeeModal(null)}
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
                  <div className="size-5 flex items-center justify-center rounded-full bg-[#E8EEF3]">
                    <User className="size-3.5 text-[#005587]" />
                  </div>
                  <p className="font-['Noto_Sans:Bold',_sans-serif] text-[16px] font-bold text-[#140B42]">
                    Additional Attendees
                  </p>
                </div>
                <div className="h-0 opacity-[0.34] relative shrink-0 w-full mt-1">
                  <div
                    aria-hidden="true"
                    className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
                  />
                </div>
              </div>

              {/* Pill badge for surgeon */}
              <div className="mb-4">
                <div className="bg-[#E8EEF3] rounded-[12px] px-3 py-1.5 inline-flex items-center gap-1.5">
                  <User className="size-3 text-[#005587]" />
                  <span className="text-[#303030] text-[12px] font-semibold">{attendeeModal.surgeonName}</span>
                </div>
              </div>

              {/* Attendees List */}
              <div className="flex flex-col gap-2.5 mb-4">
                {attendeeModal.attendees.map((attendee, index) => (
                  <div key={index} className="bg-[#f6f6f6] border border-[#ededed] rounded-[4px] p-3">
                    <div className="flex items-start gap-3">
                      <div className="size-8 rounded-full bg-[#E8EEF3] flex items-center justify-center shrink-0">
                        <User className="size-4 text-[#005587]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-[#303030] text-[13px]">
                          {attendee.name}
                        </p>
                        <p className="text-[#505050] text-[11px] mt-0.5">
                          {attendee.role}
                        </p>
                        <p className="text-[#005587] text-[11px] mt-0.5">
                          {attendee.email}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex justify-end pt-3 border-t border-[#eeeeee]">
                <button
                  onClick={() => setAttendeeModal(null)}
                  className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
                  type="button"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rejection Reason Modal */}
      {/* Cancel Event Modal */}
      {cancelModal?.isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCancelModal(null);
          }}
        >
          <div className="bg-white relative rounded-[8px] w-full max-w-[480px] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
            <div
              aria-hidden="true"
              className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
            />

            {/* IQVIA Gradient Accent Bar */}
            <div className="h-[3px] rounded-t-[8px]" style={{ background: "linear-gradient(90deg, #140B42, #005587, #140B42)" }} />

            {/* Close Button */}
            <button
              onClick={() => setCancelModal(null)}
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
                  <div className="size-5 flex items-center justify-center rounded-full bg-amber-50">
                    <TriangleAlert className="size-3.5 text-amber-500" />
                  </div>
                  <p className="font-['Noto_Sans:Bold',_sans-serif] text-[16px] font-bold text-[#140B42]">
                    Cancel Event
                  </p>
                </div>
                <div className="h-0 opacity-[0.34] relative shrink-0 w-full mt-1">
                  <div
                    aria-hidden="true"
                    className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
                  />
                </div>
              </div>

              {/* EID Pill */}
              <div className="mb-3">
                <div className="bg-[#E8EEF3] rounded-[12px] px-3 py-1.5 inline-flex items-center gap-1.5">
                  <Hash className="size-3 text-[#005587]" />
                  <span className="text-[#303030] text-[12px] font-semibold">{cancelModal.eid}</span>
                </div>
              </div>

              {/* Warning Banner */}
              <div className="w-full bg-[#fff8f0] border-l-[3px] border-amber-500 rounded-[4px] px-3 py-3 mb-4">
                <div className="flex items-start gap-2">
                  <div className="shrink-0 mt-0.5">
                    <TriangleAlert className="size-4 text-amber-500" />
                  </div>
                  <p className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] leading-[20px]">
                    This action will permanently cancel the event and notify all participants via email.
                  </p>
                </div>
              </div>

              {/* Cancellation Comment */}
              <div className="flex flex-col gap-1 mb-4">
                <label className="text-[#505050] text-[12px] px-1 font-medium">
                  Cancellation Comment <span className="text-[#898989]">(Optional)</span>
                </label>
                <textarea
                  value={cancelComment}
                  onChange={(e) => setCancelComment(e.target.value)}
                  placeholder="Enter reason for cancellation..."
                  className="w-full bg-white border border-[#dddddd] rounded-[3px] px-3 py-2.5 text-[12px] text-[#303030] focus:outline-none focus:ring-1 focus:ring-[#140B42] placeholder:text-[#c1c1c1] resize-none min-h-[80px]"
                />
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-2 pt-3 border-t border-[#eeeeee]">
                <button
                  onClick={() => setCancelModal(null)}
                  className="px-5 py-2 bg-red-600 rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-red-700 transition-colors font-bold"
                  type="button"
                >
                  Cancel Event
                </button>
                <button
                  onClick={() => setCancelModal(null)}
                  className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
                  type="button"
                >
                  Keep Event
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Manage Event Details Modal */}
      {manageModal?.isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setManageModal(null);
          }}
        >
          <div className="bg-white relative rounded-[8px] w-full max-w-[480px] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
            <div
              aria-hidden="true"
              className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
            />

            {/* IQVIA Gradient Accent Bar */}
            <div className="h-[3px] rounded-t-[8px]" style={{ background: "linear-gradient(90deg, #140B42, #005587, #140B42)" }} />

            {/* Close Button */}
            <button
              onClick={() => setManageModal(null)}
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
                  <div className="size-5 flex items-center justify-center rounded-full bg-[#E8EEF3]">
                    <Settings className="size-3.5 text-[#005587]" />
                  </div>
                  <p className="font-['Noto_Sans:Bold',_sans-serif] text-[16px] font-bold text-[#140B42]">
                    Manage Event Details
                  </p>
                </div>
                <div className="h-0 opacity-[0.34] relative shrink-0 w-full mt-1">
                  <div
                    aria-hidden="true"
                    className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
                  />
                </div>
              </div>

              {/* EID Pill */}
              <div className="mb-4">
                <div className="bg-[#E8EEF3] rounded-[12px] px-3 py-1.5 inline-flex items-center gap-1.5">
                  <Hash className="size-3 text-[#005587]" />
                  <span className="text-[#303030] text-[12px] font-semibold">{manageModal.eid}</span>
                </div>
              </div>

              {/* Agency Reference Number */}
              <div className="flex flex-col gap-1 mb-3">
                <label className="text-[#505050] text-[12px] px-1 font-medium">
                  Agency Reference Number
                </label>
                <input
                  type="text"
                  value={manageForm.agencyRefNumber}
                  onChange={(e) => setManageForm({ ...manageForm, agencyRefNumber: e.target.value })}
                  placeholder="Enter agency reference number"
                  className="w-full bg-white border border-[#dddddd] rounded-[3px] px-3 py-2.5 text-[12px] text-[#303030] focus:outline-none focus:ring-1 focus:ring-[#140B42] placeholder:text-[#c1c1c1]"
                />
              </div>

              {/* Cvent URL */}
              <div className="flex flex-col gap-1 mb-3">
                <label className="text-[#505050] text-[12px] px-1 font-medium">
                  Cvent URL
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={manageForm.cventUrl}
                    onChange={(e) => setManageForm({ ...manageForm, cventUrl: e.target.value })}
                    placeholder="Enter Cvent URL"
                    readOnly={!editingCventUrl}
                    className={`w-full border rounded-[3px] px-3 py-2.5 pr-9 text-[12px] text-[#303030] focus:outline-none placeholder:text-[#c1c1c1] ${editingCventUrl ? 'bg-white border-[#005587] ring-1 ring-[#005587]' : 'bg-[#f6f6f6] border-[#dddddd] cursor-default'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setEditingCventUrl(!editingCventUrl)}
                    className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded transition-colors ${editingCventUrl ? 'text-[#005587] hover:bg-[#E8EEF3]' : 'text-[#898989] hover:text-[#005587] hover:bg-[#E8EEF3]'}`}
                    aria-label="Edit Cvent URL"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                </div>
              </div>

              {/* Assigned Sales Representative */}
              <div className="flex flex-col gap-1 mb-4">
                <label className="text-[#505050] text-[12px] px-1 font-medium">
                  Assigned Sales Representative
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={manageForm.assignedSalesRep}
                    onChange={(e) => setManageForm({ ...manageForm, assignedSalesRep: e.target.value })}
                    placeholder="Enter sales representative name"
                    readOnly={!editingSalesRep}
                    className={`w-full border rounded-[3px] px-3 py-2.5 pr-9 text-[12px] text-[#303030] focus:outline-none placeholder:text-[#c1c1c1] ${editingSalesRep ? 'bg-white border-[#005587] ring-1 ring-[#005587]' : 'bg-[#f6f6f6] border-[#dddddd] cursor-default'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setEditingSalesRep(!editingSalesRep)}
                    className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded transition-colors ${editingSalesRep ? 'text-[#005587] hover:bg-[#E8EEF3]' : 'text-[#898989] hover:text-[#005587] hover:bg-[#E8EEF3]'}`}
                    aria-label="Edit Assigned Sales Representative"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-2 pt-3 border-t border-[#eeeeee]">
                <button
                  onClick={() => setManageModal(null)}
                  className="px-5 py-2 bg-white border border-[#d6d6dc] rounded-[4px] text-[#140B42] text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-gray-50 transition-colors font-bold"
                  type="button"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setManageModal(null)}
                  className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
                  type="button"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {completionDetailsModal?.isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCompletionDetailsModal(null);
          }}
        >
          <div className="bg-white relative rounded-[8px] w-full max-w-[480px] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
            <div
              aria-hidden="true"
              className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
            />

            {/* IQVIA Gradient Accent Bar */}
            <div className="h-[3px] rounded-t-[8px]" style={{ background: "linear-gradient(90deg, #140B42, #005587, #140B42)" }} />

            {/* Close Button */}
            <button
              onClick={() => setCompletionDetailsModal(null)}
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
                  <div className="size-5 flex items-center justify-center rounded-full bg-green-100">
                    <CheckCircle className="size-4 text-green-600" />
                  </div>
                  <p className="font-['Noto_Sans:Bold',_sans-serif] text-[16px] font-bold text-[#2e2e2e]">
                    Completion Details
                  </p>
                </div>
                <div className="h-0 opacity-[0.34] relative shrink-0 w-full mt-1">
                  <div
                    aria-hidden="true"
                    className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
                  />
                </div>
              </div>

              {/* Surgeon Info Cards */}
              <div className="flex gap-2.5 mb-4">
                {/* Requestor */}
                <div className="flex-1 bg-[#E8EEF3] rounded-[4px] p-2 flex items-center gap-2">
                  <img
                    alt={completionDetailsModal.requestorName}
                    className="size-[36px] rounded-full object-cover shrink-0"
                    src={completionDetailsModal.requestorImage}
                  />
                  <div className="min-w-0">
                    <p className="font-['Noto_Sans',_sans-serif] text-[10px] text-[#898989]">
                      Requestor
                    </p>
                    <p className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030] font-semibold truncate">
                      {completionDetailsModal.requestorName}
                    </p>
                  </div>
                </div>

                {/* Host */}
                <div className="flex-1 bg-[#E8EEF3] rounded-[4px] p-2 flex items-center gap-2">
                  <img
                    alt={completionDetailsModal.hostName}
                    className="size-[36px] rounded-full object-cover shrink-0"
                    src={completionDetailsModal.hostImage}
                  />
                  <div className="min-w-0">
                    <p className="font-['Noto_Sans',_sans-serif] text-[10px] text-[#898989]">
                      Host Surgeon
                    </p>
                    <p className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030] font-semibold truncate">
                      {completionDetailsModal.hostName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Event Details Pills */}
              <div className="flex gap-4 mb-3">
                <div className="flex-1">
                  <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit mb-1">
                    <CalendarIcon className="size-3 text-[#262626]" />
                    <p className="font-bold text-[#303030] text-[11px]">Event Date</p>
                  </div>
                  <p className="font-semibold text-[#303030] text-[12px] px-2">
                    {completionDetailsModal.eventDate}
                  </p>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit mb-1">
                    <Hash className="size-3 text-[#262626]" />
                    <p className="font-bold text-[#303030] text-[11px]">EID</p>
                  </div>
                  <p className="font-semibold text-[#303030] text-[12px] px-2">
                    {completionDetailsModal.eid}
                  </p>
                </div>
              </div>

              {/* Agency Ref Number Pill */}
              <div className="mb-4">
                <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit mb-1">
                  <ClipboardList className="size-3 text-[#262626]" />
                  <p className="font-bold text-[#303030] text-[11px]">Agency Ref #</p>
                </div>
                <p className="font-semibold text-[#303030] text-[12px] px-2">
                  {completionDetailsModal.agencyRefNumber}
                </p>
              </div>

              {/* Completion Notes */}
              <div className="mb-4">
                <div className="flex flex-row gap-2.5 items-center px-1 mb-1">
                  <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#505050]">
                    Completion Notes
                  </span>
                </div>
                <div className="w-full bg-[#f0faf0] border-l-[3px] border-green-500 rounded-[4px] px-3 py-3">
                  <div className="flex items-start gap-2">
                    <div className="shrink-0 mt-0.5">
                      <CheckCircle className="size-4 text-green-500" />
                    </div>
                    <p className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] leading-[20px]">
                      {completionDetailsModal.notes}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end pt-3 border-t border-[#eeeeee]">
                <button
                  onClick={() => setCompletionDetailsModal(null)}
                  className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
                  type="button"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {cancellationDetailsModal?.isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCancellationDetailsModal(null);
          }}
        >
          <div className="bg-white relative rounded-[8px] w-full max-w-[480px] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
            <div
              aria-hidden="true"
              className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
            />

            {/* IQVIA Gradient Accent Bar */}
            <div className="h-[3px] rounded-t-[8px]" style={{ background: "linear-gradient(90deg, #140B42, #005587, #140B42)" }} />

            {/* Close Button */}
            <button
              onClick={() => setCancellationDetailsModal(null)}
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
                  <div className="size-5 flex items-center justify-center rounded-full bg-amber-100">
                    <XCircle className="size-4 text-amber-600" />
                  </div>
                  <p className="font-['Noto_Sans:Bold',_sans-serif] text-[16px] font-bold text-[#2e2e2e]">
                    Cancellation Details
                  </p>
                </div>
                <div className="h-0 opacity-[0.34] relative shrink-0 w-full mt-1">
                  <div
                    aria-hidden="true"
                    className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
                  />
                </div>
              </div>

              {/* Surgeon Info Cards */}
              <div className="flex gap-2.5 mb-4">
                {/* Requestor */}
                <div className="flex-1 bg-[#E8EEF3] rounded-[4px] p-2 flex items-center gap-2">
                  <img
                    alt={cancellationDetailsModal.requestorName}
                    className="size-[36px] rounded-full object-cover shrink-0"
                    src={cancellationDetailsModal.requestorImage}
                  />
                  <div className="min-w-0">
                    <p className="font-['Noto_Sans',_sans-serif] text-[10px] text-[#898989]">
                      Requestor
                    </p>
                    <p className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030] font-semibold truncate">
                      {cancellationDetailsModal.requestorName}
                    </p>
                  </div>
                </div>

                {/* Host */}
                <div className="flex-1 bg-[#E8EEF3] rounded-[4px] p-2 flex items-center gap-2">
                  <img
                    alt={cancellationDetailsModal.hostName}
                    className="size-[36px] rounded-full object-cover shrink-0"
                    src={cancellationDetailsModal.hostImage}
                  />
                  <div className="min-w-0">
                    <p className="font-['Noto_Sans',_sans-serif] text-[10px] text-[#898989]">
                      Host Surgeon
                    </p>
                    <p className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030] font-semibold truncate">
                      {cancellationDetailsModal.hostName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Event Details Pills */}
              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit mb-1">
                    <CalendarIcon className="size-3 text-[#262626]" />
                    <p className="font-bold text-[#303030] text-[11px]">Event Date</p>
                  </div>
                  <p className="font-semibold text-[#303030] text-[12px] px-2">
                    {cancellationDetailsModal.eventDate}
                  </p>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit mb-1">
                    <Hash className="size-3 text-[#262626]" />
                    <p className="font-bold text-[#303030] text-[11px]">EID</p>
                  </div>
                  <p className="font-semibold text-[#303030] text-[12px] px-2">
                    {cancellationDetailsModal.eid}
                  </p>
                </div>
              </div>

              {/* Cancellation Reason */}
              <div className="mb-4">
                <div className="flex flex-row gap-2.5 items-center px-1 mb-1">
                  <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#505050]">
                    Cancellation Reason
                  </span>
                </div>
                <div className="w-full bg-[#fff8f0] border-l-[3px] border-amber-500 rounded-[4px] px-3 py-3">
                  <div className="flex items-start gap-2">
                    <div className="shrink-0 mt-0.5">
                      <XCircle className="size-4 text-amber-500" />
                    </div>
                    <p className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] leading-[20px]">
                      {cancellationDetailsModal.reason}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end pt-3 border-t border-[#eeeeee]">
                <button
                  onClick={() => setCancellationDetailsModal(null)}
                  className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
                  type="button"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {rejectionReasonModal?.isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRejectionReasonModal(null);
          }}
        >
          <div className="bg-white relative rounded-[8px] w-full max-w-[480px] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
            <div
              aria-hidden="true"
              className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
            />

            {/* Close Button */}
            <button
              onClick={() => setRejectionReasonModal(null)}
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
                    Rejection Reason
                  </p>
                </div>
                <div className="h-0 opacity-[0.34] relative shrink-0 w-full mt-1">
                  <div
                    aria-hidden="true"
                    className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
                  />
                </div>
              </div>

              {/* Surgeon Info Cards */}
              <div className="flex gap-2.5 mb-4">
                {/* Requestor */}
                <div className="flex-1 bg-[#E8EEF3] rounded-[4px] p-2 flex items-center gap-2">
                  <img
                    alt={rejectionReasonModal.requestorName}
                    className="size-[36px] rounded-full object-cover shrink-0"
                    src={rejectionReasonModal.requestorImage}
                  />
                  <div className="min-w-0">
                    <p className="font-['Noto_Sans',_sans-serif] text-[10px] text-[#898989]">
                      Requestor
                    </p>
                    <p className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030] font-semibold truncate">
                      {rejectionReasonModal.requestorName}
                    </p>
                  </div>
                </div>

                {/* Host */}
                <div className="flex-1 bg-[#E8EEF3] rounded-[4px] p-2 flex items-center gap-2">
                  <img
                    alt={rejectionReasonModal.hostName}
                    className="size-[36px] rounded-full object-cover shrink-0"
                    src={rejectionReasonModal.hostImage}
                  />
                  <div className="min-w-0">
                    <p className="font-['Noto_Sans',_sans-serif] text-[10px] text-[#898989]">
                      Host Surgeon
                    </p>
                    <p className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030] font-semibold truncate">
                      {rejectionReasonModal.hostName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Event Details */}
              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit mb-1">
                    <CalendarIcon className="size-3 text-[#262626]" />
                    <p className="font-bold text-[#303030] text-[11px]">Event Date</p>
                  </div>
                  <p className="font-semibold text-[#303030] text-[12px] px-2">
                    {rejectionReasonModal.eventDate}
                  </p>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 inline-flex gap-1 items-center px-2 py-1 rounded-[12px] w-fit mb-1">
                    <Hash className="size-3 text-[#262626]" />
                    <p className="font-bold text-[#303030] text-[11px]">Event ID</p>
                  </div>
                  <p className="font-semibold text-[#303030] text-[12px] px-2">
                    {rejectionReasonModal.eventId}
                  </p>
                </div>
              </div>

              {/* Rejection Reason */}
              <div className="mb-4">
                <div className="flex flex-row gap-2.5 items-center px-1 mb-1">
                  <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#505050]">
                    Reason
                  </span>
                </div>
                <div className="w-full bg-[#f6f6f6] border border-[#ededed] rounded-[4px] px-3 py-3">
                  <div className="flex items-start gap-2">
                    <div className="shrink-0 mt-0.5">
                      <XCircle className="size-4 text-red-400" />
                    </div>
                    <p className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] leading-[20px]">
                      {rejectionReasonModal.reason}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end pt-3 border-t border-[#eeeeee]">
                <button
                  onClick={() => setRejectionReasonModal(null)}
                  className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
                  type="button"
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
