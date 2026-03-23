import { useState } from "react";
import { Logo } from "./Logo";
import { ProfileDropdown } from "./ProfileDropdown";
import { ProfileModal } from "./ProfileModal";
import { EditSiteModal } from "./EditSiteModal";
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

interface SiteDetailsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToEventManagement?: () => void;
  onNavigateToProfileManagement?: () => void;
  onNavigateToHsAvailability?: () => void;
  onNavigateToEventReports?: () => void;
}

// Sample site data
const siteData = [
  { id: 1, siteName: "Baptist Health Orthopedic Care", orSetting: "Hospital", city: "Miami" },
  { id: 2, siteName: "Cleveland Clinic Florida", orSetting: "Hospital", city: "Weston" },
  { id: 3, siteName: "Jackson Memorial Hospital", orSetting: "Hospital", city: "Miami" },
  { id: 4, siteName: "Memorial Regional Hospital", orSetting: "Hospital", city: "Hollywood" },
  { id: 5, siteName: "Mount Sinai Medical Center", orSetting: "Hospital", city: "Miami Beach" },
  { id: 6, siteName: "South Miami Hospital", orSetting: "Ambulatory Surgery Center", city: "South Miami" },
  { id: 7, siteName: "Aventura Hospital", orSetting: "Hospital", city: "Aventura" },
  { id: 8, siteName: "Kendall Regional Medical Center", orSetting: "Hospital", city: "Miami" },
  { id: 9, siteName: "Palmetto General Hospital", orSetting: "Hospital", city: "Hialeah" },
  { id: 10, siteName: "Homestead Hospital", orSetting: "Ambulatory Surgery Center", city: "Homestead" },
];

export default function SiteDetails({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
  onNavigateToEventManagement,
  onNavigateToProfileManagement,
  onNavigateToHsAvailability,
  onNavigateToEventReports,
}: SiteDetailsProps) {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isEditSiteModalOpen, setIsEditSiteModalOpen] = useState(false);
  const [selectedSiteForEdit, setSelectedSiteForEdit] = useState<typeof siteData[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDropdown, setSelectedDropdown] = useState("Site Details");
  const itemsPerPage = 10;

  // Filter sites based on search
  const filteredSites = siteData.filter((site) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      site.siteName.toLowerCase().includes(searchLower) ||
      site.orSetting.toLowerCase().includes(searchLower) ||
      site.city.toLowerCase().includes(searchLower)
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredSites.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSites = filteredSites.slice(startIndex, endIndex);

  return (
    <div className="bg-[#E8EEF3] h-screen flex flex-col overflow-hidden">
      {/* Header/Navbar */}
      <div className="bg-white relative shrink-0 w-full border-b border-[gainsboro]">
        <div className="navbar-wrap">
          {/* Logo Section */}
          <div className="mt-[6px]"><Logo /></div>

          {/* Dropdown */}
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
                <DropdownMenuItem onClick={() => setSelectedDropdown("Site Details")}>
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
            <div className="flex items-center gap-3">
              <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
              <h1 className="font-bold text-[#140B42] text-base">
                Manage Site Details
              </h1>
            </div>
          </div>
        </div>

        {/* Site Details Subtitle */}
        <div className="bg-white px-5 py-4 shrink-0 border-b border-neutral-200">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[rgba(62,62,62,1)] text-[14px]">
              Site Details
            </h2>
            <Button
              onClick={() => {
                setSelectedSiteForEdit({ id: 0, siteName: "", orSetting: "", city: "" });
                setIsEditSiteModalOpen(true);
              }}
              className="glossy-button text-white rounded-xl px-4 py-2.5 h-auto text-sm font-bold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
            >
              <Plus className="size-4" />
              New Site
            </Button>
          </div>
        </div>

        {/* Available Sites Section */}
        <div className="flex-1 flex flex-col bg-transparent overflow-hidden">
          <div className="px-5 py-4 flex flex-col h-full">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#140B42] text-[14px]">
                Available Sites
              </h3>
            </div>

            {/* Search Box */}
            <div className="mb-4 shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#898989]" />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg pl-10 pr-4 py-2.5 text-[14px] text-[#303030] placeholder:text-[#999999] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] transition-all"
                />
              </div>
            </div>

            {/* Table Container */}
            <div className="flex-1 bg-white rounded-[4px] border border-[#dddddd] overflow-hidden flex flex-col">
              <div className="overflow-x-auto flex-1">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#E8EEF3] hover:bg-[#E8EEF3]">
                      <TableHead className="font-bold text-[#303030] text-[12px] uppercase">
                        SITE NAME
                      </TableHead>
                      <TableHead className="font-bold text-[#303030] text-[12px] uppercase">
                        OR SETTING
                      </TableHead>
                      <TableHead className="font-bold text-[#303030] text-[12px] uppercase">
                        CITY
                      </TableHead>
                      <TableHead className="font-bold text-[#303030] text-[12px] uppercase text-center">
                        EDIT
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentSites.length > 0 ? (
                      currentSites.map((site, index) => (
                        <TableRow 
                          key={site.id} 
                          className={index % 2 === 0 ? "bg-[#f9f9f9] hover:bg-[#f9f9f9]" : "hover:bg-[#f9f9f9]"}
                        >
                          <TableCell className="text-[#303030] text-[12px]">
                            {site.siteName}
                          </TableCell>
                          <TableCell className="text-[#303030] text-[12px]">
                            {site.orSetting === "Ambulatory Surgery Center" ? "ASC (Ambulatory Surgery Center)" : site.orSetting}
                          </TableCell>
                          <TableCell className="text-[#303030] text-[12px]">
                            {site.city}
                          </TableCell>
                          <TableCell className="text-center">
                            <button
                              onClick={() => {
                                setSelectedSiteForEdit(site);
                                setIsEditSiteModalOpen(true);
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
                          No sites found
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

      {/* Edit Site Modal */}
      <EditSiteModal
        isOpen={isEditSiteModalOpen}
        onClose={() => setIsEditSiteModalOpen(false)}
        site={selectedSiteForEdit}
      />
    </div>
  );
}