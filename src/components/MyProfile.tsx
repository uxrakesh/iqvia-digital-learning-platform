import React, { useState } from "react";
import imgImage3 from "figma:asset/a85f21d01298b29682a3ee5ede2460572627ced1.png";
import { ProfileDropdown } from "./ProfileDropdown";
import { Logo } from "./Logo";
import { toast } from "sonner@2.0.3";
import { User, Mail, Phone, Building2, MapPin, Save } from "lucide-react";

interface MyProfileProps {
  onNavigateToProfile: () => void;
  onLogout: () => void;
  onNavigateToHome?: () => void;
}

function ComponentsNavbar({ onNavigateToProfile, onLogout }: { onNavigateToProfile: () => void; onLogout: () => void }) {
  return (
    <div
      className="box-border content-stretch flex flex-row items-start justify-start p-0 relative w-full"
      data-name="Components / Navbar"
    >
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
              <div className="flex items-center justify-center max-w-6 relative shrink-0">
                <ProfileDropdown 
                  onNavigateToProfile={onNavigateToProfile}
                  onLogout={onLogout}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldLabel({ text, required = false }: { text: string; required?: boolean }) {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
      <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[13px] text-left font-semibold">
        <p className="block leading-[normal]">{text}{required && <span className="text-red-500 ml-0.5">*</span>}</p>
      </div>
    </div>
  );
}

function FieldInput({ placeholder, value, onChange, readOnly = false }: { placeholder: string; value: string; onChange: (value: string) => void; readOnly?: boolean }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      readOnly={readOnly}
      className={`w-full rounded-lg px-4 py-2.5 h-10 font-['Noto_Sans',_sans-serif] text-[13px] placeholder:text-[#999999] transition-all ${readOnly ? "bg-white/30 backdrop-blur-sm border-2 border-[#D1D5DB]/40 text-[#999999] cursor-not-allowed" : "bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] text-[#303030] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587]"}`}
    />
  );
}

function Field({ label, placeholder, value, onChange, readOnly = false, required = false }: { label: string; placeholder: string; value: string; onChange: (value: string) => void; readOnly?: boolean; required?: boolean }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <FieldLabel text={label} required={required} />
      <FieldInput placeholder={placeholder} value={value} onChange={onChange} readOnly={readOnly} />
    </div>
  );
}

