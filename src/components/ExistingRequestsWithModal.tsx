import { useState } from "react";
import svgPathsStatus from "../imports/svg-wcsw6xd25q";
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
import { HelpCircle, Calendar, Hash, UserCheck, Package, Tag, Route, FileCheck, Building2, User, UserCircle2, Search, Upload, MessageSquareX, ExternalLink, Ban, Home } from "lucide-react";
import { RejectionCommentModal } from "./RejectionCommentModal";
import { CancellationDetailsModal } from "./CancellationDetailsModal";

interface ExistingRequestsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onRequestNew?: () => void;
  onNavigateToHome?: () => void;
}

type RequestType =
  | "submitted"
  | "approved-booked"
  | "approved-pending"
  | "rejected"
  | "cancelled"
  | "completed";

// Sample data for different request types
const requestsData = {
  submitted: [
    {
      id: 1,
      name: "Courtney Henry",
      specialty: "Orthopaedic Surgeon",
      eventDate: "06/02/2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "8558 Green Rd.",
      image:
        "https://images.unsplash.com/photo-1706565029539-d09af5896340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdCUyMHdvbWFufGVufDF8fHx8MTc1OTE3NTQzNXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Host Surgeon",
    },
    {
      id: 2,
      name: "Jerome Bell",
      specialty: "Orthopaedic Surgeon",
      eventDate: "06/09/2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "775 Rolling Green Rd.",
      image:
        "https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfHx8fDE3NTkxNzU0MzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Host Surgeon",
    },
    {
      id: 3,
      name: "Devon Lane",
      specialty: "Orthopaedic Surgeon",
      eventDate: "06/15/2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "3605 Parker Rd.",
      image: "https://images.unsplash.com/photo-1550831106-0994fe8abcfe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJnZW9uJTIwcG9ydHJhaXQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzU5MTgwMDE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Host Surgeon",
    },
    // Add more data as needed...
  ],
  "approved-booked": [
    {
      id: 10,
      name: "Leslie Alexander",
      specialty: "Orthopaedic Surgeon",
      eventDate: "06/23/2026",
      productCategory: "Knee",
      product: "Product QMS",
      approach: "Gap Balancing",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      eventId: "1234566777",
      salesRep: "Mathew Antony",
      cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
      institutionDetails: "Memorial Hospital Medical Center, Springfield",
      submittedDate: "06/05/2026",
      image: "https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTkxNzkxOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Host Surgeon",
    },
    // Add more data as needed...
  ],
  "approved-pending": [
    {
      id: 11,
      name: "Michael Stevens",
      specialty: "Orthopaedic Surgeon",
      eventDate: "07/13/2026",
      productCategory: "Knee",
      product: "Product QMS",
      approach: "Gap Balancing",
      status: "Approved & Travel Pending",
      siteDetails: "8558 Green Rd.",
      eventId: "1234566777",
      salesRep: "Mathew Antony",
      cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
      institutionDetails: "Riverside Medical Institute, Portland",
      submittedDate: "06/18/2026",
      image: "https://images.unsplash.com/photo-1606619788433-2ba22e49d498?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFsJTIwaGVhZHNob3R8ZW58MXx8fHwxNzU5MTgwMDEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Host Surgeon",
    },
  ],
  rejected: [
    {
      id: 20,
      name: "Brooklyn Simmons",
      specialty: "Orthopaedic Surgeon",
      eventDate: "07/20/2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement",
      status: "Rejected",
      siteDetails: "8558 Green Rd.",
      institutionDetails: "8558 Green Rd.",
      image: "https://images.unsplash.com/photo-1762237798212-bcc000c00891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzdXJnZW9uJTIwcG9ydHJhaXQlMjBtYWxlfGVufDF8fHx8MTc3MjcwOTQwMnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Host Surgeon",
      rejectionComment: "Credentials expired. Please re-upload updated medical license and board certification.",
    },
    {
      id: 21,
      name: "Sarah Mitchell",
      specialty: "Orthopaedic Surgeon",
      eventDate: "07/27/2026",
      productCategory: "Hip Systems",
      product: "MV - M9 Acetabular Platform",
      approach: "Anterior Direct",
      status: "Rejected",
      siteDetails: "4200 Oak Ave.",
      institutionDetails: "4200 Oak Ave.",
      image: "https://images.unsplash.com/photo-1770134223774-13b735e29201?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGZlbWFsZXxlbnwxfHx8fDE3NzI3MDk0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Host Surgeon",
      rejectionComment: "Missing compliance documentation. Please upload proof of training completion.",
    },
  ],
  cancelled: [
    {
      id: 40,
      name: "Dr. Angela Morrison",
      specialty: "Orthopaedic Surgeon",
      eventDate: "08/03/2026",
      productCategory: "Hip Systems",
      product: "KR - Heritage Hip Solutions",
      approach: "Anterior Direct – Table-Mounted",
      status: "Cancelled",
      siteDetails: "Iqvia AURORA BAYCARE MEDICAL CTR, GREEN BAY",
      eventId: "E2026021601",
      salesRep: "IqviaSales BinoyAntoy",
      cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
      submittedDate: "07/15/2026",
      cancellationComment: "Surgeon unavailable due to scheduling conflict. The event has been rescheduled to a later date pending confirmation.",
      cancellationDate: "07/22/2026",
      image: "https://images.unsplash.com/photo-1659353887019-b142198f2668?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwaGVhZHNob3QlMjBmZW1hbGV8ZW58MXx8fHwxNzcyNzkxODk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Host Surgeon",
    },
  ],
  completed: [
    {
      id: 30,
      name: "Dr. Richard Owens",
      specialty: "Orthopaedic Surgeon",
      eventDate: "08/10/2026",
      productCategory: "Hip Systems",
      product: "KR - Heritage Hip Solutions",
      approach: "Anterior Direct – Table-Mounted",
      status: "Completed",
      siteDetails: "Iqvia AURORA BAYCARE MEDICAL CTR, GREEN BAY",
      eventId: "E2026021601",
      salesRep: "IqviaSales BinoyAntoy",
      cventUrl: "https://timesofindia.indiatimes.com/home/headlines",
      agencyRefNumber: "AGN-2026-04581",
      submittedDate: "07/10/2026",
      image: "https://images.unsplash.com/photo-1598032895455-526c9e347a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzdXJnZW9uJTIwcG9ydHJhaXQlMjBtYWxlfGVufDF8fHx8MTc3Mjc5MTYzOXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Host Surgeon",
    },
  ],
};

