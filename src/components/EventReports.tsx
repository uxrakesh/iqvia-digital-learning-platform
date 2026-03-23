import { ProfileDropdown } from "./ProfileDropdown";
import { Logo } from "./Logo";
import { Download, ChevronDown, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner@2.0.3";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface EventReportsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToEventManagement?: () => void;
  onNavigateToProfileManagement?: () => void;
  onNavigateToHsAvailability?: () => void;
  onNavigateToSiteDetails?: () => void;
}

function ComponentsNavbar({ 
  onNavigateToProfile, 
  onLogout, 
  onNavigateToHome,
  onNavigateToEventManagement,
  onNavigateToProfileManagement,
  onNavigateToHsAvailability,
  onNavigateToSiteDetails
}: { 
  onNavigateToProfile?: () => void; 
  onLogout?: () => void; 
  onNavigateToHome?: () => void;
  onNavigateToEventManagement?: () => void;
  onNavigateToProfileManagement?: () => void;
  onNavigateToHsAvailability?: () => void;
  onNavigateToSiteDetails?: () => void;
}) {
  const [selectedDropdown, setSelectedDropdown] = useState("Event Report");

  return (
    <div className="bg-white relative shrink-0 w-full border-b border-[gainsboro]">
      <div className="navbar-wrap">
        {/* Logo Section */}
        <div className="mt-[6px]"><Logo /></div>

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
              <DropdownMenuItem onClick={() => setSelectedDropdown("Event Report")}>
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
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Profile Dropdown */}
        <div className="navbar-profile">
          <ProfileDropdown
            onNavigateToProfile={onNavigateToProfile}
            onLogout={onLogout}
            userRole="admin"
            userName="Sarah Johnson"
            userEmail="sarah.johnson@iqvia.com"
          />
        </div>
      </div>
    </div>
  );
}

function PageTitle() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative">
        <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative">
          <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative">
            <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative">
              <p className="[grid-area:1_/_1] font-['Noto_Sans:Bold',_sans-serif] leading-[normal] ml-[14.442px] mt-[12px] relative text-[#140B42] text-[16px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
                Event Report
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExportButton({ reportTitle, fileSizeMb }: { reportTitle: string; fileSizeMb: number }) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleExport = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    const fileName = `${reportTitle.replace(/\s+/g, "_")}_Report.xlsx`;

    // Simulate download delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsDownloading(false);
    toast.success(`Downloaded ${fileName} (${fileSizeMb} MB)`, {
      description: "File saved to your downloads folder",
      duration: 4000,
    });
  };

  return (
    <button
      onClick={handleExport}
      disabled={isDownloading}
      className="bg-[#140B42] box-border content-stretch flex gap-[6px] items-center justify-center p-[10px] relative rounded-lg shrink-0 cursor-pointer hover:bg-[#0D0830] transition-colors disabled:opacity-80 disabled:cursor-wait"
    >
      {isDownloading ? (
        <Loader2 className="w-[15px] h-[15px] text-white animate-spin" />
      ) : (
        <Download className="w-[15px] h-[15px] text-white" />
      )}
      <p className="font-['Noto_Sans:Bold',_sans-serif] leading-[normal] relative shrink-0 text-center text-nowrap text-white whitespace-pre text-[12px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        {isDownloading ? "Downloading..." : "Export"}
      </p>
    </button>
  );
}

