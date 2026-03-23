import { useState, useEffect } from "react";
import { X, Camera, ChevronDown } from "lucide-react";
import { Checkbox } from "./ui/checkbox";

interface SurgeonProfileData {
  id: number;
  profileImage: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  npi: string;
  professionalType: string;
  instituteName: string;
  instituteAddress: string;
  zipCode: string;
  yearsInPractice: string;
  salesRepName: string;
  salesRepEmail: string;
  biography: string;
}

interface EditSurgeonProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  surgeon: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    npi: string;
  } | null;
  onSave?: (data: SurgeonProfileData) => void;
}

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
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
  placeholder?: string;
}) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[13px] text-left text-nowrap font-semibold">
          <p className="block leading-[normal]">{label}</p>
        </div>
      </div>
      <div className="relative w-full">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 py-2.5 h-10 text-[13px] text-[#303030] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] font-['Noto_Sans',_sans-serif] appearance-none pr-8 transition-all"
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#005587] pointer-events-none" />
      </div>
    </div>
  );
}

const professionalTypeOptions = ["MD", "DO", "DPM", "PhD", "Other"];
const yearsInPracticeOptions = ["0-2", "3-5", "6-10", "11-15", "16-20", "21-25", "26-30", "30+"];

export function EditSurgeonProfileModal({
  isOpen,
  onClose,
  surgeon,
  onSave,
}: EditSurgeonProfileModalProps) {
  const [formData, setFormData] = useState<SurgeonProfileData>({
    id: 0,
    profileImage: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    npi: "",
    professionalType: "",
    instituteName: "",
    instituteAddress: "",
    zipCode: "",
    yearsInPractice: "",
    salesRepName: "",
    salesRepEmail: "",
    biography: "",
  });

  useEffect(() => {
    if (surgeon) {
      setFormData({
        id: surgeon.id,
        profileImage: "",
        firstName: surgeon.firstName,
        lastName: surgeon.lastName,
        email: surgeon.email,
        phone: "(555) 123-4567",
        npi: surgeon.npi,
        professionalType: "MD",
        instituteName: "Baptist Health Orthopedic Care",
        instituteAddress: "8900 N Kendall Dr, Miami, FL 33176",
        zipCode: "33176",
        yearsInPractice: "11-15",
        salesRepName: "Sarah Johnson",
        salesRepEmail: "sarah.johnson@iqvia.com",
        biography:
          "Board-certified, fellowship-trained orthopedic surgeon specializing in adult hip and knee joint replacement surgery, including hip resurfacing, anterior approach hip replacement, robotic-assisted partial and total knee replacement, and revision joint replacement.",
      });
    }
  }, [surgeon]);

  if (!isOpen || !surgeon) return null;

  const updateField = (field: keyof SurgeonProfileData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2e2e2e] text-[14px] w-full">
                <p className="leading-[normal] text-[16px] font-bold">
                  Edit Profile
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
            <div className="flex flex-col gap-4 px-1">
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
                      <span className="font-['Noto_Sans:Bold',_sans-serif] text-[#140B42] text-[24px] font-bold">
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

              {/* Professional Details Section */}
              <div className="flex items-center gap-2 w-full pb-2 border-b border-[#E8EEF3] mt-2">
                <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#005587] uppercase tracking-wider">Professional Details</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="NPI*"
                  value={formData.npi}
                  onChange={(val) => updateField("npi", val)}
                />
                <SelectField
                  label="Professional Type and Title (MD/DO)*"
                  value={formData.professionalType}
                  onChange={(val) => updateField("professionalType", val)}
                  options={professionalTypeOptions}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Site Name*"
                  value={formData.instituteName}
                  onChange={(val) => updateField("instituteName", val)}
                />
                <InputField
                  label="Site Details*"
                  value={formData.instituteAddress}
                  onChange={(val) => updateField("instituteAddress", val)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Zip Code*"
                  value={formData.zipCode}
                  onChange={(val) => updateField("zipCode", val)}
                />
                <SelectField
                  label="Years in Practice*"
                  value={formData.yearsInPractice}
                  onChange={(val) => updateField("yearsInPractice", val)}
                  options={yearsInPracticeOptions}
                />
              </div>

              {/* Sales Representative Section */}
              <div className="flex items-center gap-2 w-full pb-2 border-b border-[#E8EEF3] mt-2">
                <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#005587] uppercase tracking-wider">Sales Representative</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="Sales Rep Name"
                  value={formData.salesRepName}
                  onChange={(val) => updateField("salesRepName", val)}
                />
                <InputField
                  label="Sales Rep Email"
                  value={formData.salesRepEmail}
                  onChange={(val) => updateField("salesRepEmail", val)}
                  readOnly
                />
              </div>

              {/* Additional Information Section */}
              <div className="flex items-center gap-2 w-full pb-2 border-b border-[#E8EEF3] mt-2">
                <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#005587] uppercase tracking-wider">Additional Information</p>
              </div>

              <TextAreaField
                label="Biography"
                value={formData.biography}
                onChange={(val) => updateField("biography", val)}
                rows={5}
              />

              {/* Privacy Notice */}
              <div className="flex items-start gap-2.5 p-3 bg-[#f6f6f6] rounded-[4px]">
                <div className="mt-0.5 shrink-0">
                  <Checkbox checked disabled className="data-[state=checked]:bg-[#140B42] data-[state=checked]:border-[#140B42]" />
                </div>
                <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#505050] leading-[16px]">
                  Any personal information you provide to IQVIA for the purpose
                  of attending this event will be used solely for this event and
                  in accordance with IQVIA's Privacy Notice.
                </p>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-end gap-3 pt-4 mt-2 border-t border-[#eeeeee] shrink-0">
            <button
              onClick={onClose}
              className="px-5 py-2 border border-[#dddddd] rounded-[4px] text-[#303030] text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-gray-50 transition-colors"
              type="button"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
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