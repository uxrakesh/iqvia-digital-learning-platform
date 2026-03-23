import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ProfileDropdown } from "./ProfileDropdown";
import { ProfileModal } from "./ProfileModal";
import { Logo } from "./Logo";
import AccountCircle24DpE8EaedFill1Wght400Grad0Opsz24 from "../imports/AccountCircle24DpE8EaedFill1Wght400Grad0Opsz24";
import { HelpCircle } from "lucide-react";
import imgEllipse33 from "figma:asset/39705cbeb18a8b5362c0aff3c66a95bf9f02fbb8.png";
import imgEllipse34 from "figma:asset/b60481248b2291d41dea7c821a5cc65bf02b695a.png";
import imgEllipse35 from "figma:asset/d0962bfe098075a156a92755b783f6d8acc65fb6.png";
import imgEllipse36 from "figma:asset/638b15200d09e6bafbb813571f5d676194d17eba.png";
import imgEllipse37 from "figma:asset/41dbbd8225ecd09f30b32f9a4d6f174b03f75fe3.png";
import imgEllipse38 from "figma:asset/00fd016a8a3c41ec51f27fa6eb7a7a2227eab620.png";
import imgEllipse39 from "figma:asset/dbe47753c4a39f22cd187905c37d9c45c32387cb.png";
import imgEllipse40 from "figma:asset/5d7665662d75515e57a87a8ccaae54908cb1bbf7.png";
import imgEllipse41 from "figma:asset/e67e37d48db970febb1d4457b2223323262df052.png";
import imgEllipse42 from "figma:asset/43b437fd861bb141346e290ade3b33228bb69468.png";

interface ExistingRequestsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onRequestNew?: () => void;
}

type RequestType = 'submitted' | 'approved-booked' | 'approved-pending' | 'rejected' | 'cancelled' | 'completed';

// Sample data for different request types
const requestsData = {
  submitted: [
    {
      id: 1,
      name: "Courtney Henry",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse33
    },
    {
      id: 2,
      name: "Jerome Bell",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "775 Rolling Green Rd.",
      image: imgEllipse34
    },
    {
      id: 3,
      name: "Devon Lane",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "3605 Parker Rd.",
      image: imgEllipse35
    },
    {
      id: 4,
      name: "Eleanor Pena",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "3605 Parker Rd.",
      image: imgEllipse36
    },
    {
      id: 5,
      name: "Leslie Alexander",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "3890 Poplar Dr.",
      image: imgEllipse37
    },
    {
      id: 6,
      name: "Kristin Watson",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse38
    },
    {
      id: 7,
      name: "Guy Hawkins",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "7529 E. Pecan St.",
      image: imgEllipse39
    },
    {
      id: 8,
      name: "Robert Fox",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "775 Rolling Green Rd.",
      image: imgEllipse40
    },
    {
      id: 9,
      name: "Jenny Wilson",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Submitted",
      siteDetails: "8080 Railroad St.",
      image: imgEllipse41
    }
  ],
  'approved-booked': [
    {
      id: 10,
      name: "Leslie Alexander",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse33
    },
    {
      id: 11,
      name: "Savannah Nguyen",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse34
    },
    {
      id: 12,
      name: "Kathryn Murphy",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse35
    },
    {
      id: 13,
      name: "Kristin Watson",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse36
    },
    {
      id: 14,
      name: "Cody Fisher",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse37
    },
    {
      id: 15,
      name: "Dianne Russell",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse38
    },
    {
      id: 16,
      name: "Esther Howard",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse39
    },
    {
      id: 17,
      name: "Jerome Bell",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse40
    },
    {
      id: 18,
      name: "Courtney Henry",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse41
    },
    {
      id: 19,
      name: "Ralph Edwards",
      specialty: "Orthopaedic Surgeon",
      eventDate: "17 Sep 2026",
      productCategory: "Knee",
      product: "Product XY",
      approach: "Robotic knee replacement Posterior",
      status: "Approved & Travel Booked",
      siteDetails: "8558 Green Rd.",
      image: imgEllipse42
    }
  ],
  'approved-pending': [],
  rejected: [],
  cancelled: [],
  completed: []
};