function ReportSection({ title, fileSizeMb }: { title: string; fileSizeMb: number }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-0 py-[6px] relative shrink-0 w-full">
      <div className="bg-white/90 backdrop-blur-sm relative rounded-xl shrink-0 w-full shadow-sm hover:shadow-md transition-all">
        <div aria-hidden="true" className="absolute border border-[#E5E7EB] border-solid inset-[-1px] pointer-events-none rounded-xl" />
        <div className="flex flex-row items-center size-full">
          <div className="box-border content-stretch flex items-center justify-between px-[16px] py-[10px] relative w-full">
            <div className="basis-0 content-stretch flex grow items-center justify-between min-h-px min-w-px relative shrink-0">
              <p className="font-['Noto_Sans:Bold',_sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#303030] text-nowrap whitespace-pre text-[12px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                {title}
              </p>
              <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0">
                <ExportButton reportTitle={title} fileSizeMb={fileSizeMb} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EventReports({
  onNavigateToProfile,
  onLogout,
  onNavigateToHome,
  onNavigateToEventManagement,
  onNavigateToProfileManagement,
  onNavigateToHsAvailability,
  onNavigateToSiteDetails
}: EventReportsProps) {
  return (
    <div className="bg-[#E8EEF3] h-screen flex flex-col overflow-hidden">
      {/* Header/Navbar */}
      <ComponentsNavbar 
        onNavigateToProfile={onNavigateToProfile}
        onLogout={onLogout}
        onNavigateToHome={onNavigateToHome}
        onNavigateToEventManagement={onNavigateToEventManagement}
        onNavigateToProfileManagement={onNavigateToProfileManagement}
        onNavigateToHsAvailability={onNavigateToHsAvailability}
        onNavigateToSiteDetails={onNavigateToSiteDetails}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-gradient-to-br from-[#f8f9fb] via-white to-[#f0f4f8] overflow-hidden max-w-5xl mx-auto w-full">
        {/* Navigation Tabs */}
        <div className="bg-white/80 backdrop-blur-sm rounded-none p-4 mb-2 shadow-sm">
          <div className="glass-card rounded-2xl py-2 px-4 border-b-2 border-[#005587]">
            <div className="flex items-center gap-3">
              <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
              <h2 className="font-bold text-[#140B42] text-base">
                Event Report
              </h2>
            </div>
          </div>
        </div>

        {/* Report Sections Container */}
        <div className="flex-1 flex flex-col bg-white px-4 overflow-hidden">
          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto pb-3 pt-4">
            <div className="max-w-[1900px] mx-auto">
              {/* Note Banner */}
              <div className="bg-[#E8EEF3] border-l-[3px] border-[#005587] rounded-r-[4px] px-4 py-3 mb-2">
                <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#303030] leading-[18px]">
                  <span className="font-bold text-[#140B42]">Note:</span> All reports are directly downloadable to your PC/mobile. No UI view is provided for the report data. Reports will be generated in Excel format (.xlsx) with all relevant data based on current records.
                </p>
              </div>

              {/* Report Sections */}
              <div className="space-y-0">
                <ReportSection title="Pending Requests" fileSizeMb={1.2} />
                <ReportSection title="Monthly Scheduled Events" fileSizeMb={2.4} />
                <ReportSection title="Host Surgeon Utilization" fileSizeMb={3.1} />
                <ReportSection title="Past Events" fileSizeMb={4.8} />
              </div>
              
              {/* Description Box */}
              <div className="mt-4 mb-3">
                <div className="bg-[#E8EEF3] border border-[#dddddd] rounded-[8px] p-5">
                  <h3 className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#140B42] font-bold mb-4">Report Descriptions</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Pending Requests */}
                    <div className="bg-white rounded-lg p-3 border-l-[3px] border-[#005587]">
                      <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#140B42] font-bold mb-1">Pending Requests</p>
                      <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#505050] leading-[18px]">
                        All pending and rejected requests for the next 3 months.
                      </p>
                    </div>

                    {/* Monthly Scheduled Events */}
                    <div className="bg-white rounded-lg p-3 border-l-[3px] border-[#005587]">
                      <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#140B42] font-bold mb-1">Monthly Scheduled Events</p>
                      <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#505050] leading-[18px]">
                        Approved events with travel booked for the next 3 months.
                      </p>
                    </div>

                    {/* Host Surgeon Utilization */}
                    <div className="bg-white rounded-lg p-3 border-l-[3px] border-[#005587]">
                      <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#140B42] font-bold mb-1">Host Surgeon Utilization</p>
                      <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#505050] leading-[18px]">
                        Year-to-date utilization details of host surgeons.
                      </p>
                    </div>

                    {/* Past Events */}
                    <div className="bg-white rounded-lg p-3 border-l-[3px] border-[#005587]">
                      <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#140B42] font-bold mb-1">Past Events</p>
                      <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#505050] leading-[18px]">
                        Completed events from the past 6 months.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}