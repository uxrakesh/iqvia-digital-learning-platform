import { Button } from "./ui/button";
import { Search, ChevronDown, Edit, Plus } from "lucide-react";
import { AddHostSurgeonModal } from "./AddHostSurgeonModal";
import { EditHostSurgeonModal } from "./EditHostSurgeonModal";
import { ProfileDropdown } from "./ProfileDropdown";
import { ProfileModal } from "./ProfileModal";
import { useState } from "react";
import { Logo } from "./Logo";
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

interface HostSurgeonProfilesProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToRequestingSurgeons?: () => void;
  onNavigateToEventManagement?: () => void;
  onNavigateToProfileManagement?: () => void;
  onNavigateToSiteDetails?: () => void;
}

// Mock data for host surgeons
const hostSurgeonData = [
  { lastName: "Adams", firstName: "Michael", email: "michael.adams.adv92@testhost.com" },
  { lastName: "Adams", firstName: "Sharon", email: "sharon.adams.adv95@testhost.com" },
  { lastName: "Adams", firstName: "Rachel", email: "rachel.adams.adv235@testhost.com" },
  { lastName: "Adams", firstName: "Donald", email: "donald.adams.adv215@testhost.com" },
  { lastName: "Adams", firstName: "Carolyn", email: "carolyn.adams.adv11@testhost.com" },
  { lastName: "Adams", firstName: "Emily", email: "emily.adams.adv167@testhost.com" },
  { lastName: "Adams", firstName: "Joshua", email: "joshua.adams.adv136@testhost.com" },
  { lastName: "Adams", firstName: "Thomas", email: "thomas.adams.adv98@testhost.com" },
  { lastName: "Adams", firstName: "Michelle", email: "michelle.adams.adcd203@testhost.com" },
  { lastName: "Allen", firstName: "Anthony", email: "anthony.allen.adv183@testhost.com" },
  { lastName: "Allen", firstName: "Barbara", email: "barbara.allen.adv245@testhost.com" },
  { lastName: "Anderson", firstName: "Christopher", email: "christopher.anderson.adv156@testhost.com" },
  { lastName: "Anderson", firstName: "Patricia", email: "patricia.anderson.adv189@testhost.com" },
  { lastName: "Anderson", firstName: "Daniel", email: "daniel.anderson.adv234@testhost.com" },
  { lastName: "Baker", firstName: "Elizabeth", email: "elizabeth.baker.adv178@testhost.com" },
];

export default function HostSurgeonProfiles({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
  onNavigateToRequestingSurgeons,
  onNavigateToEventManagement,
  onNavigateToProfileManagement,
  onNavigateToSiteDetails,
}: HostSurgeonProfilesProps) {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDropdown, setSelectedDropdown] = useState("Profile Management");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedSurgeonForEdit, setSelectedSurgeonForEdit] = useState<typeof hostSurgeonData[0] | null>(null);
  const itemsPerPage = 10;

  // Filter surgeons based on search
  const filteredSurgeons = hostSurgeonData.filter((surgeon) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      surgeon.lastName.toLowerCase().includes(searchLower) ||
      surgeon.firstName.toLowerCase().includes(searchLower) ||
      surgeon.email.toLowerCase().includes(searchLower)
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredSurgeons.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSurgeons = filteredSurgeons.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#E8EEF3]">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200">
        <div className="navbar-wrap">
          {/* Logo */}
          <button onClick={onNavigateToHome} className="cursor-pointer">
            <div className="mt-[6px]"><Logo /></div>
          </button>

          {/* Navigation Dropdown */}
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
                  onNavigateToRequestingSurgeons?.();
                }}>
                  Profile Management
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSelectedDropdown("Reporting")}>
                  Reporting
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

          {/* Profile - stays top right */}
          <div className="navbar-profile">
            <ProfileDropdown
              onNavigateToProfile={() => setIsProfileModalOpen(true)}
              onLogout={onLogout}
              userRole="admin"
              userName="Sarah Johnson"
              userEmail="sarah.johnson@iqvia.com"
            />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 w-full bg-gradient-to-br from-[#f8f9fb] via-white to-[#f0f4f8]">
        <div className="max-w-5xl mx-auto w-full">
          {/* Header Section with Title */}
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
                  onClick={onNavigateToRequestingSurgeons}
                  className="glossy-button text-white px-4 py-2.5 rounded-xl text-sm font-bold"
                >
                  Requesting Surgeons
                </button>
              </div>
            </div>
          </div>

          {/* Table Section */}
          <div className="px-5 py-4 flex flex-col h-full">
            {/* Section Header with Add Button */}
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#140B42] text-[14px]">
                Host Surgeon Profiles
              </h3>
              <Button
                className="glossy-button text-white rounded-xl px-4 py-2.5 h-auto text-sm font-bold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
                onClick={() => setIsAddModalOpen(true)}
              >
                <Plus className="size-4" />
                Host Surgeon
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
                      <TableHead className="font-bold text-[#303030] text-[12px] uppercase text-center">
                        EDIT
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
                          <TableCell className="text-center">
                            <button
                              onClick={() => {
                                console.log("Edit surgeon:", surgeon.email);
                                setSelectedSurgeonForEdit(surgeon);
                                setIsEditModalOpen(true);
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
                        <TableCell colSpan={4} className="text-center text-[#898989] py-8">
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
      </div>

      {/* Profile Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />

      {/* Add Host Surgeon Modal */}
      <AddHostSurgeonModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      {/* Edit Host Surgeon Modal */}
      <EditHostSurgeonModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        surgeon={selectedSurgeonForEdit}
      />
    </div>
  );
}