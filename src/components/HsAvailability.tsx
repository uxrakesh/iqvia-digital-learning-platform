import { useState } from "react";
import { Logo } from "./Logo";
import { ProfileDropdown } from "./ProfileDropdown";
import { ProfileModal } from "./ProfileModal";
import { EditHostSurgeonModal } from "./EditHostSurgeonModal";
import { ModifyAvailabilityModal } from "./ModifyAvailabilityModal";
import { Button } from "./ui/button";
import { Search, ChevronDown, Edit } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface HsAvailabilityProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToProfileManagement?: () => void;
  onNavigateToEventManagement?: () => void;
  onNavigateToSiteDetails?: () => void;
  onNavigateToHsAvailability?: () => void;
  onNavigateToEventReports?: () => void;
}

// Mock data for host surgeons
const mockSurgeons = [
  { lastName: "Angel", firstName: "Gladys", email: "michelle.rivera@example.com", npi: "52152", siteDetail: "775 Rolling Green Rd." },
  { lastName: "Ann", firstName: "Colleen", email: "georgia.young@example.com", npi: "65563", siteDetail: "3605 Parker Rd." },
  { lastName: "Arlene", firstName: "Darlene", email: "kenzi.lawson@example.com", npi: "85486", siteDetail: "3890 Poplar Dr." },
  { lastName: "Arlene", firstName: "Philip", email: "willie.jennings@example.com", npi: "25138", siteDetail: "8080 Railroad St." },
  { lastName: "Arthur", firstName: "Dianne", email: "michael.mitc@example.com", npi: "62639", siteDetail: "7529 E. Pecan St." },
  { lastName: "Aubrey", firstName: "Ronald", email: "jessica.hanson@example.com", npi: "48144", siteDetail: "3890 Poplar Dr." },
  { lastName: "Cameron", firstName: "Dianne", email: "michael.mitc@example.com", npi: "12473", siteDetail: "8558 Green Rd." },
  { lastName: "Cody", firstName: "Ronald", email: "jessica.hanson@example.com", npi: "30321", siteDetail: "8558 Green Rd." },
];

