import { useState } from "react";
import { Logo } from "./Logo";
import { ProfileDropdown } from "./ProfileDropdown";
import { ProfileModal } from "./ProfileModal";
import { EditSurgeonProfileModal } from "./EditSurgeonProfileModal";
import { AddSurgeonProfileModal } from "./AddSurgeonProfileModal";
import { Button } from "./ui/button";
import { Search, ChevronDown, Edit, Plus } from "lucide-react";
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

interface ProfileManagementProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToHostSurgeon?: () => void;
  onNavigateToEventManagement?: () => void;
  onNavigateToHsAvailability?: () => void;
  onNavigateToEventReports?: () => void;
  onNavigateToSiteDetails?: () => void;
}

// Sample surgeon profiles data
const surgeonProfilesData = [
  { id: 1, lastName: "ABC", firstName: "XYZgggg", email: "xyz@yopmail.com", npi: "9000000008" },
  { id: 2, lastName: "ant", firstName: "bin", email: "binoy@test.com", npi: "9000000024" },
  { id: 3, lastName: "Athertons", firstName: "Mikeal", email: "mikeatherton@testmail.com", npi: "7890123456" },
  { id: 4, lastName: "Bairstaw", firstName: "Johnny", email: "abc@testemail.com", npi: "8971231231" },
  { id: 5, lastName: "Bairstaw", firstName: "Johnny", email: "johnnybairstaw@testmail.com", npi: "8917613412" },
  { id: 6, lastName: "Bairstaws", firstName: "Johnnys", email: "Johnnybairstaw@testmail.com", npi: "1212782333" },
  { id: 7, lastName: "Barber", firstName: "Paul", email: "paulbarber@testmail.com", npi: "9000000021" },
  { id: 8, lastName: "Bell", firstName: "Ian", email: "ianbell@testmail.com", npi: "5632148523" },
  { id: 9, lastName: "Botham", firstName: "Ian", email: "ianbotham@testmail.com", npi: "1267127819" },
  { id: 10, lastName: "Broad", firstName: "Stuart", email: "stuartbroad@testmail.com", npi: "9000000014" },
];

