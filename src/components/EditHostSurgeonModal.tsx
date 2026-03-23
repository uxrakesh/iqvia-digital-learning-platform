import { useState, useEffect, useRef } from "react";
import { X, Camera, ChevronDown, Search, Check } from "lucide-react";

interface HostSurgeonProfileData {
  profileImage: string;
  professionalType: string;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  zip: string;
  selectedSites: string[];
  specialty: string;
  productCategory: string;
  product: string;
  philosophy: string;
  biography: string;
}

interface EditHostSurgeonModalProps {
  isOpen: boolean;
  onClose: () => void;
  surgeon: {
    lastName: string;
    firstName: string;
    email: string;
  } | null;
  onSave?: (data: HostSurgeonProfileData) => void;
}

// Available sites list
const availableSites = [
  "IQVIA UNITYPOINT HEALTH - MERITER, MADISON",
  "AURORA BAYCARE MEDICAL CTR, GREEN BAY",
  "Baptist Health Orthopedic Care, Miami",
  "Cleveland Clinic Main Campus, Cleveland",
  "Mayo Clinic, Rochester",
  "Johns Hopkins Hospital, Baltimore",
  "Massachusetts General Hospital, Boston",
  "Northwestern Memorial Hospital, Chicago",
  "Stanford Health Care, Palo Alto",
  "Cedars-Sinai Medical Center, Los Angeles",
  "Mount Sinai Hospital, New York",
  "Duke University Hospital, Durham",
  "UPMC Presbyterian, Pittsburgh",
  "Emory University Hospital, Atlanta",
  "Houston Methodist Hospital, Houston",
];

// Product expertise data - cascading
const productCategoryOptions = ["Hip Systems", "Knee Systems", "Shoulder Systems", "Spinal Systems", "Trauma Care"];

const productsByCategory: Record<string, string[]> = {
  "Hip Systems": [
    "APEX - Heritage Hip Solutions",
    "APEX - Zenith",
    "APEX - M9 Acetabular Platform",
    "APEX - Precision Complete",
    "APEX - Horizon Complete",
  ],
  "Knee Systems": [
    "Signature - The Customized Knee Platform",
    "Guardian Complete Knee System",
    "Cambridge Partial Knee",
    "Evolution Complete Knee Solution",
  ],
  "Shoulder Systems": [
    "Comprehensive Shoulder System",
    "Sidus Stem-Free Shoulder",
    "Verso Shoulder System",
  ],
  "Spinal Systems": [
    "Mobi-C Cervical Disc",
    "Polaris 5.5 Spinal System",
    "Timberline Lateral Fusion System",
  ],
  "Trauma Care": [
    "Natural Nail System",
    "NCB Plating System",
    "Periarticular Plating System",
  ],
};

const philosophiesByProduct: Record<string, string[]> = {
  "APEX - Heritage Hip Solutions": [
    "Anterior Direct – Table-Mounted",
    "Anterior Direct – Free-Standing",
    "Dorsal Technique",
    "Lateral Technique",
  ],
  "APEX - Zenith": [
    "Anterior Direct Revision – Free-Standing",
    "Dorsal Revision Technique",
    "Sequential Revision",
  ],
  "APEX - M9 Acetabular Platform": [
    "Anterior Direct – Table-Mounted",
    "Anterior Direct – Free-Standing",
    "Dorsal Technique",
  ],
  "APEX - Precision Complete": [
    "Anterior Direct – Table-Mounted",
    "Dorsal Technique",
    "Lateral Technique",
  ],
  "APEX - Horizon Complete": [
    "Anterior Direct – Table-Mounted",
    "Anterior Direct – Free-Standing",
  ],
  "Signature - The Customized Knee Platform": [
    "Measured Resection",
    "Gap Balancing",
    "Robotic-Assisted",
  ],
  "Guardian Complete Knee System": [
    "Measured Resection",
    "Gap Balancing",
  ],
  "Cambridge Partial Knee": [
    "Minimally Invasive",
    "Robotic-Assisted",
  ],
  "Evolution Complete Knee Solution": [
    "Measured Resection",
    "Gap Balancing",
  ],
};