function ComponentsNavbar({ onNavigateToProfile, onLogout }: { onNavigateToProfile?: () => void; onLogout?: () => void }) {
  return (
    <div
      className="box-border content-stretch flex flex-row h-[60px] items-start justify-start p-0 shrink-0 sticky top-0 w-full z-50 backdrop-blur-xl"
      data-name="Components / Navbar"
    >
      <div
        className="basis-0 glass-card grow h-full min-h-px min-w-px relative shrink-0 border-b border-white/20"
        data-name="Navbar"
      >
        <div className="relative size-full">
          <div className="box-border content-stretch flex flex-row items-start justify-between px-[21px] py-4 relative size-full">
            <div className="mt-[6px]"><Logo /></div>
            <div className="flex items-center justify-center max-w-6 relative shrink-0">
              {onLogout ? (
                <ProfileDropdown 
                  onNavigateToProfile={onNavigateToProfile || (() => console.log('No profile navigation provided'))}
                  onLogout={onLogout}
                />
              ) : (
                <div className="size-6">
                  <AccountCircle24DpE8EaedFill1Wght400Grad0Opsz24 />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TabsHeader({ onRequestNew }: { onRequestNew?: () => void }) {
  return (
    <div className="pill-shadow glass-card rounded-2xl p-4 mb-2 border-b-2 border-[#005587]" style={{ boxShadow: '0 8px 32px 0 rgba(20, 11, 66, 0.08)' }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
          <h2 className="text-[#140B42] text-base font-bold font-['Noto_Sans',_sans-serif]">
            Existing Requests
          </h2>
        </div>
        <button 
          onClick={onRequestNew}
          className="glossy-button text-white px-4 py-2.5 rounded-xl text-sm font-bold"
        >
          New Request
        </button>
      </div>
    </div>
  );
}

function SelectTypeDropdown({ value, onValueChange }: { value: RequestType; onValueChange: (value: RequestType) => void }) {
  const requestTypeOptions = [
    { value: 'submitted' as RequestType, label: 'Submitted' },
    { value: 'approved-booked' as RequestType, label: 'Approved & Travel Booked' },
    { value: 'approved-pending' as RequestType, label: 'Approved & Travel Pending' },
    { value: 'rejected' as RequestType, label: 'Rejected' },
    { value: 'cancelled' as RequestType, label: 'Cancelled' },
    { value: 'completed' as RequestType, label: 'Completed' }
  ];

  return (
    <div className="pill-shadow glass-card relative shrink-0 w-full rounded-2xl" style={{ boxShadow: '0 8px 32px 0 rgba(20, 11, 66, 0.08)' }}>
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-10 items-center justify-start px-4 py-2.5 relative w-full">
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#535353] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Select Type</p>
          </div>
          <div className="basis-0 box-border content-stretch flex flex-col gap-1 grow items-start justify-start max-w-[420px] min-h-px min-w-40 p-0 relative shrink-0">
            <Select value={value} onValueChange={onValueChange}>
              <SelectTrigger className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-xl px-2.5 py-2.5 h-auto text-[14px] hover:bg-white/90 hover:border-[#005587] transition-all">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {requestTypeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}

function RequestHeader({ requestType }: { requestType: RequestType }) {
  const getHeaderText = (type: RequestType) => {
    switch (type) {
      case 'submitted':
        return 'Submitted Requests';
      case 'approved-booked':
        return 'Approved Requests';
      case 'approved-pending':
        return 'Approved & Travel Pending Requests';
      case 'rejected':
        return 'Rejected Requests';
      case 'cancelled':
        return 'Cancelled Requests';
      case 'completed':
        return 'Completed Requests';
      default:
        return 'Requests';
    }
  };

  return (
    <div className="pill-shadow glass-card relative shrink-0 w-full rounded-2xl overflow-hidden" style={{ boxShadow: '0 8px 32px 0 rgba(20, 11, 66, 0.08)' }}>
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start px-4 py-2.5 relative w-full">
          <div className="box-border content-stretch flex flex-row items-center justify-between max-h-[50px] p-0 relative shrink-0 w-full">
            <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[14px] text-left text-nowrap">
              <p className="block leading-[1.831] whitespace-pre font-bold">
                {getHeaderText(requestType)}
              </p>
            </div>
            <div className="bg-[#ffffff] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded shrink-0 cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="absolute border border-[#140B42] border-solid inset-0 pointer-events-none rounded" />
              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[12px] text-left text-nowrap">
                <p className="block leading-[1.831] whitespace-pre font-bold">
                  Need Help
                </p>
              </div>
              <HelpCircle className="w-[13px] h-[13px] text-[#140B42]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchBar({ searchTerm, onSearchChange }: { searchTerm: string; onSearchChange: (value: string) => void }) {
  return (
    <div className="pill-shadow glass-card shrink-0 w-full rounded-2xl" style={{ boxShadow: '0 8px 32px 0 rgba(20, 11, 66, 0.08)' }}>
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-4 py-2.5 relative w-full">
          <div className="box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative rounded shrink-0 w-full">
            <div className="bg-white/70 backdrop-blur-sm box-border content-stretch flex flex-col gap-1 items-start justify-start min-w-40 p-0 relative rounded-xl shrink-0 w-full border-2 border-[#D1D5DB] hover:bg-white/90 hover:border-[#005587] transition-all">
              <div className="relative rounded-xl shrink-0 w-full">
                <div className="flex flex-row items-center relative size-full">
                  <div className="box-border content-stretch flex flex-row items-center justify-between pl-3 pr-3.5 py-2.5 relative w-full">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder="Search requests..."
                      className="flex-1 font-['Noto_Sans',_sans-serif] text-[#303030] text-[13px] bg-transparent border-none outline-none placeholder:text-[#999999]"
                    />
                    <div className="h-[14px] relative shrink-0 w-[14px]">
                      <svg
                        className="block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 12 12"
                      >
                        <path
                          d={svgPaths.p8d981f0}
                          fill="var(--fill-0, #898989)"
                          stroke="var(--stroke-0, #898989)"
                          strokeWidth="0.5"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RequestCard({ request, onViewProfile }: { request: any; onViewProfile: () => void }) {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shadow-[0px_0px_10px_0px_rgba(0,0,0,0.13)] shrink-0 w-full"
      data-name="Components / Request Status"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-visible relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full overflow-visible">
          
          {/* Header with doctor info */}
          <div className="box-border content-stretch flex flex-row items-center justify-between p-0 relative shrink-0 w-full">
            <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
              <div className="relative shrink-0 size-10">
                <img
                  className="block max-w-none size-full rounded-full"
                  height="40"
                  src={request.image}
                  width="40"
                  alt={request.name}
                />
              </div>
              <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
                <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
                  <p className="block leading-[normal] text-nowrap whitespace-pre font-bold">
                    {request.name}
                  </p>
                </div>
                <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
                  <p className="block leading-[20px] text-nowrap whitespace-pre">
                    {request.specialty}
                  </p>
                </div>
              </div>
            </div>
            <button 
              onClick={onViewProfile}
              className="bg-[#E8EEF3] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0 hover:bg-[#d8d8e0] transition-colors"
            >
              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[12px] text-left text-nowrap">
                <p className="block leading-[normal] whitespace-pre font-bold">View Profile</p>
              </div>
            </button>
          </div>

          {/* Divider */}
          <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full">
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute border-[#c1c1c1] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
            </div>
          </div>

          {/* Details section */}
          <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-between p-0 relative shrink-0 w-full">
            <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
              
              {/* First row */}
              <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
                <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                  <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
                    
                    {/* Event Date */}
                    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
                      <div className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0">
                        <div className="h-[11.25px] relative shrink-0 w-[10.125px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 12">
                            <path d={svgPaths.p2f1aa810} fill="var(--fill-0, #262626)" />
                          </svg>
                        </div>
                        <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                          <p className="block leading-[normal] whitespace-pre">Event Date</p>
                        </div>
                      </div>
                      <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0">
                        <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                          <p className="block leading-[normal] whitespace-pre">{request.eventDate}</p>
                        </div>
                      </div>
                    </div>

                    {/* Product Category */}
                    <div className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0">
                      <div className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0">
                        <div className="h-[11.826px] relative shrink-0 w-[11.235px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                            <path d={svgPaths.p3f79a0f0} fill="var(--fill-0, #374151)" />
                          </svg>
                        </div>
                        <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                          <p className="block leading-[normal] whitespace-pre">Product Category</p>
                        </div>
                      </div>
                      <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0">
                        <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                          <p className="block leading-[normal] whitespace-pre">{request.productCategory}</p>
                        </div>
                      </div>
                    </div>

                    {/* Product */}
                    <div className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0">
                      <div className="bg-gray-100 relative rounded-xl shrink-0 w-full">
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
                            <div className="h-[9.6px] relative shrink-0 w-[12px]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 10">
                                <path d={svgPaths.p28255980} fill="var(--fill-0, #374151)" />
                              </svg>
                            </div>
                            <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                              <p className="block leading-[normal] whitespace-pre">Product</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
                        <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                          <p className="block leading-[normal] whitespace-pre">{request.product}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Second row */}
              <div className="[flex-flow:wrap] box-border content-start flex gap-4 items-start justify-start p-0 relative shrink-0 w-full">
                
                {/* Approach */}
                <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0">
                  <div className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0">
                    <div className="h-[9.6px] relative shrink-0 w-[12px]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 10">
                        <path d={svgPaths.p28255980} fill="var(--fill-0, #374151)" />
                      </svg>
                    </div>
                    <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                      <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
                        Approach, Technique and Philosophies
                      </p>
                    </div>
                  </div>
                  <div className="relative shrink-0 w-full">
                    <div className="relative size-full">
                      <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
                        <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-visible relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                          <p className="block leading-[normal] whitespace-normal overflow-visible break-words">
                            {request.approach}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0">
                  <div className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0">
                    <div className="h-[9.045px] relative shrink-0 w-3">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 10">
                        <path d={svgPaths.p1a0b1800} fill="var(--fill-0, #1F2937)" />
                      </svg>
                    </div>
                    <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                      <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">Status</p>
                    </div>
                  </div>
                  <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
                    <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                      <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">{request.status}</p>
                    </div>
                  </div>
                </div>

                {/* Site Details */}
                <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0">
                  <div className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0">
                    <div className="relative shrink-0 size-2.5">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                        <path d={svgPaths.p3cf0df0} stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                        <path d={svgPaths.p21cb9c80} stroke="var(--stroke-0, #303030)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                      </svg>
                    </div>
                    <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                      <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">Site Details</p>
                    </div>
                  </div>
                  <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
                    <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
                      <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">{request.siteDetails}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExistingRequests({ onNavigateToProfile, onLogout, onRequestNew }: ExistingRequestsProps) {
  const [selectedType, setSelectedType] = useState<RequestType>('submitted');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter requests based on search term
  const filteredRequests = requestsData[selectedType].filter(request =>
    request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.siteDetails.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gradient-to-br from-[#E8EEF3] via-[#F7F7F7] to-[#E8EEF3] box-border content-stretch flex flex-col items-center justify-start p-0 relative min-h-screen w-full">
      <div className="basis-0 box-border content-stretch flex flex-col grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
        <ComponentsNavbar onNavigateToProfile={onNavigateToProfile} onLogout={onLogout} />
        
        <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
          <div className="overflow-x-clip overflow-y-auto relative size-full bg-[#E8EEF3]">
            <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start pb-4 pt-0 px-4 relative size-full max-w-6xl mx-auto bg-gradient-to-br from-[#f8f9fb] via-white to-[#f0f4f8]">
              
              {/* Header */}
              <div className="glass-card rounded-none p-4 mb-2 sticky top-0 w-[calc(100%+2rem)] z-10 -mx-4" style={{ boxShadow: '0 8px 32px 0 rgba(20, 11, 66, 0.08)' }}>
                <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative size-full">
                  <TabsHeader onRequestNew={onRequestNew} />
                  <SelectTypeDropdown value={selectedType} onValueChange={setSelectedType} />
                </div>
              </div>

              {/* Search Header */}
              <RequestHeader requestType={selectedType} />
              <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

              {/* Results container */}
              <div className="basis-0 glass-card grow min-h-px min-w-px relative rounded-2xl shrink-0 w-full">
                <div className="flex flex-row items-center relative size-full">
                  <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0 pt-4 px-4 relative size-full">
                    <div className="basis-0 box-border content-stretch flex flex-col gap-2 grow h-full items-center justify-start min-h-px min-w-px overflow-x-clip overflow-y-auto p-0 relative shrink-0">
                      {filteredRequests.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl justify-items-center">
                          {filteredRequests.map((request) => (
                            <RequestCard key={request.id} request={request} />
                          ))}
                        </div>
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <div className="text-center">
                            <p className="text-gray-500 text-lg mb-2">
                              {searchTerm 
                                ? `No results found for "${searchTerm}"` 
                                : `No ${selectedType.replace('-', ' & ')} requests found`
                              }
                            </p>
                            {searchTerm && (
                              <button 
                                onClick={() => setSearchTerm('')}
                                className="text-[#140B42] hover:text-[#0D0830] underline"
                              >
                                Clear search
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}