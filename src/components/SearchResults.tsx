import { format } from "date-fns";
import { Search, Calendar as CalendarIcon, User, UserCircle2, ChevronDown, Building2, MapPin, Flag, ClipboardList, UserCheck, XCircle, Package, Route, Home } from "lucide-react";
import { AcceptSurgeonDialog } from "./AcceptSurgeonDialog";
import { RejectSurgeonDialog } from "./RejectSurgeonDialog";
import { ProfileModal } from "./ProfileModal";
import { Logo } from "./Logo";
import { toast } from "sonner@2.0.3";
import svgPaths from "../imports/svg-zqrqpwtdc1";
import imgDoctor from "figma:asset/83dd89e2bb4f460b0a74e450252a099e47047034.png";
import imgEllipse33 from "figma:asset/54aeaa2cb084e2a3016b26832d9a48d736267745.png";
import imgEllipse34 from "figma:asset/638c73b97f1e711bbaafb0aa76396e492fe8877b.png";
import imgEllipse35 from "figma:asset/6b5bcd6249b856dc96f8715572aeaa0085f7a5b7.png";
import imgEllipse36 from "figma:asset/f2018a110bcd378cf0af26535044e308bc28eefe.png";
import imgEllipse37 from "figma:asset/7d61685bca163abf8a0f073d899fec965c028bc8.png";
import imgEllipse38 from "figma:asset/da23ba2b03697ef0376c56f60167c52aac66972b.png";
import imgEllipse39 from "figma:asset/e060c877554adbe12d06b8878ea2f63e136718f1.png";
import imgEllipse40 from "figma:asset/3ea491eb2a386bd0ef67e995721690adb7d66dcb.png";
import { ProfileDropdown } from "./ProfileDropdown";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface SearchResultsProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onBackToSearch?: () => void;
  onExistingRequests?: () => void;
  onNavigateToHome?: () => void;
}