export default function HsAvailability({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
  onNavigateToProfileManagement,
  onNavigateToEventManagement,
  onNavigateToSiteDetails,
  onNavigateToHsAvailability,
  onNavigateToEventReports,
}: HsAvailabilityProps) {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isEditHostSurgeonModalOpen, setIsEditHostSurgeonModalOpen] = useState(false);
  const [isModifyAvailabilityModalOpen, setIsModifyAvailabilityModalOpen] = useState(false);
  const [selectedSurgeonForEdit, setSelectedSurgeonForEdit] = useState<typeof mockSurgeons[0] | null>(null);
  const [selectedDropdown, setSelectedDropdown] = useState("HS-Availability");
  const [activeTab, setActiveTab] = useState<"manage" | "surgeon">("manage");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Filter surgeons based on search query
  const filteredSurgeons = mockSurgeons.filter((surgeon) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      surgeon.lastName.toLowerCase().includes(searchLower) ||
      surgeon.firstName.toLowerCase().includes(searchLower) ||
      surgeon.email.toLowerCase().includes(searchLower) ||
      surgeon.npi.includes(searchQuery) ||
      surgeon.siteDetail.toLowerCase().includes(searchLower)
    );
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredSurgeons.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSurgeons = filteredSurgeons.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="flex flex-col min-h-screen bg-[#E8EEF3]">
      {/* Navbar */}
      <div className="bg-white border-b border-[#cacaca] shrink-0 w-full sticky top-0 z-10">
        <div className="navbar-wrap">
          {/* Logo Section */}
          <button onClick={onNavigateToHome} className="cursor-pointer">
            <div className="mt-[6px]"><Logo /></div>
          </button>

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
                  onNavigateToEventManagement?.();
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
                <DropdownMenuItem onClick={() => setSelectedDropdown("HS-Availability")}>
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
        {/* Navigation Tabs */}
        <div className="bg-white/80 backdrop-blur-sm rounded-none p-4 mb-2 shadow-sm">
          <div className="glass-card rounded-2xl py-2 px-4 border-b-2 border-[#005587]">
            <div className="flex items-center gap-3">
              <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
              <button
                onClick={() => setActiveTab("manage")}
                className={`font-bold text-[#140B42] text-base ${
                  activeTab === "manage" ? "" : "opacity-60"
                }`}
              >
                Manage Host Surgeon Availability
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-transparent">
        {/* Section Header */}
        <div className="bg-transparent px-5 pt-4 shrink-0">
          <h2 className="text-[rgba(62,62,62,1)] text-[14px]">
            Host Surgeons Profiles
          </h2>
        </div>

        <div className="px-5 py-4 flex flex-col h-full bg-transparent">
          {/* Search Box */}
          <div className="mb-4 shrink-0">
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 size-5 flex items-center justify-center z-10">
                <Search className="size-4 text-[#898989]" />
              </div>
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1); // Reset to first page on search
                }}
                className="w-full bg-white/80 backdrop-blur-sm border border-[#4080A5]/30 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#140B42] placeholder:text-[#898989] focus:outline-none focus:ring-2 focus:ring-[#005587] focus:border-[#005587] transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Table Container - Scrollable */}
          <div className="flex-1 bg-white rounded-[4px] border border-[#dddddd] overflow-hidden flex flex-col">
            <div className="overflow-x-auto flex-1">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#E8EEF3] hover:bg-[#E8EEF3]">
                    <TableHead className="font-bold text-[#303030] uppercase text-[11px]">
                      LAST NAME
                    </TableHead>
                    <TableHead className="font-bold text-[#303030] uppercase text-[11px]">
                      FIRST NAME
                    </TableHead>
                    <TableHead className="font-bold text-[#303030] uppercase text-[11px]">
                      EMAIL ID
                    </TableHead>
                    <TableHead className="font-bold text-[#303030] uppercase text-[11px]">
                      NPI
                    </TableHead>
                    <TableHead className="font-bold text-[#303030] uppercase text-[11px]">
                      SITE DETAIL
                    </TableHead>
                    <TableHead className="font-bold text-[#303030] uppercase text-center text-[11px]">
                      EDIT AVAILABILITY
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedSurgeons.length > 0 ? (
                    paginatedSurgeons.map((surgeon, index) => (
                      <TableRow 
                        key={index} 
                        className={index % 2 === 0 ? "bg-[#f9f9f9] hover:bg-[#f9f9f9]" : "hover:bg-[#f9f9f9]"}
                      >
                        <TableCell className="text-[#303030] text-[12px]">
                          {surgeon.lastName}
                        </TableCell>
                        <TableCell className="text-[#303030] text-[12px]">
                          {surgeon.firstName}
                        </TableCell>
                        <TableCell className="text-[#303030] text-[12px]">
                          {surgeon.email}
                        </TableCell>
                        <TableCell className="text-[#303030] text-[12px]">
                          {surgeon.npi}
                        </TableCell>
                        <TableCell className="text-[#303030] text-[12px]">
                          {surgeon.siteDetail}
                        </TableCell>
                        <TableCell className="text-center">
                          <button
                            onClick={() => {
                              setSelectedSurgeonForEdit(surgeon);
                              setIsModifyAvailabilityModalOpen(true);
                            }}
                            className="inline-flex items-center justify-center p-1 hover:bg-[#E8EEF3] rounded transition-colors"
                          >
                            <Edit className="size-4 text-[#140B42]" />
                          </button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-[#898989] py-8">
                        No surgeons found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="border-t border-[#dddddd] p-4">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                    
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          onClick={() => setCurrentPage(page)}
                          isActive={currentPage === page}
                          className="cursor-pointer"
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    
                    <PaginationItem>
                      <PaginationNext
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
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

      {/* Edit Host Surgeon Modal */}
      <EditHostSurgeonModal
        isOpen={isEditHostSurgeonModalOpen}
        onClose={() => setIsEditHostSurgeonModalOpen(false)}
        surgeon={selectedSurgeonForEdit}
      />

      {/* Modify Availability Modal */}
      <ModifyAvailabilityModal
        isOpen={isModifyAvailabilityModalOpen}
        onClose={() => setIsModifyAvailabilityModalOpen(false)}
        surgeon={selectedSurgeonForEdit}
      />
    </div>
  );
}