function SelectField({ label, placeholder, value, onChange, options, required = false }: { label: string; placeholder: string; value: string; onChange: (value: string) => void; options: string[]; required?: boolean }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <FieldLabel text={label} required={required} />
      <div className="relative w-full">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 py-2.5 h-10 font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] appearance-none pr-8 cursor-pointer transition-all"
        >
          <option value="" className="text-[#999999]">{placeholder}</option>
          {options.map((option, index) => (
            <option key={index} value={option}>{option}</option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 12 12">
            <path d="M3 5L6.16667 8L9.33333 5H3Z" fill="#005587" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function TextAreaField({ label, value, onChange, required = false }: { label: string; value: string; onChange: (value: string) => void; required?: boolean }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[13px] text-left font-semibold">
          <p className="block leading-[normal]">
            {label}{required && <span className="text-red-500 ml-0.5">*</span>}
          </p>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter biography..."
        className="w-full h-[165px] bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 py-2.5 font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] placeholder:text-[#999999] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] resize-none transition-all"
      />
    </div>
  );
}

function ProfilePictureField({ onFileSelect }: { onFileSelect: (file: File | null) => void }) {
  // Use the same profile image as navbar for requesting surgeon
  const defaultProfileImage = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face";
  const [imagePreview, setImagePreview] = useState<string | null>(defaultProfileImage);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    onFileSelect(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[13px] text-left font-semibold">
          <p className="block leading-[normal]">
            Profile Picture<span className="text-red-500 ml-0.5">*</span>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-[#E8EEF3] border-2 border-solid border-[#005587] flex items-center justify-center overflow-hidden cursor-pointer hover:border-[#140B42] transition-colors">
          <img src={imagePreview || defaultProfileImage} alt="Profile" className="w-full h-full object-cover" />
        </div>
        <label className="cursor-pointer">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <span className="text-[13px] text-[#005587] font-semibold hover:text-[#140B42] transition-colors underline">
            Change Photo
          </span>
        </label>
      </div>
    </div>
  );
}

function ActionButtons({ onSave }: { onSave?: () => void }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0">
        <button
          onClick={onSave}
          className="bg-[#140B42] box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-[30px] py-2.5 relative rounded shrink-0 hover:bg-[#0D0830] transition-colors"
        >
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Save Changes</p>
          </div>
        </button>
      </div>
    </div>
  );
}

function FormContent({ onNavigateToProfile, onLogout, onNavigateToHome }: { onNavigateToProfile: () => void; onLogout: () => void; onNavigateToHome?: () => void }) {
  // Form state with dummy data
  const [formData, setFormData] = useState({
    firstName: "Harrison",
    lastName: "Bosco",
    email: "Harrison.bosco@sample.com",
    phone: "21 3342523453",
    npi: "9000000008",
    professionalType: "MD - Doctor of Medicine",
    instituteName: "Baptist Health Orthopedic Care",
    instituteAddress: "8900 N Kendall Dr, Miami, FL 33176",
    zipCode: "33176",
    yearsInPractice: "11-15 years",
    salesRepName: "Michael Chen",
    salesRepEmail: "michael.chen@iqvia.com",
    biography: "Board-certified, fellowship-trained orthopedic surgeon specializing in adult hip and knee joint replacement surgery, including hip resurfacing, anterior approach hip replacement, robotic-assisted partial and total knee replacement, and revision joint replacement."
  });

  const [profilePicture, setProfilePicture] = useState<File | null>(null);

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    toast.success("Profile updated successfully!");
    console.log("Profile data saved:", formData);
  };

  const professionalTypeOptions = [
    "MD - Doctor of Medicine",
    "DO - Doctor of Osteopathic Medicine",
    "PA - Physician Assistant",
    "NP - Nurse Practitioner"
  ];

  const yearsInPracticeOptions = [
    "0-2 years",
    "3-5 years",
    "6-10 years",
    "11-15 years",
    "16-20 years",
    "20+ years"
  ];

  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="overflow-x-clip overflow-y-auto relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-4 md:p-6 lg:p-8 relative size-full max-w-6xl mx-auto">
          <div className="flex flex-row items-center justify-between w-full mb-4">
            <div className="font-['Noto_Sans:Bold',_sans-serif] h-[23px] leading-[0] not-italic relative shrink-0 text-[#050505] text-[14px] text-left">
              <p className="block leading-[normal]">My Profile</p>
            </div>
            {onNavigateToHome && (
              <button
                onClick={onNavigateToHome}
                className="bg-[#140B42] box-border content-stretch flex flex-row gap-2 items-center justify-center px-4 py-2 relative rounded shrink-0 hover:bg-[#0D0830] transition-colors"
              >
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
                  <p className="block leading-[normal] whitespace-pre">Back to Home</p>
                </div>
              </button>
            )}
          </div>
          
          {/* Form Container with responsive padding */}
          <div className="basis-0 grow min-h-px min-w-px relative rounded-lg shrink-0 w-full">
            <div className="overflow-x-clip overflow-y-auto relative size-full">
              <div className="box-border content-stretch flex flex-col gap-6 items-start justify-start px-4 md:px-6 lg:px-8 py-6 relative size-full">
                
                {/* Personal Information Section */}
                <div className="flex items-center gap-3 w-full pb-3 border-b-2 border-[#E8EEF3]">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#005587]/10 to-[#4080A5]/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#005587]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <p className="font-['Noto_Sans',_sans-serif] text-[12px] tracking-wider text-[#005587] font-bold">Personal Information</p>
                </div>

                {/* Profile Picture Upload - Under Personal Information */}
                <ProfilePictureField onFileSelect={setProfilePicture} />

                {/* Responsive Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 w-full">
                  {/* Row 1 */}
                  <Field 
                    label="First Name" 
                    placeholder="Enter first name" 
                    value={formData.firstName} 
                    onChange={(value) => updateField('firstName', value)}
                    required
                  />
                  <Field 
                    label="Last Name" 
                    placeholder="Enter last name" 
                    value={formData.lastName}
                    onChange={(value) => updateField('lastName', value)}
                    required
                  />
                  
                  {/* Row 2 */}
                  <Field 
                    label="Email" 
                    placeholder="Enter email address" 
                    value={formData.email}
                    onChange={(value) => updateField('email', value)} 
                    readOnly
                    required
                  />
                  <Field 
                    label="Phone" 
                    placeholder="Enter phone number" 
                    value={formData.phone}
                    onChange={(value) => updateField('phone', value)} 
                  />
                </div>

                {/* Professional Details Section */}
                <div className="flex items-center gap-3 w-full pb-3 border-b-2 border-[#E8EEF3] mt-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#005587]/10 to-[#4080A5]/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#005587]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#005587] tracking-wider font-bold">Professional Details</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 w-full">
                  {/* Row 3 */}
                  <Field 
                    label="NPI" 
                    placeholder="Enter NPI number" 
                    value={formData.npi}
                    onChange={(value) => updateField('npi', value)}
                    required
                  />
                  <SelectField 
                    label="Professional Type and Title (MD/DO)" 
                    placeholder="Select professional type" 
                    value={formData.professionalType}
                    onChange={(value) => updateField('professionalType', value)}
                    options={professionalTypeOptions}
                    required
                  />
                  
                  {/* Row 4 */}
                  <Field 
                    label="Institute Name" 
                    placeholder="Enter institute name" 
                    value={formData.instituteName}
                    onChange={(value) => updateField('instituteName', value)}
                    required
                  />
                  <Field 
                    label="Institute Address" 
                    placeholder="Enter institute address" 
                    value={formData.instituteAddress}
                    onChange={(value) => updateField('instituteAddress', value)}
                    required
                  />
                  
                  {/* Row 5 */}
                  <Field 
                    label="Zip Code" 
                    placeholder="Enter zip code" 
                    value={formData.zipCode}
                    onChange={(value) => updateField('zipCode', value)}
                    required
                  />
                  <SelectField 
                    label="Years in Practice" 
                    placeholder="Select years in practice" 
                    value={formData.yearsInPractice}
                    onChange={(value) => updateField('yearsInPractice', value)}
                    options={yearsInPracticeOptions}
                    required
                  />
                </div>

                {/* Sales Representative Section */}
                <div className="flex items-center gap-3 w-full pb-3 border-b-2 border-[#E8EEF3] mt-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#005587]/10 to-[#4080A5]/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#005587]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#005587] tracking-wider font-bold">Sales Representative</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 w-full">
                  {/* Row 6 */}
                  <Field 
                    label="Sales Rep Name" 
                    placeholder="Enter sales rep name" 
                    value={formData.salesRepName}
                    onChange={(value) => updateField('salesRepName', value)} 
                  />
                  <Field 
                    label="Sales Rep Email" 
                    placeholder="Enter sales rep email" 
                    value={formData.salesRepEmail}
                    onChange={(value) => updateField('salesRepEmail', value)} 
                    readOnly
                  />
                </div>

                {/* Additional Information Section */}
                <div className="flex items-center gap-3 w-full pb-3 border-b-2 border-[#E8EEF3] mt-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#005587]/10 to-[#4080A5]/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#005587]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#005587] tracking-wider font-bold">Additional Information</p>
                </div>
                
                {/* Full-width fields */}
                <div className="w-full space-y-6">
                  <TextAreaField 
                    label="Biography" 
                    value={formData.biography}
                    onChange={(value) => updateField('biography', value)}
                    required
                  />
                </div>

                {/* Attestation with Checkbox */}
                <div className="w-full p-4 bg-[#f8f9fb] border border-[#E8EEF3] rounded-xl mt-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="mt-0.5 w-4 h-4 rounded border-2 border-[#005587] text-[#005587] focus:ring-2 focus:ring-[#005587] focus:ring-offset-0 cursor-pointer accent-[#005587]"
                    />
                    <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#505050] leading-[1.6]">
                      Any personal information you provide to IQVIA for the purpose of attending this event will be used solely for this event and in accordance with IQVIA's Privacy Notice.{' '}
                      <a 
                        href="https://www.iqvia.com/about-us/privacy/privacy-policy" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[#0C7BC0] font-semibold hover:text-[#005587] underline transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Read More
                      </a>
                    </p>
                  </label>
                </div>

                {/* Cancel and Save Buttons - Inside Form */}
                <div className="flex justify-end gap-4 w-full pt-4">
                  <button
                    onClick={onNavigateToHome}
                    className="px-8 py-2.5 bg-white border-2 border-[#005587] text-[#005587] font-['Noto_Sans',_sans-serif] font-bold text-[13px] rounded-xl hover:bg-[#f0f7fb] transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-8 py-2.5 bg-gradient-to-r from-[#140B42] to-[#005587] text-white font-['Noto_Sans',_sans-serif] font-bold text-[13px] rounded-xl hover:shadow-lg transition-all"
                  >
                    Save
                  </button>
                </div>
                
              </div>
            </div>
            <div className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-col h-[31px] items-center justify-end opacity-0 pb-2.5 pt-0 px-0 relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full">
      <div className="font-['Noto_Sans:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(42,42,42,0.55)] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Copyright © 2026 IQVIA. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}

function Container({ onNavigateToProfile, onLogout, onNavigateToHome }: { onNavigateToProfile: () => void; onLogout: () => void; onNavigateToHome?: () => void }) {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row items-start justify-start p-0 relative shrink-0 w-full">
        <ComponentsNavbar onNavigateToProfile={onNavigateToProfile} onLogout={onLogout} />
      </div>
      <FormContent onNavigateToProfile={onNavigateToProfile} onLogout={onLogout} onNavigateToHome={onNavigateToHome} />
      <Footer />
    </div>
  );
}

export function MyProfile({ onNavigateToProfile, onLogout, onNavigateToHome }: MyProfileProps) {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-col items-center justify-start p-0 relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] min-h-screen w-full"
      data-name="My Profile"
    >
      <Container onNavigateToProfile={onNavigateToProfile} onLogout={onLogout} onNavigateToHome={onNavigateToHome} />
    </div>
  );
}