export default function ProfileManagement({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
  onNavigateToHostSurgeon,
  onNavigateToEventManagement,
  onNavigateToHsAvailability,
  onNavigateToEventReports,
  onNavigateToSiteDetails,
}: ProfileManagementProps) {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isEditSurgeonProfileModalOpen, setIsEditSurgeonProfileModalOpen] = useState(false);
  const [isAddSurgeonProfileModalOpen, setIsAddSurgeonProfileModalOpen] = useState(false);
  const [selectedSurgeonForEdit, setSelectedSurgeonForEdit] = useState<typeof surgeonProfilesData[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDropdown, setSelectedDropdown] = useState("Profile Management");
  const itemsPerPage = 10;

  // Filter surgeons based on search
  const filteredSurgeons = surgeonProfilesData.filter((surgeon) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      surgeon.lastName.toLowerCase().includes(searchLower) ||
      surgeon.firstName.toLowerCase().includes(searchLower) ||
      surgeon.email.toLowerCase().includes(searchLower) ||
      surgeon.npi.includes(searchQuery)
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredSurgeons.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSurgeons = filteredSurgeons.slice(startIndex, endIndex);

  return (
    <div className="bg-[#E8EEF3] h-screen flex flex-col overflow-hidden">
      {/* Header/Navbar */}
      <div className="bg-white relative shrink-0 w-full border-b border-[gainsboro]">
        <div className="navbar-wrap">
          {/* Logo Section */}
          <div className="mt-[6px]"><Logo /></div>

          {/* Profile Management Dropdown */}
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
                <DropdownMenuItem onClick={() => setSelectedDropdown("Profile Management")}>
                  Profile Management
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => {
                  setSelectedDropdown("Reporting");
                  onNavigateToEventReports?.();
                }}>
                  Reporting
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
        {/* Page Title */}
        <div className="bg-white/80 backdrop-blur-sm rounded-none p-4 mb-2 shadow-sm sticky top-0 z-10">
          <div className="glass-card rounded-2xl py-2 px-4 border-b-2 border-[#005587]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
                <h2 className="text-[#140B42] text-base font-bold">
                  Profile Management
                </h2>
              </div>
              <button
                onClick={onNavigateToHostSurgeon}
                className="glossy-button text-white px-4 py-2.5 rounded-xl text-sm font-bold"
              >
                Host Surgeon
              </button>
            </div>
          </div>
        </div>

        {/* Requesting Surgeons Profiles Section */}
        <div className="flex-1 flex flex-col bg-transparent overflow-hidden">
          <div className="px-5 py-4 flex flex-col h-full">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#140B42] text-[14px]">
                Requesting Surgeons Profiles
              </h3>
              <Button
                onClick={() => setIsAddSurgeonProfileModalOpen(true)}
                className="glossy-button text-white rounded-xl px-4 py-2.5 h-auto text-sm font-bold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
              >
                <Plus className="size-4" />
                Add Requesting Surgeon
              </Button>
            </div>

            {/* Search Box */}
            <div className="mb-4 shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#005587]" />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1); // Reset to first page on search
                  }}
                  className="w-full bg-white/70 backdrop-blur-sm border border-[#D1D5DB] rounded-lg pl-10 pr-4 py-2.5 text-[14px] text-[#303030] placeholder:text-[#999999] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] transition-all"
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
                      <TableHead className="font-bold text-[#303030] uppercase text-center text-[11px]">
                        EDIT
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentSurgeons.length > 0 ? (
                      currentSurgeons.map((surgeon, index) => (
                        <TableRow 
                          key={surgeon.id} 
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
                          <TableCell className="text-center">
                            <button
                              onClick={() => {
                                setIsEditSurgeonProfileModalOpen(true);
                                setSelectedSurgeonForEdit(surgeon);
                                console.log("Edit surgeon:", surgeon.id);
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
                        <TableCell colSpan={5} className="text-center text-[#898989] py-10 text-[12px]">
                          No surgeons found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="border-t border-[#eef1f4] px-4 py-2.5 flex items-center justify-between">
                  <span className="text-[11px] text-[#808080] font-['Noto_Sans',_sans-serif]">
                    {startIndex + 1}–{Math.min(endIndex, filteredSurgeons.length)} of {filteredSurgeons.length}
                  </span>
                  <Pagination className="w-auto mx-0">
                    <PaginationContent className="gap-0.5">
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                          className={`${currentPage === 1 ? "pointer-events-none opacity-30" : "cursor-pointer hover:bg-[#E8EEF3]"} text-[11px] h-7 px-2`}
                        />
                      </PaginationItem>
                      
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            onClick={() => setCurrentPage(page)}
                            isActive={currentPage === page}
                            className={`cursor-pointer text-[11px] h-7 w-7 rounded-[4px] ${currentPage === page ? 'bg-[#005587] text-white hover:bg-[#004a75] border-[#005587]' : 'text-[#505050] hover:bg-[#E8EEF3]'}`}
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      
                      <PaginationItem>
                        <PaginationNext
                          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                          className={`${currentPage === totalPages ? "pointer-events-none opacity-30" : "cursor-pointer hover:bg-[#E8EEF3]"} text-[11px] h-7 px-2`}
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

      {/* Edit Surgeon Profile Modal */}
      <EditSurgeonProfileModal
        isOpen={isEditSurgeonProfileModalOpen}
        onClose={() => setIsEditSurgeonProfileModalOpen(false)}
        surgeon={selectedSurgeonForEdit}
      />

      {/* Add Surgeon Profile Modal */}
      <AddSurgeonProfileModal
        isOpen={isAddSurgeonProfileModalOpen}
        onClose={() => setIsAddSurgeonProfileModalOpen(false)}
      />
    </div>
  );
}