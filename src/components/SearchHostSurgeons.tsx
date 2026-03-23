import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Search, User, UserCircle2, ChevronDown, HelpCircle, Home } from "lucide-react";
import { ProfileDropdown } from "./ProfileDropdown";
import { Logo } from "./Logo";
import { SimpleModal } from "./SimpleModal";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { BottomNav } from "./BottomNav";
import svgPaths from "../imports/svg-zqrqpwtdc1";

interface SearchHostSurgeonsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onSearchResults?: () => void;
  onExistingRequests?: () => void;
  onNavigateToHome?: () => void;
}

function ComponentsNavbar({ onNavigateToProfile, onLogout, onNavigateToHome }: { onNavigateToProfile?: () => void; onLogout?: () => void; onNavigateToHome?: () => void }) {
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
            <div className="flex items-center gap-3 justify-center relative shrink-0">
              {onNavigateToHome && (
                <button
                  onClick={onNavigateToHome}
                  className="flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-200 border border-[#0C7BC0]/30 hover:bg-[#0C7BC0]/10 hover:border-[#0C7BC0] hover:scale-110"
                  title="Go to Dashboard"
                >
                  <Home className="w-5 h-5 text-[#0C7BC0]" />
                </button>
              )}
              {onLogout ? (
                <ProfileDropdown 
                  onNavigateToProfile={onNavigateToProfile || (() => console.log('No profile navigation provided'))}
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
  );
}

function TabsHeader({ onExistingRequests, onNavigateToHome, className }: { onExistingRequests?: () => void; onNavigateToHome?: () => void; className?: string }) {
  return (
    <div className={`glass-card rounded-2xl p-4 mb-2 border-b-2 border-[#005587] ${className || ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
          <h2 className="text-[#140B42] text-base font-bold">
            New Request
          </h2>
        </div>
        <button 
          onClick={onExistingRequests}
          className="glossy-button text-white px-4 py-2.5 rounded-xl text-sm font-bold"
        >
          Existing Requests
        </button>
      </div>
    </div>
  );
}

function FilterHeader({ isExpanded, onToggle }: { isExpanded: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="glass-card relative rounded-2xl shrink-0 w-full hover:opacity-90 transition-all cursor-pointer"
    >
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-between px-4 py-2.5 relative w-full">
          <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-[#005587] rounded-full" />
              <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[14px] text-left text-nowrap">
                <p className="block leading-[normal] whitespace-pre">
                  Filter Host Surgeon
                </p>
              </div>
            </div>
            <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end p-0 relative shrink-0">
              <ChevronDown 
                className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

function SearchHeader({ onHelpClick }: { onHelpClick: () => void }) {
  return (
    <div className="glass-card relative shrink-0 w-full rounded-2xl overflow-hidden">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start px-4 py-2.5 relative w-full">
          {/* Original Header Content */}
          <div className="box-border content-stretch flex flex-row items-center justify-between max-h-[50px] p-0 relative shrink-0 w-full">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-[#005587]" />
              <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[14px] text-left text-nowrap">
                <p className="block leading-[1.831] whitespace-pre">
                  Search Available Surgeons
                </p>
              </div>
            </div>
            <div 
              onClick={onHelpClick}
              className="bg-[#ffffff] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded shrink-0 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <div className="absolute border border-[#140B42] border-solid inset-0 pointer-events-none rounded" />
              <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[12px] text-left text-nowrap">
                <p className="block leading-[1.831] whitespace-pre font-bold">
                  Need Help
                </p>
              </div>
              <HelpCircle
                className="overflow-clip relative shrink-0 size-[13px]"
                data-name="icon/help-circle"
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

// Date picker field component using a styled div instead of Button
function DatePickerField({ 
  label, 
  date, 
  onDateChange, 
  placeholder = "Select date"
}: { 
  label: string;
  date: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
  placeholder?: string;
}) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[13px] text-left font-semibold">
          <p className="block leading-[normal]">{label}</p>
        </div>
      </div>
      <Popover>
        <PopoverTrigger asChild>
          <div className="w-full justify-start text-left bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] cursor-pointer flex items-center gap-3 transition-all">
            <CalendarIcon className="w-4 h-4 text-[#005587]" />
            {date ? (
              <span className="text-[#140B42] font-['Noto_Sans',_sans-serif] font-medium">
                {format(date, "PPP")}
              </span>
            ) : (
              <span className="text-[#999999] font-['Noto_Sans',_sans-serif]">
                {placeholder}
              </span>
            )}
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={onDateChange}
            disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

// Day of week selector component
function DayOfWeekSelector({ 
  value, 
  onValueChange 
}: { 
  value: string;
  onValueChange: (value: string) => void;
}) {
  const daysOfWeek = [
    "Monday",
    "Tuesday", 
    "Wednesday",
    "Thursday",
    "Friday"
  ];

  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[13px] text-left font-semibold">
          <p className="block leading-[normal]">Preferred Day of Week</p>
        </div>
      </div>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-xl px-4 h-10 text-[13px] hover:bg-white/90 hover:border-[#005587] transition-all">
          <SelectValue placeholder="Select" />
        </SelectTrigger>
        <SelectContent>
          {daysOfWeek.map((day) => (
            <SelectItem key={day} value={day.toLowerCase()}>
              {day}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

// Regular select field for other options
function SelectField({ 
  label, 
  placeholder, 
  required = false,
  value,
  onValueChange,
  options = [],
  disabled = false
}: { 
  label: string; 
  placeholder: string; 
  required?: boolean;
  value: string;
  onValueChange: (value: string) => void;
  options?: string[];
  disabled?: boolean;
}) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className={`font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[13px] text-left font-semibold ${disabled ? 'text-[#999999]' : 'text-[#303030]'}`}>
          <p className="block leading-[normal] font-['Noto_Sans',_sans-serif] font-semibold">{label}{required ? <span className="text-red-500 ml-0.5">*</span> : ''}</p>
        </div>
      </div>
      <Select value={value} onValueChange={onValueChange} disabled={disabled}>
        <SelectTrigger className={`w-full rounded-lg px-4 py-2 h-auto text-[13px] transition-all ${disabled ? 'bg-white/30 backdrop-blur-sm border-2 border-[#D1D5DB]/40 text-[#999999] cursor-not-allowed' : 'bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] hover:bg-white/90 hover:border-[#005587]'}`}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option.toLowerCase().replace(/\s+/g, '-')}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function SearchForm({ 
  isVisible, 
  onSearchResults, 
  onHideForm 
}: { 
  isVisible: boolean; 
  onSearchResults?: () => void; 
  onHideForm?: () => void;
}) {
  const [formData, setFormData] = useState({
    firstChoiceDate: undefined as Date | undefined,
    secondChoiceDate: undefined as Date | undefined,
    dayOfWeek: '',
    orSetting: '',
    typeOfVisit: '',
    productSegment: '',
    productType: '',
    approach: ''
  });

  const [validationError, setValidationError] = useState('');

  const validateForm = () => {
    // Check if at least one of the three date-related fields is filled
    const hasDateSelection = formData.firstChoiceDate || formData.secondChoiceDate || formData.dayOfWeek;
    
    if (!hasDateSelection) {
      setValidationError('Please select at least one: Preferred Date (First choice), Preferred Date (Second choice), or Preferred Day of Week');
      return false;
    }

    // Check required fields
    const requiredFields = ['typeOfVisit', 'productSegment', 'productType', 'approach'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
    
    if (missingFields.length > 0) {
      setValidationError('Please fill in all required fields marked with *');
      return false;
    }

    setValidationError('');
    return true;
  };

  const handleSearch = () => {
    if (validateForm()) {
      console.log('Search initiated with:', formData);
      // Hide the form after search
      if (onHideForm) {
        onHideForm();
      }
      // Navigate to search results page
      if (onSearchResults) {
        onSearchResults();
      }
    }
  };

  // Sample options for dropdowns
  const orSettingOptions = ["ASC", "Hospital"];
  const typeOfVisitOptions = ["In-Person Observation", "Virtual Consultation"];
  const productSegmentOptions = ["Knee Systems", "Hip Systems", "Upper Extremities", "Sports Medicine", "Robotics", "Technology"];
  
  // Product Type options based on Product Category selection
  const productTypeMapping: Record<string, string[]> = {
    'knee-systems': ["Signature", "Guardian Complete", "Cambridge Partial", "Evolution Complete", "Premium Tibia", "Deluxe Femoral"],
    'hip-systems': ["Zenith XX", "BN - Horizon", "BN - Horizon Complete", "MV - M9 Acetabular", "TQ - Precision", "KR - Heritage"],
    'upper-extremities': ["Shoulder Arthroplasty", "Elbow Reconstruction", "Wrist Fusion", "Humeral Nail", "Clavicle Plate", "Scapula Fixation"],
    'sports-medicine': ["ACL Reconstruction", "Meniscal Repair", "Rotator Cuff Repair", "Labral Repair", "Cartilage Restoration", "Ligament Reconstruction"],
    'robotics': ["ROSA Knee", "ROSA Hip", "ROSA Spine", "Navigation System", "Robotic Assistance", "Computer Guided Surgery"],
    'technology': ["3D Printing", "Patient Specific Instruments", "Augmented Reality", "Digital Planning", "Smart Implants", "AI Diagnostics"]
  };

  // Get current product type options based on selected category
  const currentProductTypeOptions = formData.productSegment 
    ? productTypeMapping[formData.productSegment.toLowerCase().replace(/ /g, '-')] || []
    : [];

  const approachOptions = ["Anterior Supine", "Anterior Direct – Free-Standing", "Anterior Direct – Table-Mounted", "Dorsal Technique"];

  // Handler for product category change - clears product type when category changes
  const handleProductCategoryChange = (value: string) => {
    setFormData(prev => ({ 
      ...prev, 
      productSegment: value,
      productType: '', // Clear product type when category changes
      approach: '' // Clear approach when category changes
    }));
  };

  // Handler for product type change - clears approach when type changes
  const handleProductTypeChange = (value: string) => {
    setFormData(prev => ({ 
      ...prev, 
      productType: value,
      approach: '' // Clear approach when product type changes
    }));
  };

  if (!isVisible) return null;

  return (
    <div 
      className="glass-card relative rounded-2xl shrink-0 w-full animate-in slide-in-from-top-2 duration-200"
    >
      <div className="flex flex-row items-center relative size-full">
        <div className="relative w-full rounded-lg shadow-lg bg-white/50 backdrop-blur-sm max-h-[calc(100vh-280px)] overflow-y-auto">
          <div className="w-full p-4">
            
            {/* Date Selection Section */}
            <div className="bg-white/40 backdrop-blur-sm rounded-xl mb-4 border border-white/50">
              <div className="box-border content-stretch flex flex-col gap-3.5 items-start justify-start px-3 py-3 border-2 border-[#E5E7EB] rounded-xl bg-white/50 backdrop-blur-sm">
                <DatePickerField 
                  label="Preferred Date of Visit (First choice)"
                  date={formData.firstChoiceDate}
                  onDateChange={(date) => setFormData(prev => ({ ...prev, firstChoiceDate: date }))}
                />
                <DatePickerField 
                  label="Preferred Date of Visit (Second choice)"
                  date={formData.secondChoiceDate}
                  onDateChange={(date) => setFormData(prev => ({ ...prev, secondChoiceDate: date }))}
                />
                <DayOfWeekSelector 
                  value={formData.dayOfWeek}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, dayOfWeek: value }))}
                />
                <div className="w-full">
                  <p className="text-[#505050] text-[11px] font-['Noto_Sans:SemiBold',_sans-serif] px-1">
                    One of these three fields are mandatory
                  </p>
                </div>
              </div>
            </div>

            {/* Visit Details Section */}

            {/* Other Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <SelectField 
                label="OR Setting" 
                placeholder="Select" 
                value={formData.orSetting}
                onValueChange={(value) => setFormData(prev => ({ ...prev, orSetting: value }))}
                options={orSettingOptions}
              />
              <SelectField 
                label="Type of Visit" 
                placeholder="Select" 
                required 
                value={formData.typeOfVisit}
                onValueChange={(value) => setFormData(prev => ({ ...prev, typeOfVisit: value }))}
                options={typeOfVisitOptions}
              />
            </div>

            {/* Product Fields Wrapper */}
            <div className="mb-4 border-2 border-[#D1D5DB]/60 rounded-xl p-3 bg-white/40 backdrop-blur-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <SelectField 
                  label="Product Category" 
                  placeholder="Select" 
                  required 
                  value={formData.productSegment}
                  onValueChange={handleProductCategoryChange}
                  options={productSegmentOptions}
                />
                <SelectField 
                  label="Product Type" 
                  placeholder="Select" 
                  required 
                  value={formData.productType}
                  onValueChange={handleProductTypeChange}
                  options={currentProductTypeOptions}
                          disabled={!formData.productSegment}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-end">
                <SelectField 
                  label="Approach" 
                  placeholder="Select" 
                  value={formData.approach}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, approach: value }))}
                  options={approachOptions}
                  disabled={!formData.productType}
                />
                <button
                  onClick={handleSearch}
                  className="glossy-button text-white px-6 py-2.5 h-10 relative rounded-lg font-bold text-sm whitespace-nowrap"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Validation Error */}
            {validationError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">{validationError}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SearchHostSurgeons({ onNavigateToProfile, onLogout, onSearchResults, onExistingRequests, onNavigateToHome }: SearchHostSurgeonsProps) {
  const [isFilterExpanded, setIsFilterExpanded] = useState(true);
  const [isFormVisible, setIsFormVisible] = useState(true);
  const [isHelpCarouselOpen, setIsHelpCarouselOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'requests' | 'profile'>('search');

  console.log('SearchHostSurgeons render - isHelpCarouselOpen:', isHelpCarouselOpen);

  const handleHelpClick = () => {
    console.log('Help button clicked - before state change:', isHelpCarouselOpen);
    setIsHelpCarouselOpen(true);
    console.log('Help button clicked - state change called');
  };

  const handleSearch = () => {
    console.log('Search initiated');
    setIsFormVisible(false);
    if (onSearchResults) {
      onSearchResults();
    }
  };

  const handleTabChange = (tab: 'home' | 'search' | 'requests' | 'profile') => {
    setActiveTab(tab);
    switch (tab) {
      case 'home':
        if (onNavigateToHome) onNavigateToHome();
        break;
      case 'requests':
        if (onExistingRequests) onExistingRequests();
        break;
      case 'profile':
        if (onNavigateToProfile) onNavigateToProfile();
        break;
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#E8EEF3] via-[#F7F7F7] to-[#E8EEF3] box-border content-stretch flex flex-col items-center justify-start p-0 relative min-h-screen w-full">
      <div className="basis-0 box-border content-stretch flex flex-col grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
        <ComponentsNavbar onNavigateToProfile={onNavigateToProfile} onLogout={onLogout} onNavigateToHome={onNavigateToHome} />
        
        <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
          <div className="overflow-x-clip overflow-y-auto relative size-full bg-[#E8EEF3]">
            <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start pb-4 pt-0 px-4 relative w-full max-w-5xl mx-auto min-h-screen bg-gradient-to-br from-[#f8f9fb] via-white to-[#f0f4f8]">
              
              {/* Header */}
              <div className="bg-white/80 backdrop-blur-sm rounded-none p-4 mb-2 shadow-sm sticky top-0 w-[calc(100%+2rem)] z-10 -mx-4">
                <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative size-full">
                  <TabsHeader onExistingRequests={onExistingRequests} onNavigateToHome={onNavigateToHome} className="w-full px-4 py-2 border-b-2 border-[#005587]" />
                  <SearchHeader onHelpClick={handleHelpClick} />
                  <FilterHeader isExpanded={isFilterExpanded} onToggle={() => setIsFilterExpanded(!isFilterExpanded)} />
                </div>
              </div>

              {/* Search content */}
              {isFilterExpanded && (
                <SearchForm 
                  isVisible={isFormVisible} 
                  onSearchResults={handleSearch}
                  onHideForm={() => setIsFormVisible(false)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <SimpleModal 
        isOpen={isHelpCarouselOpen}
        onClose={() => setIsHelpCarouselOpen(false)}
        title="Search Tutorial"
      />
    </div>
  );
}