function ComponentsNavbar({ onNavigateToProfile, onLogout, onNavigateToHome }: { onNavigateToProfile?: () => void; onLogout?: () => void; onNavigateToHome?: () => void }) {
  return (
    <div
      className="box-border content-stretch flex flex-row h-[52px] items-start justify-start p-0 shrink-0 sticky top-0 w-full z-50"
      data-name="Components / Navbar"
    >
      <div
        className="basis-0 bg-[#ffffff] grow h-full min-h-px min-w-px relative shrink-0"
        data-name="Navbar"
      >
        <div className="absolute border-[#cacaca] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
        <div className="relative size-full">
          <div className="box-border content-stretch flex flex-row items-start justify-between px-[21px] py-3.5 relative size-full">
            <div className="mt-[6px]"><Logo /></div>
            <div className="flex items-center gap-3 justify-center relative shrink-0">
              {onNavigateToHome && (
                <button
                  onClick={onNavigateToHome}
                  className="flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:bg-gray-100"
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

function TabsHeader({ onBackToSearch, onExistingRequests }: { onBackToSearch?: () => void; onExistingRequests?: () => void }) {
  return (
    <div className="glass-card rounded-2xl p-4 mb-2 border-b-2 border-[#005587] w-full">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          <div className="w-1 h-6 bg-gradient-to-b from-[#005587] to-[#4080A5] rounded-full" />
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

function SearchHeader() {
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
            <div className="bg-[#ffffff] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded shrink-0 cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="absolute border border-[#140B42] border-solid inset-0 pointer-events-none rounded" />
              <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[12px] text-left text-nowrap">
                <p className="block leading-[1.831] whitespace-pre font-bold">
                  Need Help
                </p>
              </div>
              <div
                className="overflow-clip relative shrink-0 size-[13px]"
                data-name="icon/help-circle"
              >
                <div className="absolute inset-[8.333%]" data-name="Vector">
                  <div
                    className="absolute bottom-[-6%] left-[-6%] right-[-6%] top-[-6%]"
                    style={
                      {
                        "--stroke-0":
                          "rgba(43.00000123679638, 43.00000123679638, 128.0000075697899, 1)",
                      } as React.CSSProperties
                    }
                  >
                    <svg
                      alt
                      className="block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 13 13"
                    >
                      <path
                        d={svgPaths.p3e070680}
                        id="Vector"
                        stroke="var(--stroke-0, #140B42)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.3"
                      />
                    </svg>
                  </div>
                </div>
                <div
                  className="absolute bottom-[45.833%] left-[37.875%] right-[37.833%] top-[29.148%]"
                  data-name="Vector"
                >
                  <div
                    className="absolute bottom-[-19.991%] left-[-20.589%] right-[-20.583%] top-[-19.985%]"
                    style={
                      {
                        "--stroke-0":
                          "rgba(43.00000123679638, 43.00000123679638, 128.0000075697899, 1)",
                      } as React.CSSProperties
                    }
                  >
                    <svg
                      alt
                      className="block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 5 5"
                    >
                      <path
                        d={svgPaths.p1312660}
                        id="Vector"
                        stroke="var(--stroke-0, #140B42)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.3"
                      />
                    </svg>
                  </div>
                </div>
                <div
                  className="absolute bottom-[29.167%] left-1/2 right-[49.958%] top-[70.833%]"
                  data-name="Vector"
                >
                  <div
                    className="absolute inset-[-0.65px]"
                    style={
                      {
                        "--stroke-0":
                          "rgba(43.00000123679638, 43.00000123679638, 128.0000075697899, 1)",
                      } as React.CSSProperties
                    }
                  >
                    <svg
                      alt
                      className="block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 2 2"
                    >
                      <path
                        d="M1 1H1.00542"
                        id="Vector"
                        stroke="var(--stroke-0, #140B42)"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.3"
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

function SearchForm({ isVisible, onReSearch }: { isVisible: boolean; onReSearch?: () => void }) {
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
      console.log('Re-search initiated with:', formData);
      // Re-search with updated criteria - this should refresh the results
      if (onReSearch) {
        onReSearch();
      }
    }
  };

  // Sample options for dropdowns
  const orSettingOptions = ["Hospital OR", "Ambulatory Surgery Center", "Office-Based Surgery"];
  const typeOfVisitOptions = ["In-Person Observation", "Virtual Consultation", "Both"];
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
    <div className="relative rounded-lg shrink-0 w-full animate-in slide-in-from-top-2 duration-200">
      <div className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-lg" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-[16px] relative w-full">
          <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
            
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
                  <p className="text-[#505050] text-[10px] font-['Noto_Sans:SemiBold',_sans-serif] px-1">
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

// Surgeon profile card component
function ProfileCard({ 
  doctorImage, 
  name, 
  specialty, 
  eventDate, 
  productCategory,
  product,
  orSettings,
  typeOfVisit,
  siteDetails,
  credentials,
  onAccept,
  onViewProfile 
}: {
  doctorImage: string;
  name: string;
  specialty: string;
  eventDate: string;
  productCategory: string;
  product: string;
  orSettings: string;
  typeOfVisit: string;
  siteDetails: string;
  credentials: string[];
  onAccept: () => void;
  onViewProfile: () => void;
}) {
  return (
    <div className="bg-[#ffffff] relative rounded-xl shadow-[0px_0px_10px_0px_rgba(0,0,0,0.13)] w-full">
      <div className="flex flex-col items-center relative size-full rounded-xl">
        <div className="flex flex-col items-center justify-start p-3 relative w-full border border-[#E5E7EB] rounded-xl">
          
          {/* Header with doctor info */}
          <div className="flex flex-row gap-2.5 items-center justify-start relative w-full">
            <div className="flex flex-row grow items-center min-w-0">
              <div className="flex flex-row grow items-center justify-between py-[5px] relative min-w-0">
                <div className="flex flex-row gap-2.5 items-center justify-start min-w-0">
                  <div className="relative shrink-0 size-10">
                    <img
                      className="block max-w-none size-full rounded-full object-cover"
                      height="40"
                      src={doctorImage}
                      width="40"
                      alt={name}
                    />
                  </div>
                  <div className="flex flex-col gap-0.5 items-start justify-center text-left min-w-0">
                    <div className="font-['Noto_Sans:Bold',_sans-serif] text-[#2e2e2e] text-[14px] truncate max-w-full">
                      <p className="block leading-[normal] truncate font-bold">
                        {name}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row items-center justify-center shrink-0 ml-2">
                  <button 
                    onClick={onViewProfile}
                    className="bg-[#E8EEF3] flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0 hover:bg-[#d8d8e0] transition-colors"
                  >
                    <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[12px] text-left text-nowrap">
                      <p className="block leading-[normal] whitespace-pre font-bold">View Profile</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 w-full">
            <div className="h-0 relative w-full">
              <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
            </div>
          </div>

          {/* Two Column Grid */}
          <div className="grid grid-cols-2 gap-2 w-full">
            {/* Left Column */}
            <div className="flex flex-col gap-[8px] min-w-0">
              {/* Product Category */}
              <div className="flex flex-col gap-px">
                <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                  <Package className="h-3 w-3 text-[#262626]" />
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                    <p className="leading-[normal] whitespace-pre">Product Category</p>
                  </div>
                </div>
                <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                    <p className="leading-[normal] whitespace-pre font-normal">{productCategory}</p>
                  </div>
                </div>
              </div>

              {/* Product */}
              <div className="flex flex-col gap-px">
                <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                  <Package className="h-3 w-3 text-[#262626]" />
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                    <p className="leading-[normal] whitespace-pre">Product</p>
                  </div>
                </div>
                <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                    <p className="leading-[normal] whitespace-pre font-normal">{product}</p>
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
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                    <p className="leading-[normal] whitespace-pre font-normal">{orSettings}</p>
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
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                    <p className="leading-[normal] whitespace-pre font-normal">{typeOfVisit}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-[8px] min-w-0">
              {/* Event Date */}
              <div className="flex flex-col gap-px">
                <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                  <CalendarIcon className="h-3 w-3 text-[#262626]" />
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                    <p className="leading-[normal] whitespace-pre">Event Date</p>
                  </div>
                </div>
                <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                    <p className="leading-[normal] whitespace-pre font-normal">{eventDate}</p>
                  </div>
                </div>
              </div>

              {/* Credentials Required */}
              <div className="flex flex-col gap-px">
                <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
                  <ClipboardList className="h-3 w-3 text-[#262626]" />
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                    <p className="leading-[normal] whitespace-pre">Credentials Required</p>
                  </div>
                </div>
                <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
                  <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] font-bold">
                    <ol className="list-decimal" start={1}>
                      {credentials.map((credential, index) => (
                        <li key={index} className="mb-0 ms-[18px]">
                          <span className="leading-[16px] font-normal">{credential}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Site Details - Full Width */}
          <div className="flex flex-col gap-px w-full pt-[8px]">
            <div className="bg-[#E8EEF3] flex gap-1 items-center px-[8px] py-[4px] rounded-xl w-fit">
              <Building2 className="h-3 w-3 text-[#262626]" />
              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] text-nowrap font-bold">
                <p className="leading-[normal] whitespace-pre">Site Details</p>
              </div>
            </div>
            <div className="flex gap-1 items-center pb-[2px] pt-[4px] px-[8px]">
              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] text-[#303030] text-[12px] font-bold">
                <p className="leading-[normal] font-normal">{siteDetails}</p>
              </div>
            </div>
          </div>

          {/* Accept Button */}
          <div className="flex justify-end items-center w-full pt-[14px]">
            <button 
              onClick={onAccept}
              className="bg-[#140B42] flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0 hover:bg-[#0D0830] transition-colors"
            >
              <UserCheck className="size-3 text-white shrink-0" />
              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
                <p className="block leading-[normal] whitespace-pre">Accept</p>
              </div>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export function SearchResults({ onNavigateToProfile, onLogout, onBackToSearch, onExistingRequests, onNavigateToHome }: SearchResultsProps) {
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [acceptDialogOpen, setAcceptDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedSurgeon, setSelectedSurgeon] = useState<{ id: number; name: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [profileSurgeon, setProfileSurgeon] = useState<any>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  
  const surgeons = [
    {
      id: 1,
      doctorImage: imgDoctor,
      name: "Harrison Bosco",
      specialty: "Orthopaedic Surgeon",
      eventDate: "08/31/2026",
      productCategory: "Knee",
      product: "Knee - 1Team",
      orSettings: "ASC",
      typeOfVisit: "In Person",
      siteDetails: "Advanced Center for Joint Surgery - Cumming, Cumming",
      credentials: ["OR visitor release form", "Influenza Immunization", "TB test (within the last 12 months)", "COVID 19 Immunization", "CV", "Medical License", "Certificate of liability"]
    },
    {
      id: 2,
      doctorImage: imgEllipse33,
      name: "Ronald Richards",
      specialty: "Orthopaedic Surgeon",
      eventDate: "09/14/2026",
      productCategory: "Knee",
      product: "Knee - 1Team",
      orSettings: "ASC",
      typeOfVisit: "In Person",
      siteDetails: "Advanced Center for Joint Surgery - Cumming, Cumming",
      credentials: ["OR visitor release form", "COVID 19 Immunization", "Medical License", "Certificate of liability"]
    },
    {
      id: 3,
      doctorImage: imgEllipse34,
      name: "Courtney Henry",
      specialty: "Orthopaedic Surgeon",
      eventDate: "06/12/2026",
      productCategory: "Knee",
      product: "Knee - 1Team",
      orSettings: "ASC",
      typeOfVisit: "In Person",
      siteDetails: "Advanced Center for Joint Surgery - Cumming, Cumming",
      credentials: ["OR visitor release form", "Influenza Immunization", "TB test (within the last 12 months)", "CV", "Certificate of liability"]
    },
    {
      id: 4,
      doctorImage: imgEllipse35,
      name: "Leslie Alexander",
      specialty: "Orthopaedic Surgeon",
      eventDate: "07/08/2026",
      productCategory: "Knee",
      product: "Knee - 1Team",
      orSettings: "ASC",
      typeOfVisit: "In Person",
      siteDetails: "Advanced Center for Joint Surgery - Cumming, Cumming",
      credentials: ["Influenza Immunization", "COVID 19 Immunization", "CV", "Medical License"]
    },
    {
      id: 5,
      doctorImage: imgEllipse36,
      name: "Robert Fox",
      specialty: "Orthopaedic Surgeon",
      eventDate: "08/14/2026",
      productCategory: "Knee",
      product: "Knee - 1Team",
      orSettings: "ASC",
      typeOfVisit: "In Person",
      siteDetails: "Advanced Center for Joint Surgery - Cumming, Cumming",
      credentials: ["OR visitor release form", "TB test (within the last 12 months)", "COVID 19 Immunization", "Medical License", "Certificate of liability"]
    },
    {
      id: 6,
      doctorImage: imgEllipse37,
      name: "Eleanor Pena",
      specialty: "Orthopaedic Surgeon",
      eventDate: "09/03/2026",
      productCategory: "Knee",
      product: "Knee - 1Team",
      orSettings: "ASC",
      typeOfVisit: "In Person",
      siteDetails: "Advanced Center for Joint Surgery - Cumming, Cumming",
      credentials: ["OR visitor release form", "Influenza Immunization", "COVID 19 Immunization", "CV"]
    },
    {
      id: 7,
      doctorImage: imgEllipse38,
      name: "Floyd Miles",
      specialty: "Orthopaedic Surgeon",
      eventDate: "10/19/2026",
      productCategory: "Knee",
      product: "Knee - 1Team",
      orSettings: "ASC",
      typeOfVisit: "In Person",
      siteDetails: "Advanced Center for Joint Surgery - Cumming, Cumming",
      credentials: ["OR visitor release form", "Influenza Immunization", "TB test (within the last 12 months)", "COVID 19 Immunization", "CV", "Medical License"]
    },
    {
      id: 8,
      doctorImage: imgEllipse39,
      name: "Kathryn Murphy",
      specialty: "Orthopaedic Surgeon",
      eventDate: "11/05/2026",
      productCategory: "Knee",
      product: "Knee - 1Team",
      orSettings: "ASC",
      typeOfVisit: "In Person",
      siteDetails: "Advanced Center for Joint Surgery - Cumming, Cumming",
      credentials: ["TB test (within the last 12 months)", "COVID 19 Immunization", "Medical License", "Certificate of liability"]
    },
    {
      id: 9,
      doctorImage: imgEllipse40,
      name: "Marvin McKinney",
      specialty: "Orthopaedic Surgeon",
      eventDate: "12/11/2026",
      productCategory: "Knee",
      product: "Knee - 1Team",
      orSettings: "ASC",
      typeOfVisit: "In Person",
      siteDetails: "Advanced Center for Joint Surgery - Cumming, Cumming",
      credentials: ["OR visitor release form", "Influenza Immunization", "CV", "Medical License", "Certificate of liability"]
    }
  ];

  const handleAcceptSurgeon = (surgeonId: number) => {
    const surgeon = surgeons.find(s => s.id === surgeonId);
    if (surgeon) {
      setSelectedSurgeon({ id: surgeon.id, name: surgeon.name });
      setAcceptDialogOpen(true);
    }
  };

  const handleViewProfile = (surgeonId: number) => {
    const surgeon = surgeons.find(s => s.id === surgeonId);
    if (surgeon) {
      setProfileSurgeon({
        name: surgeon.name,
        title: surgeon.specialty,
        image: surgeon.doctorImage,
        productCategory: surgeon.productCategory,
        siteDetails: surgeon.siteDetails,
      });
      setIsProfileModalOpen(true);
    }
  };

  const handleRejectAll = () => {
    setRejectDialogOpen(true);
  };

  const handleReSearch = () => {
    console.log('Re-searching with updated criteria');
    // TODO: Implement re-search logic - this would typically refresh the results
    // For now, just keep the user on the same page with updated results
  };

  const handleAcceptSubmit = (acceptanceData: any) => {
    console.log('Acceptance submitted for surgeon:', selectedSurgeon?.name, 'with data:', acceptanceData);
    
    // Show success toast using the imported design styling
    toast(
      <div className="bg-[#66c31a] rounded-lg px-[23px] py-2 flex items-center justify-center gap-2.5">
        <div className="font-['Noto_Sans:Regular',_sans-serif] leading-[17px] text-[#ffffff] text-[0px] text-left text-nowrap">
          <p className="block font-['Noto_Sans:Display_Bold',_sans-serif] font-bold mb-0 text-[13px]">
            Success! 
          </p>
          <p className="block font-['Noto_Sans:Medium',_sans-serif] text-[11px]">
            Your request is now with the admin.
          </p>
        </div>
      </div>,
      {
        duration: 3000,
        style: {
          background: 'transparent',
          border: 'none',
          boxShadow: 'none',
          padding: '0',
        },
      }
    );
    
    setAcceptDialogOpen(false);
    setSelectedSurgeon(null);
    
    // Navigate back to search page in initial state after a delay
    setTimeout(() => {
      if (onBackToSearch) {
        onBackToSearch();
      }
    }, 2000);
  };

  const handleAcceptDialogClose = () => {
    setAcceptDialogOpen(false);
    setSelectedSurgeon(null);
  };

  const handleRejectSubmit = (reason: string) => {
    console.log('All surgeons rejected with reason:', reason);
    // Show success toast
    toast.success("All surgeons have been rejected successfully", {
      description: `Reason: ${reason}`,
      duration: 3000,
    });
    
    // Redirect to search page after a short delay
    setTimeout(() => {
      if (onBackToSearch) {
        onBackToSearch();
      }
    }, 1500);
  };

  const handleRejectDialogClose = () => {
    setRejectDialogOpen(false);
  };

  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-col items-center justify-start p-0 relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] min-h-screen w-full">
      <div className="basis-0 box-border content-stretch flex flex-col grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
        <ComponentsNavbar onNavigateToProfile={onNavigateToProfile} onLogout={onLogout} onNavigateToHome={onNavigateToHome} />
        
        <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full flex flex-col overflow-hidden">
          <div className="relative w-full bg-gradient-to-br from-[#f8f9fb] via-white to-[#f0f4f8] flex flex-col overflow-hidden flex-1">
            <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start pb-4 pt-0 px-4 relative w-full bg-gradient-to-br from-[#f8f9fb] via-white to-[#f0f4f8] flex-1 overflow-hidden">
              
              {/* Header */}
              <div className="glass-card rounded-none p-4 mb-2 shadow-sm sticky top-0 w-[calc(100%+2rem)] z-10 -mx-4">
                <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative size-full">
                  <TabsHeader onBackToSearch={onBackToSearch} onExistingRequests={onExistingRequests} />
                  <FilterHeader 
                    isExpanded={isFilterExpanded}
                    onToggle={() => setIsFilterExpanded(!isFilterExpanded)}
                  />
                  {isFilterExpanded && <SearchHeader />}
                </div>
              </div>

              {/* Search Form */}
              <SearchForm isVisible={isFilterExpanded} onReSearch={handleReSearch} />

              {/* Results container */}
              <div className="flex-1 flex flex-col w-full overflow-hidden min-h-0">
                
                {/* Search Bar */}
                <div className="mb-4 shrink-0">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search requests..."
                      className="w-full bg-white/90 backdrop-blur-md border-2 border-[#E5E7EB] rounded-xl pl-4 pr-10 h-11 text-[13px] text-[#303030] font-['Noto_Sans',_sans-serif] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] placeholder:text-[#9CA3AF] transition-all shadow-md hover:shadow-lg hover:bg-white"
                    />
                    <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 size-4 text-[#005587] z-10" />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto pb-3 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    {surgeons.map((surgeon) => (
                      <ProfileCard
                        key={surgeon.id}
                        doctorImage={surgeon.doctorImage}
                        name={surgeon.name}
                        specialty={surgeon.specialty}
                        eventDate={surgeon.eventDate}
                        productCategory={surgeon.productCategory}
                        product={surgeon.product}
                        orSettings={surgeon.orSettings}
                        typeOfVisit={surgeon.typeOfVisit}
                        siteDetails={surgeon.siteDetails}
                        credentials={surgeon.credentials}
                        onAccept={() => handleAcceptSurgeon(surgeon.id)}
                        onViewProfile={() => handleViewProfile(surgeon.id)}
                      />
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Sticky Reject All button */}
        <div className="bg-[#ffffff] relative shadow-[0px_-1px_11.2px_0px_rgba(0,0,0,0.13)] shrink-0 w-full">
          <div className="flex flex-col items-end justify-end relative size-full">
            <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end px-[30px] py-[13px] relative w-full">
              <button 
                onClick={handleRejectAll}
                className="bg-[#E8EEF3] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-[9px] relative rounded shrink-0 hover:bg-[#d0dce5] transition-colors"
              >
                <XCircle className="size-[15px] text-[#140B42] shrink-0" />
                <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[12px] text-left text-nowrap">
                  <p className="block leading-[normal] whitespace-pre">Reject All</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Accept Surgeon Dialog */}
        <AcceptSurgeonDialog
          isOpen={acceptDialogOpen}
          onClose={handleAcceptDialogClose}
          onSubmit={handleAcceptSubmit}
          surgeonName={selectedSurgeon?.name || ""}
        />

        {/* Reject Surgeons Dialog */}
        <RejectSurgeonDialog
          isOpen={rejectDialogOpen}
          onClose={handleRejectDialogClose}
          onSubmit={handleRejectSubmit}
        />

        {/* Profile Modal */}
        {profileSurgeon && (
          <ProfileModal
            isOpen={isProfileModalOpen}
            onClose={() => {
              setIsProfileModalOpen(false);
              setProfileSurgeon(null);
            }}
            surgeon={profileSurgeon}
          />
        )}

      </div>
    </div>
  );
}