function InputField({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  readOnly = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  placeholder?: string;
  readOnly?: boolean;
}) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className={`font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[13px] text-left text-nowrap font-semibold ${readOnly ? 'text-[#999999]' : 'text-[#303030]'}`}>
          <p className="block leading-[normal]">{label}</p>
        </div>
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`w-full rounded-lg px-4 py-2.5 h-10 text-[13px] placeholder:text-[#999999] font-['Noto_Sans',_sans-serif] transition-all ${readOnly ? "bg-white/30 backdrop-blur-sm border-2 border-[#D1D5DB]/40 text-[#999999] cursor-not-allowed" : "bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] text-[#303030] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587]"}`}
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[13px] text-left text-nowrap font-semibold">
          <p className="block leading-[normal]">{label}</p>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 py-2.5 text-[13px] text-[#303030] placeholder:text-[#999999] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] font-['Noto_Sans',_sans-serif] resize-none transition-all"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder = "Select",
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
  placeholder?: string;
  disabled?: boolean;
}) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className={`font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[13px] text-left text-nowrap font-semibold ${disabled ? 'text-[#999999]' : 'text-[#303030]'}`}>
          <p className="block leading-[normal]">{label}</p>
        </div>
      </div>
      <div className="relative w-full">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`w-full rounded-lg px-4 py-2.5 h-10 text-[13px] font-['Noto_Sans',_sans-serif] appearance-none pr-8 transition-all ${disabled ? "bg-white/30 backdrop-blur-sm border-2 border-[#D1D5DB]/40 text-[#999999] cursor-not-allowed" : "bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] text-[#303030] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587]"}`}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 size-4 pointer-events-none ${disabled ? 'text-[#999999]' : 'text-[#005587]'}`} />
      </div>
    </div>
  );
}

function MultiSelectSiteField({
  selectedSites,
  onChange,
  maxSelections = 5,
}: {
  selectedSites: string[];
  onChange: (sites: string[]) => void;
  maxSelections?: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [siteOrDays, setSiteOrDays] = useState<Record<string, string[]>>({});
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredSites = availableSites.filter((site) =>
    site.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSite = (site: string) => {
    if (selectedSites.includes(site)) {
      onChange(selectedSites.filter((s) => s !== site));
      setSiteOrDays((prev) => {
        const next = { ...prev };
        delete next[site];
        return next;
      });
    } else if (selectedSites.length < maxSelections) {
      onChange([...selectedSites, site]);
    }
  };

  const removeSite = (site: string) => {
    onChange(selectedSites.filter((s) => s !== site));
    setSiteOrDays((prev) => {
      const next = { ...prev };
      delete next[site];
      return next;
    });
  };

  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  const toggleDay = (site: string, day: string) => {
    setSiteOrDays((prev) => {
      const current = prev[site] || [];
      if (current.includes(day)) {
        return { ...prev, [site]: current.filter((d) => d !== day) };
      } else {
        return { ...prev, [site]: [...current, day] };
      }
    });
  };

  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#505050] text-[12px] text-left text-nowrap">
          <p className="block leading-[normal]">Select Site* <span className="text-[#898989] text-[10px]">(up to {maxSelections})</span></p>
        </div>
      </div>

      <div ref={ref} className="relative w-full">
        {/* Trigger button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 flex items-center justify-between text-[12px] focus:outline-none focus:ring-1 focus:ring-[#140B42] cursor-pointer font-['Noto_Sans',_sans-serif] min-h-[38px]"
        >
          <span className={selectedSites.length > 0 ? "text-[#303030]" : "text-[#c1c1c1]"}>
            {selectedSites.length > 0
              ? `${selectedSites.length} site${selectedSites.length > 1 ? "s" : ""} selected`
              : "Search and select sites..."}
          </span>
          <ChevronDown className={`size-3.5 text-[#898989] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {/* Selected sites pills */}
        {selectedSites.length > 0 && (
          <div className="flex flex-col gap-2.5 mt-2">
            {selectedSites.map((site) => (
              <div
                key={site}
                className="bg-[#f8fafc] border border-[#E8EEF3] rounded-[6px] p-2.5 font-['Noto_Sans',_sans-serif]"
              >
                {/* Site name + remove */}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className="inline-flex items-center gap-1 bg-[#E8EEF3] text-[#140B42] text-[10px] px-2 py-1 rounded-[12px]"
                  >
                    <span className="truncate max-w-[200px]" title={site}>{site}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSite(site);
                      }}
                      className="size-3 flex items-center justify-center rounded-full hover:bg-[#140B42] hover:text-white transition-colors shrink-0"
                    >
                      <X className="size-2" />
                    </button>
                  </span>
                </div>
                {/* OR Days */}
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] text-[#505050] shrink-0">OR Days:</span>
                  <div className="flex gap-2.5">
                    {weekdays.map((day) => {
                      const isActive = (siteOrDays[site] || []).includes(day);
                      return (
                        <label
                          key={day}
                          className="flex items-center gap-1 cursor-pointer select-none"
                        >
                          <div
                            onClick={() => toggleDay(site, day)}
                            className={`size-3.5 border rounded-[2px] flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                              isActive
                                ? "bg-[#140B42] border-[#140B42]"
                                : "bg-white border-[#cccccc] hover:border-[#140B42]"
                            }`}
                          >
                            {isActive && <Check className="size-2.5 text-white" />}
                          </div>
                          <span className="text-[#505050] text-[10px]">{day}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-[#dddddd] rounded-[4px] shadow-lg overflow-hidden">
            {/* Search */}
            <div className="p-2 border-b border-[#ededed]">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sites..."
                  className="w-full bg-[#f6f6f6] border border-[#dddddd] rounded-[3px] pl-7 pr-2.5 py-2 text-[12px] text-[#303030] placeholder:text-[#c1c1c1] focus:outline-none focus:ring-1 focus:ring-[#140B42] font-['Noto_Sans',_sans-serif]"
                  autoFocus
                />
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 size-3 text-[#898989]" />
              </div>
            </div>

            {/* Options */}
            <div className="max-h-[180px] overflow-y-auto">
              {filteredSites.length > 0 ? (
                filteredSites.map((site) => {
                  const isSelected = selectedSites.includes(site);
                  const isDisabled = !isSelected && selectedSites.length >= maxSelections;
                  return (
                    <button
                      key={site}
                      type="button"
                      onClick={() => !isDisabled && toggleSite(site)}
                      disabled={isDisabled}
                      className={`w-full text-left px-3 py-2 text-[12px] font-['Noto_Sans',_sans-serif] transition-colors flex items-center gap-2 ${
                        isDisabled
                          ? "opacity-40 cursor-not-allowed"
                          : isSelected
                          ? "bg-[#E8EEF3] text-[#140B42]"
                          : "text-[#303030] hover:bg-[#E8EEF3]"
                      }`}
                    >
                      <div className={`size-3.5 border rounded-[2px] flex items-center justify-center shrink-0 ${isSelected ? "bg-[#140B42] border-[#140B42]" : "border-[#cccccc]"}`}>
                        {isSelected && <Check className="size-2.5 text-white" />}
                      </div>
                      <span className="truncate">{site}</span>
                    </button>
                  );
                })
              ) : (
                <div className="px-3 py-3 text-[12px] text-[#898989] text-center font-['Noto_Sans',_sans-serif]">
                  No sites found
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function EditHostSurgeonModal({
  isOpen,
  onClose,
  surgeon,
  onSave,
}: EditHostSurgeonModalProps) {
  const [formData, setFormData] = useState<HostSurgeonProfileData>({
    profileImage: "",
    professionalType: "",
    title: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    zip: "",
    selectedSites: [],
    specialty: "",
    productCategory: "",
    product: "",
    philosophy: "",
    biography: "",
  });

  useEffect(() => {
    if (surgeon) {
      setFormData({
        profileImage: "",
        professionalType: "Orthopedic Surgeon",
        title: "MD",
        firstName: surgeon.firstName,
        lastName: surgeon.lastName,
        email: surgeon.email,
        phone: "(555) 123-4567",
        zip: "33176",
        selectedSites: ["IQVIA UNITYPOINT HEALTH - MERITER, MADISON", "AURORA BAYCARE MEDICAL CTR, GREEN BAY"],
        specialty: "Joint Replacement",
        productCategory: "Hip Systems",
        product: "APEX - Heritage Hip Solutions",
        philosophy: "Anterior Direct – Table-Mounted",
        biography:
          "Board-certified, fellowship-trained orthopedic surgeon specializing in adult hip and knee joint replacement surgery, including hip resurfacing, anterior approach hip replacement, robotic-assisted partial and total knee replacement, and revision joint replacement.",
      });
    }
  }, [surgeon]);

  if (!isOpen || !surgeon) return null;

  const updateField = (field: keyof HostSurgeonProfileData, value: string | string[]) => {
    if (field === "productCategory") {
      setFormData((prev) => ({ ...prev, productCategory: value as string, product: "", philosophy: "" }));
    } else if (field === "product") {
      setFormData((prev) => ({ ...prev, product: value as string, philosophy: "" }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleSave = () => {
    onSave?.(formData);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const availableProducts = formData.productCategory
    ? productsByCategory[formData.productCategory] || []
    : [];

  const availablePhilosophies = formData.product
    ? philosophiesByProduct[formData.product] || []
    : [];

  return (
    <div
      className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white relative rounded-[8px] w-full max-w-[600px] max-h-[90vh] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
        <div
          aria-hidden="true"
          className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex items-center justify-center size-[35px] hover:bg-gray-100 rounded-md transition-colors z-10"
          type="button"
          aria-label="Close modal"
        >
          <X className="w-5 h-5 text-[#303030]" />
        </button>

        {/* Modal Content */}
        <div className="flex flex-col h-full overflow-hidden p-4">
          {/* Header */}
          <div className="flex flex-col gap-2 items-start justify-start relative shrink-0 w-full mb-4">
            <div className="content-stretch flex flex-col gap-1.5 items-start justify-start relative shrink-0">
              <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2e2e2e] text-[14px] w-full">
                <p className="leading-[normal] text-[16px] font-bold">
                  Edit Host Surgeon Profile
                </p>
              </div>
            </div>
            <div className="h-0 opacity-[0.34] relative shrink-0 w-full">
              <div
                aria-hidden="true"
                className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
              />
              <div className="relative size-full">
                <div className="h-0 w-full" />
              </div>
            </div>
          </div>

          {/* Scrollable Form Content */}
          <div className="flex-1 overflow-y-auto pr-1">
            <div className="flex flex-col gap-4">
              {/* Profile Picture */}
              <div className="flex flex-col gap-1 items-center justify-center w-full">
                <div className="relative size-[80px] shrink-0">
                  <div className="w-full h-full rounded-full bg-[#E8EEF3] flex items-center justify-center overflow-hidden border-2 border-[#dddddd]">
                    {formData.profileImage ? (
                      <img
                        src={formData.profileImage}
                        alt="Profile"
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <span className="font-['Noto_Sans',_sans-serif] text-[#140B42] text-[24px] font-bold">
                        {formData.firstName.charAt(0)}
                        {formData.lastName.charAt(0)}
                      </span>
                    )}
                  </div>
                  <button
                    className="absolute bottom-0 right-0 bg-[#140B42] rounded-full size-[24px] flex items-center justify-center hover:bg-[#0D0830] transition-colors"
                    type="button"
                  >
                    <Camera className="size-3 text-white" />
                  </button>
                </div>
                <div className="font-['Noto_Sans',_sans-serif] text-[10px] text-[#898989] mt-1">
                  Click camera icon to change photo
                </div>
              </div>

              {/* Personal Information Section */}
              <div className="flex items-center gap-2 w-full pb-2 border-b border-[#E8EEF3]">
                <p className="font-['Noto_Sans',_sans-serif] text-[11px] uppercase tracking-wider text-[#005587]">Personal Information</p>
              </div>

              {/* Professional Type & Title - 2 column */}
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Professional Type"
                  value={formData.professionalType}
                  onChange={(val) => updateField("professionalType", val)}
                  placeholder="e.g. Orthopedic Surgeon"
                />
                <InputField
                  label="Title"
                  value={formData.title}
                  onChange={(val) => updateField("title", val)}
                  placeholder="e.g. MD, DO"
                />
              </div>

              {/* First Name & Last Name - 2 column */}
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="First Name"
                  value={formData.firstName}
                  onChange={(val) => updateField("firstName", val)}
                />
                <InputField
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(val) => updateField("lastName", val)}
                />
              </div>

              {/* Email & Phone - 2 column */}
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Email"
                  value={formData.email}
                  onChange={(val) => updateField("email", val)}
                  type="email"
                  readOnly
                />
                <InputField
                  label="Phone"
                  value={formData.phone}
                  onChange={(val) => updateField("phone", val)}
                  type="tel"
                />
              </div>

              {/* ZIP & Specialty - 2 column */}
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="ZIP"
                  value={formData.zip}
                  onChange={(val) => updateField("zip", val)}
                />
                <InputField
                  label="Specialty"
                  value={formData.specialty}
                  onChange={(val) => updateField("specialty", val)}
                  placeholder="e.g. Joint Replacement"
                />
              </div>

              {/* Site Details Section */}
              <div className="flex items-center gap-2 w-full pb-2 border-b border-[#E8EEF3] mt-2">
                <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#005587] uppercase tracking-wider">Site Details</p>
              </div>

              {/* Multi-select Site Dropdown */}
              <MultiSelectSiteField
                selectedSites={formData.selectedSites}
                onChange={(sites) => updateField("selectedSites" as any, sites as any)}
              />

              {/* Product Expertise & Philosophy Section */}
              <div className="flex items-center gap-2 w-full pb-2 border-b border-[#E8EEF3] mt-2">
                <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#005587] uppercase tracking-wider">Product Expertise & Philosophy*</p>
              </div>

              <SelectField
                label="Product Category*"
                value={formData.productCategory}
                onChange={(val) => updateField("productCategory", val)}
                options={productCategoryOptions}
                placeholder="Select product category"
              />

              <div className="grid grid-cols-2 gap-3">
                <SelectField
                  label="Product*"
                  value={formData.product}
                  onChange={(val) => updateField("product", val)}
                  options={availableProducts}
                  placeholder="Select product"
                  disabled={!formData.productCategory}
                />
                <SelectField
                  label="Philosophy*"
                  value={formData.philosophy}
                  onChange={(val) => updateField("philosophy", val)}
                  options={availablePhilosophies}
                  placeholder="Select philosophy"
                  disabled={!formData.product}
                />
              </div>

              {/* Additional Information Section */}
              <div className="flex items-center gap-2 w-full pb-2 border-b border-[#E8EEF3] mt-2">
                <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#005587] uppercase tracking-wider">Additional Information</p>
              </div>

              {/* Biography */}
              <TextAreaField
                label="Biography"
                value={formData.biography}
                onChange={(val) => updateField("biography", val)}
                rows={5}
              />

              {/* Privacy Notice - REMOVED */}
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-end gap-3 pt-4 mt-2 border-t border-[#eeeeee] shrink-0">
            <button
              onClick={onClose}
              className="px-5 py-2 border border-[#dddddd] rounded-[4px] text-[#303030] text-[12px] font-['Noto_Sans',_sans-serif] hover:bg-gray-50 transition-colors"
              type="button"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
              type="button"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}