export default function ExistingRequestsWithModal({
  onNavigateToProfile,
  onLogout,
  onRequestNew,
  onNavigateToHome,
}: ExistingRequestsProps) {
  const [requestType, setRequestType] =
    useState<RequestType>("submitted");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSurgeon, setSelectedSurgeon] =
    useState<any>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] =
    useState(false);
  const [rejectionModalRequest, setRejectionModalRequest] = useState<any>(null);
  const [cancellationModalRequest, setCancellationModalRequest] = useState<any>(null);

  const handleViewProfile = (request: any) => {
    setSelectedSurgeon({
      name: request.name,
      title: request.title || "Host Surgeon",
      image: request.image,
      productCategory: request.productCategory,
      siteDetails:
        request.siteDetails ||
        "ALLINA HEALTH FARIBAULT MEDICAL CENTER, FARIBAULT, MN",
    });
    setIsProfileModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsProfileModalOpen(false);
    setSelectedSurgeon(null);
  };

  // Filter requests based on search term
  const filteredRequests = requestsData[requestType].filter(
    (request) =>
      request.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      request.specialty
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="bg-[#ffffff] flex flex-col h-screen relative shrink-0 w-full">
      {/* Navbar */}
      <div className="box-border content-stretch flex flex-row h-[60px] items-start justify-start p-0 shrink-0 sticky top-0 w-full z-50 backdrop-blur-xl">
        <div className="basis-0 glass-card grow h-full min-h-px min-w-px relative shrink-0 border-b border-white/20">
          <div className="absolute inset-0 pointer-events-none" />
          <div className="relative size-full">
            <div className="box-border content-stretch flex flex-row items-start justify-between px-[21px] py-3.5 relative size-full">
              {/* Logo */}
              <div className="mt-[6px]"><Logo /></div>

              <div className="flex items-center gap-3 justify-center relative shrink-0">
                {onNavigateToHome && (
                  <button
                    onClick={onNavigateToHome}
                    className="flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:bg-white/10"
                    title="Go to Dashboard"
                  >
                    <Home className="w-5 h-5 text-[#0C7BC0]" />
                  </button>
                )}
                {onLogout ? (
                  <ProfileDropdown
                    onNavigateToProfile={
                      onNavigateToProfile ||
                      (() =>
                        console.log(
                          "No profile navigation provided",
                        ))
                    }
                    onLogout={onLogout}
                  />
                ) : (
                  <div className="size-6">
                    <UserCircle2 className="w-6 h-6 text-gray-700" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="basis-0 bg-[#ffffff] box-border content-stretch flex flex-col grow h-full items-start justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
        <div className="bg-[#E8EEF3] flex flex-col relative size-full">
          <div className="box-border content-stretch flex flex-col gap-2 h-screen items-stretch justify-start pb-4 pt-0 px-4 relative w-full max-w-5xl mx-auto bg-gradient-to-br from-[#f8f9fb] via-white to-[#f0f4f8]">
            {/* Tabs Header */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 mb-2 mt-4 shadow-sm sticky top-0 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
                  <h2 className="text-[#140B42] text-base font-bold">
                    Existing Requests
                  </h2>
                </div>
                <button
                  onClick={onRequestNew}
                  className="glossy-button text-white px-4 py-2 rounded-lg text-sm font-bold"
                >
                  New Request
                </button>
              </div>
            </div>

            {/* Select Type Dropdown */}
            <div className="bg-white/90 backdrop-blur-sm relative rounded-xl border border-[#E5E7EB] w-full overflow-hidden hover:shadow-md transition-all shadow-sm">
              <div className="flex flex-row items-center relative size-full">
                <div className="box-border content-stretch flex flex-row gap-10 items-center justify-start px-4 py-3 relative w-full">
                  <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[12px] text-left text-nowrap">
                    <p className="block leading-[normal] whitespace-pre font-bold">
                      Select Type
                    </p>
                  </div>
                  <div className="basis-0 box-border content-stretch flex flex-col gap-1 grow items-start justify-start max-w-[420px] min-h-px min-w-40 p-0 relative shrink-0">
                    <Select
                      value={requestType}
                      onValueChange={(value) =>
                        setRequestType(value as RequestType)
                      }
                    >
                      <SelectTrigger className="w-full bg-white/90 backdrop-blur-sm border border-[#E5E7EB] rounded-xl px-4 h-10 text-[13px] hover:bg-white focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] transition-all shadow-sm hover:shadow-md">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="submitted">
                          Submitted
                        </SelectItem>
                        <SelectItem value="approved-booked">
                          Approved & Travel Booked
                        </SelectItem>
                        <SelectItem value="approved-pending">
                          Approved & Travel Pending
                        </SelectItem>
                        <SelectItem value="rejected">
                          Rejected
                        </SelectItem>
                        <SelectItem value="cancelled">
                          Cancelled
                        </SelectItem>
                        <SelectItem value="completed">
                          Completed
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            {/* Request Header */}
            <div className="relative shrink-0 w-full">
              <div className="relative size-full">
                {/* Removed: Section title card */}
              </div>
            </div>

            {/* Request Cards */}
            <div className="flex-1 flex flex-col overflow-hidden w-full">
                
                {/* Search Bar */}
                <div className="mb-3 shrink-0">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) =>
                        setSearchTerm(e.target.value)
                      }
                      placeholder="Search requests..."
                      className="w-full bg-white/90 backdrop-blur-sm border border-[#E5E7EB] rounded-xl pl-3 pr-10 h-10 text-[13px] text-[#303030] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] placeholder:text-[#9CA3AF] transition-all shadow-sm hover:shadow-md"
                    />
                    <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 size-4 text-[#6B7280] z-10" />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto pb-3 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                  {filteredRequests.map((request) => (
                    <div
                      key={request.id}
                      className="bg-white/90 backdrop-blur-sm relative rounded-xl border border-[#E5E7EB] w-full overflow-hidden hover:shadow-md transition-all shadow-sm"
                    >
                      <div className="flex flex-col items-center overflow-hidden relative size-full">
                        <div className="flex flex-col items-center justify-start p-5 relative w-full bg-[#ffffff]">
                          {/* Header with doctor info */}
                          <div className="flex flex-row items-center justify-between w-full mb-4">
                            <div className="flex flex-row gap-3 items-center">
                              <div className="relative shrink-0 size-12">
                                <img
                                  className="block max-w-none size-full rounded-full object-cover bg-gray-200 ring-2 ring-white shadow-sm"
                                  height="40"
                                  src={request.image}
                                  width="40"
                                  alt={request.name}
                                />
                              </div>
                              <div className="flex flex-col gap-0.5">
                                <p className="font-['Noto_Sans:Bold',_sans-serif] text-[13px] text-[#140B42] font-bold leading-normal">
                                  {request.name}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() =>
                                handleViewProfile(request)
                              }
                              className="flex items-center justify-center px-4 py-2 rounded-lg hover:bg-[#0D0830] transition-colors bg-[#140b42] shadow-sm"
                            >
                              <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-white font-bold leading-normal">
                                View Profile
                              </span>
                            </button>
                          </div>

                          {/* Divider */}
                          <div className="w-full mb-4">
                            <div className="h-[1px] w-full bg-[#E5E7EB]" />
                          </div>

                          {/* Request Details - Conditional Layouts */}
                          {requestType === "submitted" ? (
                            <>
                              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                                {/* Left Column */}
                                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                                  {/* Product Category */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <div className="h-[11.826px] relative shrink-0 w-[11.235px]">
                                        <svg
                                          className="block size-full"
                                          fill="none"
                                          preserveAspectRatio="none"
                                          viewBox="0 0 12 12"
                                        >
                                          <path
                                            d={
                                              svgPathsStatus.p3f79a0f0
                                            }
                                            fill="#262626"
                                          />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">
                                          Product Category
                                        </p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">
                                          {
                                            request.productCategory
                                          }
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Products */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <div className="h-[9.6px] relative shrink-0 w-[12px]">
                                        <svg
                                          className="block size-full"
                                          fill="none"
                                          preserveAspectRatio="none"
                                          viewBox="0 0 12 10"
                                        >
                                          <path
                                            d={
                                              svgPathsStatus.p28255980
                                            }
                                            fill="#262626"
                                          />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">
                                          Products
                                        </p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">
                                          Product XY
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Philosophy */}
                                  <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
                                    <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0 max-w-[160px]">
                                      <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                        <div className="h-[11.492px] relative shrink-0 w-[8.044px]">
                                          <svg
                                            className="block size-full"
                                            fill="none"
                                            preserveAspectRatio="none"
                                            viewBox="0 0 9 12"
                                          >
                                            <g clipPath="url(#clip0_180_4925)">
                                              <path
                                                d={
                                                  svgPathsStatus.peba1a00
                                                }
                                                fill="#262626"
                                              />
                                            </g>
                                            <defs>
                                              <clipPath id="clip0_180_4925">
                                                <rect
                                                  fill="white"
                                                  height="11.492"
                                                  width="8.044"
                                                />
                                              </clipPath>
                                            </defs>
                                          </svg>
                                        </div>
                                        <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                          <p className="leading-[normal] overflow-ellipsis overflow-hidden whitespace-pre">
                                            Philosophy
                                          </p>
                                        </div>
                                      </div>
                                      <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0 w-full">
                                        <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] truncate w-full">
                                          <p className="leading-[normal] truncate">
                                            {request.approach}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* OR Settings */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <Building2 className="h-3 w-3 text-[#262626]" />
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">OR Settings</p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.orSettings || "Hospital"}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Type of Visit */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <Route className="h-3 w-3 text-[#262626]" />
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Type of Visit</p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.typeOfVisit || "In Person"}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Right Column */}
                                <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0">
                                  <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
                                    {/* Event Date */}
                                    <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                      <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                        <div className="h-[11.25px] relative shrink-0 w-[10.125px]">
                                          <svg
                                            className="block size-full"
                                            fill="none"
                                            preserveAspectRatio="none"
                                            viewBox="0 0 11 12"
                                          >
                                            <g clipPath="url(#clip0_180_4916)">
                                              <path
                                                d={
                                                  svgPathsStatus.pa6c1800
                                                }
                                                fill="#262626"
                                              />
                                            </g>
                                            <defs>
                                              <clipPath id="clip0_180_4916">
                                                <rect
                                                  fill="white"
                                                  height="11.25"
                                                  width="10.125"
                                                />
                                              </clipPath>
                                            </defs>
                                          </svg>
                                        </div>
                                        <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                          <p className="leading-[normal] whitespace-pre">
                                            Event Date
                                          </p>
                                        </div>
                                      </div>
                                      <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                        <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                          <p className="leading-[normal] whitespace-pre">
                                            {request.eventDate}
                                          </p>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Type of Visit */}
                                    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
                                      <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center justify-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                        <div className="h-[9.045px] relative shrink-0 w-[12px]">
                                          <svg
                                            className="block size-full"
                                            fill="none"
                                            preserveAspectRatio="none"
                                            viewBox="0 0 12 10"
                                          >
                                            <path
                                              d={
                                                svgPathsStatus.p1a0b1800
                                              }
                                              fill="#1F2937"
                                            />
                                          </svg>
                                        </div>
                                        <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                          <p className="leading-[normal] overflow-ellipsis overflow-hidden whitespace-pre">
                                            Status
                                          </p>
                                        </div>
                                      </div>
                                      <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[10px] py-0 relative shrink-0">
                                        <div className="content-stretch flex gap-1 items-center relative rounded-xl shrink-0 w-full">
                                          <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                            <p className="leading-[normal] overflow-ellipsis overflow-hidden whitespace-pre">
                                              Submitted
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Site Details */}
                                    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
                                      <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center justify-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                        <div className="relative shrink-0 size-[10px]">
                                          <svg
                                            className="block size-full"
                                            fill="none"
                                            preserveAspectRatio="none"
                                            viewBox="0 0 10 10"
                                          >
                                            <path
                                              d={
                                                svgPathsStatus.p3cf0df0
                                              }
                                              stroke="#303030"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeWidth="1.2"
                                            />
                                            <path
                                              d={
                                                svgPathsStatus.p21cb9c80
                                              }
                                              stroke="#303030"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeWidth="1.2"
                                            />
                                          </svg>
                                        </div>
                                        <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                          <p className="leading-[normal] overflow-ellipsis overflow-hidden whitespace-pre">
                                            Site Details
                                          </p>
                                        </div>
                                      </div>
                                      <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[10px] py-0 relative shrink-0">
                                        <div className="content-stretch flex gap-1 items-center relative rounded-xl shrink-0 w-full">
                                          <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                            <p className="leading-[normal] overflow-ellipsis overflow-hidden whitespace-pre">
                                              {request.siteDetails}
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Submitted Date */}
                              <div className="box-border content-stretch flex flex-col gap-[10px] items-start justify-center pb-[4px] pt-[18px] px-0 relative shrink-0 w-full">
                                <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[10px] py-0 relative shrink-0">
                                  <div className="content-stretch flex gap-1 items-center relative rounded-xl shrink-0 w-full">
                                    <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] opacity-50 overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                      <p className="leading-[normal] overflow-ellipsis overflow-hidden whitespace-pre">
                                        Submitted: 10/06/2026
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : requestType === "approved-booked" || requestType === "approved-pending" ? (
                            <>
                              {/* Approved Layout - 2 Column Grid */}
                              <div className="grid grid-cols-2 gap-2 w-full">
                                {/* Left Column */}
                                <div className="flex flex-col gap-[8px] min-w-0">
                                  {/* Product Category */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <div className="h-[11.826px] w-[11.235px]">
                                        <svg
                                          className="block size-full"
                                          fill="none"
                                          preserveAspectRatio="none"
                                          viewBox="0 0 12 12"
                                        >
                                          <path
                                            d={svgPathsStatus.p3f79a0f0}
                                            fill="#262626"
                                          />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">
                                          Product Category
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">
                                          {request.productCategory}
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Products */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <div className="h-[9.6px] w-[12px]">
                                        <svg
                                          className="block size-full"
                                          fill="none"
                                          preserveAspectRatio="none"
                                          viewBox="0 0 12 10"
                                        >
                                          <path
                                            d={svgPathsStatus.p28255980}
                                            fill="#262626"
                                          />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">
                                          Products
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">
                                          {request.product}
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Philosophy */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <div className="h-[11.492px] w-[8.044px]">
                                        <svg
                                          className="block size-full"
                                          fill="none"
                                          preserveAspectRatio="none"
                                          viewBox="0 0 9 12"
                                        >
                                          <g clipPath="url(#clip0_180_4925)">
                                            <path
                                              d={svgPathsStatus.peba1a00}
                                              fill="#262626"
                                            />
                                          </g>
                                          <defs>
                                            <clipPath id="clip0_180_4925">
                                              <rect
                                                fill="white"
                                                height="11.492"
                                                width="8.044"
                                              />
                                            </clipPath>
                                          </defs>
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">
                                          Philosophy
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">
                                          {request.approach}
                                        </p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.orSettings || "Hospital"}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.typeOfVisit || "In Person"}</p>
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
                                        <p className="leading-[normal] whitespace-pre">
                                          Event Date
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">
                                          {request.eventDate}
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* EID */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <Hash className="h-3 w-3 text-[#262626]" />
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">
                                          EID
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">
                                          {request.eventId}
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Sales Rep */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <UserCheck className="h-3 w-3 text-[#262626]" />
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">
                                          Sales Rep
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">
                                          {request.salesRep}
                                        </p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] truncate max-w-[140px]">
                                        {request.cventUrl ? (
                                          <a href={request.cventUrl} target="_blank" rel="noopener noreferrer" className="leading-[normal] truncate block text-[#005587] hover:underline">
                                            {request.cventUrl}
                                          </a>
                                        ) : (
                                          <p className="leading-[normal] whitespace-pre">—</p>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Agency Reference Number - Only for approved-booked */}
                                  {requestType === "approved-booked" && (
                                    <div className="flex flex-col gap-px">
                                      <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                        <FileCheck className="h-3 w-3 text-[#262626]" />
                                        <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                          <p className="leading-[normal] whitespace-pre">Agency Reference Number</p>
                                        </div>
                                      </div>
                                      <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                        <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                          <p className="leading-[normal] whitespace-pre">{request.agencyRefNumber || "AGN-2026-04782"}</p>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                </div>
                              </div>

                              {/* Site Details - Full Width */}
                              <div className="flex flex-col gap-px w-full pt-[8px]">
                                <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                  <div className="h-[10px] w-[10px]">
                                    <svg
                                      className="block size-full"
                                      fill="none"
                                      preserveAspectRatio="none"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d={svgPathsStatus.p3cf0df0}
                                        stroke="#303030"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.2"
                                      />
                                      <path
                                        d={svgPathsStatus.p21cb9c80}
                                        stroke="#303030"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.2"
                                      />
                                    </svg>
                                  </div>
                                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                    <p className="leading-[normal] whitespace-pre">
                                      Site Details
                                    </p>
                                  </div>
                                </div>
                                <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                  <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                    <p className="leading-[normal] whitespace-pre">
                                      {request.siteDetails}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              {/* Submitted Date */}
                              <div className="flex flex-col gap-[10px] items-start justify-center pb-[4px] pt-[14px] w-full">
                                <div className="flex flex-col gap-[10px] items-start px-[10px]">
                                  <div className="flex gap-1 items-center rounded-xl w-full">
                                    <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] opacity-50 text-[#303030] text-[12px] text-nowrap">
                                      <p className="leading-[normal] whitespace-pre">
                                        Submitted: {request.submittedDate}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : requestType === "rejected" ? (
                            <>
                              {/* Rejected Layout - Similar to Submitted but with action buttons */}
                              <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
                                {/* Left Column */}
                                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                                  {/* Event Date */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <Calendar className="h-3 w-3 text-[#262626]" />
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Event Date</p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.eventDate}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Philosophy */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0 max-w-[160px]">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <div className="h-[11.492px] relative shrink-0 w-[8.044px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 12">
                                          <g clipPath="url(#clip0_rejected_approach)">
                                            <path d={svgPathsStatus.peba1a00} fill="#262626" />
                                          </g>
                                          <defs>
                                            <clipPath id="clip0_rejected_approach">
                                              <rect fill="white" height="11.492" width="8.044" />
                                            </clipPath>
                                          </defs>
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Philosophy</p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0 w-full">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] truncate w-full">
                                        <p className="leading-[normal] truncate">{request.approach}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* OR Settings */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <Building2 className="h-3 w-3 text-[#262626]" />
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">OR Settings</p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.orSettings || "Hospital"}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Type of Visit */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <Route className="h-3 w-3 text-[#262626]" />
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Type of Visit</p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.typeOfVisit || "In Person"}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Right Column */}
                                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
                                  {/* Product Category */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <div className="h-[11.826px] relative shrink-0 w-[11.235px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                                          <path d={svgPathsStatus.p3f79a0f0} fill="#262626" />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Product Category</p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.productCategory}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Products */}
                                  <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <div className="h-[9.6px] relative shrink-0 w-[12px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 10">
                                          <path d={svgPathsStatus.p28255980} fill="#262626" />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Products</p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex gap-1 items-center pb-[2px] pt-[4px] px-[8px] relative rounded-xl shrink-0">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">Product XY</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Site Details */}
                                  <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
                                    <div className="bg-[#E8EEF3] box-border content-stretch flex gap-1 items-center justify-center px-[8px] py-[4px] relative rounded-xl shrink-0">
                                      <div className="relative shrink-0 size-[10px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                                          <path d={svgPathsStatus.p3cf0df0} stroke="#303030" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                          <path d={svgPathsStatus.p21cb9c80} stroke="#303030" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Site Details</p>
                                      </div>
                                    </div>
                                    <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[10px] py-0 relative shrink-0">
                                      <div className="content-stretch flex gap-1 items-center relative rounded-xl shrink-0 w-full">
                                        <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] relative shrink-0 text-[#303030] text-[12px] text-nowrap">
                                          <p className="leading-[normal] whitespace-pre">{request.siteDetails}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex flex-row items-center justify-between gap-3 w-full pt-[14px]">

                                <button
                                  onClick={() => setRejectionModalRequest(request)}
                                  className="flex items-center gap-1.5 bg-[#E8EEF3] text-[#140B42] px-4 py-[8px] rounded-[4px] border border-[#140B42] hover:bg-[#dce4eb] transition-colors ml-auto"
                                >
                                  <MessageSquareX className="h-3.5 w-3.5" />
                                  <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] font-bold leading-[normal]">Rejection Comment</span>
                                </button>
                              </div>
                            </>
                          ) : requestType === "completed" ? (
                            <>
                              {/* Completed Layout - 2 Column Grid */}
                              <div className="grid grid-cols-2 gap-2 w-full">
                                {/* Left Column */}
                                <div className="flex flex-col gap-[8px] min-w-0">
                                  {/* Product Category */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <div className="h-[11.826px] w-[11.235px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                                          <path d={svgPathsStatus.p3f79a0f0} fill="#262626" />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Product Category</p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.productCategory}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Products */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <div className="h-[9.6px] w-[12px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 10">
                                          <path d={svgPathsStatus.p28255980} fill="#262626" />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Products</p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.product}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Philosophy */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <div className="h-[11.492px] w-[8.044px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 12">
                                          <g clipPath="url(#clip0_completed_philosophy)">
                                            <path d={svgPathsStatus.peba1a00} fill="#262626" />
                                          </g>
                                          <defs>
                                            <clipPath id="clip0_completed_philosophy">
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.approach}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.orSettings || "Hospital"}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.typeOfVisit || "In Person"}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.eventDate}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.eventId}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.salesRep}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] truncate max-w-[140px]">
                                        {request.cventUrl ? (
                                          <a href={request.cventUrl} target="_blank" rel="noopener noreferrer" className="leading-[normal] truncate block text-[#005587] hover:underline">
                                            {request.cventUrl}
                                          </a>
                                        ) : (
                                          <p className="leading-[normal] whitespace-pre">—</p>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Agency Reference Number */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <FileCheck className="h-3 w-3 text-[#262626]" />
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Agency Reference Number</p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.agencyRefNumber || "—"}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Site Details - Full Width */}
                              <div className="flex flex-col gap-px w-full pt-[8px]">
                                <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                  <div className="h-[10px] w-[10px]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                                      <path d={svgPathsStatus.p3cf0df0} stroke="#303030" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                      <path d={svgPathsStatus.p21cb9c80} stroke="#303030" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                    </svg>
                                  </div>
                                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                    <p className="leading-[normal] whitespace-pre">Site Details</p>
                                  </div>
                                </div>
                                <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                  <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                    <p className="leading-[normal] whitespace-pre">{request.siteDetails}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Submitted Date */}
                              <div className="flex flex-col gap-[10px] items-start justify-center pb-[4px] pt-[14px] w-full">
                                <div className="flex flex-col gap-[10px] items-start px-[10px]">
                                  <div className="flex gap-1 items-center rounded-xl w-full">
                                    <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] opacity-50 text-[#303030] text-[12px] text-nowrap">
                                      <p className="leading-[normal] whitespace-pre">Submitted: {request.submittedDate}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : requestType === "cancelled" ? (
                            <>
                              {/* Cancelled Layout - 2 Column Grid */}
                              <div className="grid grid-cols-2 gap-2 w-full">
                                {/* Left Column */}
                                <div className="flex flex-col gap-[8px] min-w-0">
                                  {/* Product Category */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <div className="h-[11.826px] w-[11.235px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                                          <path d={svgPathsStatus.p3f79a0f0} fill="#262626" />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Product Category</p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.productCategory}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Products */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <div className="h-[9.6px] w-[12px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 10">
                                          <path d={svgPathsStatus.p28255980} fill="#262626" />
                                        </svg>
                                      </div>
                                      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                        <p className="leading-[normal] whitespace-pre">Products</p>
                                      </div>
                                    </div>
                                    <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.product}</p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Philosophy */}
                                  <div className="flex flex-col gap-px">
                                    <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                      <div className="h-[11.492px] w-[8.044px]">
                                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 12">
                                          <g clipPath="url(#clip0_cancelled_philosophy)">
                                            <path d={svgPathsStatus.peba1a00} fill="#262626" />
                                          </g>
                                          <defs>
                                            <clipPath id="clip0_cancelled_philosophy">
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.approach}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.orSettings || "Hospital"}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.typeOfVisit || "In Person"}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.eventDate}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.eventId}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                        <p className="leading-[normal] whitespace-pre">{request.salesRep}</p>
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
                                      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] truncate max-w-[140px]">
                                        {request.cventUrl ? (
                                          <a href={request.cventUrl} target="_blank" rel="noopener noreferrer" className="leading-[normal] truncate block text-[#005587] hover:underline">
                                            {request.cventUrl}
                                          </a>
                                        ) : (
                                          <p className="leading-[normal] whitespace-pre">—</p>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Site Details - Full Width */}
                              <div className="flex flex-col gap-px w-full pt-[8px]">
                                <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                                  <div className="h-[10px] w-[10px]">
                                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                                      <path d={svgPathsStatus.p3cf0df0} stroke="#303030" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                      <path d={svgPathsStatus.p21cb9c80} stroke="#303030" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                                    </svg>
                                  </div>
                                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                                    <p className="leading-[normal] whitespace-pre">Site Details</p>
                                  </div>
                                </div>
                                <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                                  <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap">
                                    <p className="leading-[normal] whitespace-pre">{request.siteDetails}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Cancellation Details Button */}
                              <div className="flex flex-col gap-[10px] items-start w-full pt-[14px]">
                                <button
                                  onClick={() => setCancellationModalRequest(request)}
                                  className="flex items-center gap-1.5 bg-white text-[#140B42] border border-[#140B42] px-4 py-[8px] rounded-[4px] hover:bg-[#f0eef5] transition-colors w-full justify-center"
                                >
                                  <Ban className="h-3.5 w-3.5" />
                                  <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] font-bold leading-[normal]">Cancellation Details</span>
                                </button>
                              </div>

                              {/* Submitted Date */}
                              <div className="flex flex-col gap-[10px] items-start justify-center pb-[4px] pt-[10px] w-full">
                                <div className="flex flex-col gap-[10px] items-start px-[10px]">
                                  <div className="flex gap-1 items-center rounded-xl w-full">
                                    <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] opacity-50 text-[#303030] text-[12px] text-nowrap">
                                      <p className="leading-[normal] whitespace-pre">Submitted: {request.submittedDate}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : (
                            /* Original Layout for Other Request Types */
                            <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-between p-0 relative shrink-0 w-full">
                              <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                                <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
                                  <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                                    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
                                      {/* Event Date */}
                                      <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
                                        <div className="bg-[#E8EEF3] box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0">
                                          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                                            <p className="block leading-[normal] whitespace-pre">
                                              Event Date
                                            </p>
                                          </div>
                                        </div>
                                        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0">
                                          <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                                            <p className="block leading-[normal] whitespace-pre">
                                              {
                                                request.eventDate
                                              }
                                            </p>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Product Category */}
                                      <div className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0">
                                        <div className="bg-[#E8EEF3] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0">
                                          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                                            <p className="block leading-[normal] whitespace-pre">
                                              Product Category
                                            </p>
                                          </div>
                                        </div>
                                        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0">
                                          <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                                            <p className="block leading-[normal] whitespace-pre">
                                              {
                                                request.productCategory
                                              }
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Second row - Philosophy */}
                                    <div className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0 min-h-[60px] overflow-visible">
                                      <div className="bg-[#E8EEF3] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2.5 py-1 relative rounded-xl shrink-0">
                                        <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                                          <p className="block leading-[normal] whitespace-pre">
                                            Philosophy
                                          </p>
                                        </div>
                                      </div>
                                      <div className="box-border content-stretch flex flex-row gap-1 items-start justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0 w-full overflow-visible">
                                        <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-visible relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                                          <p className="block leading-[normal] whitespace-normal overflow-visible break-words">
                                            {request.approach}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      {selectedSurgeon && (
        <ProfileModal
          isOpen={isProfileModalOpen}
          onClose={handleCloseModal}
          surgeon={selectedSurgeon}
        />
      )}

      {/* Rejection Comment Modal */}
      <RejectionCommentModal
        isOpen={!!rejectionModalRequest}
        onClose={() => setRejectionModalRequest(null)}
        surgeonName={rejectionModalRequest?.name || ""}
        rejectionComment={rejectionModalRequest?.rejectionComment || ""}
        eventDate={rejectionModalRequest?.eventDate}
        product={rejectionModalRequest?.product}
        productCategory={rejectionModalRequest?.productCategory}
      />

      {/* Cancellation Details Modal */}
      <CancellationDetailsModal
        isOpen={!!cancellationModalRequest}
        onClose={() => setCancellationModalRequest(null)}
        surgeonName={cancellationModalRequest?.name || ""}
        cancellationComment={cancellationModalRequest?.cancellationComment || ""}
        cancellationDate={cancellationModalRequest?.cancellationDate || ""}
        eventDate={cancellationModalRequest?.eventDate}
        product={cancellationModalRequest?.product}
        productCategory={cancellationModalRequest?.productCategory}
      />
    </div>
  );
}