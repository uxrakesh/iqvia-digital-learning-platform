import React, { useState } from "react";
import imgImage3 from "figma:asset/a85f21d01298b29682a3ee5ede2460572627ced1.png";
import medicalBgPattern from "figma:asset/b50e9ae007c3e95a567ba6f6c74d311963f9f1b4.png";
import { ProfileDropdown } from "./ProfileDropdown";
import { Logo } from "./Logo";
import { Info, UserCircle2 } from "lucide-react";

interface S2SFormProps {
  onCancel: () => void;
  onSave?: () => void;
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
}

function ComponentsNavbar() {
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
      <div className="font-['Noto_Sans',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[13px] text-left font-semibold">
        <p className="block leading-[normal]">
          {text}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </p>
      </div>
    </div>
  );
}

function FieldInput({ placeholder, value, onChange, readOnly = false }: { placeholder: string; value: string; onChange: (value: string) => void; readOnly?: boolean }) {
  return (
    <div className="relative rounded-xl shrink-0 w-full">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`w-full px-4 h-10 font-['Noto_Sans',_sans-serif] text-[13px] placeholder-[#999999] border-2 rounded-xl outline-none transition-all ${readOnly ? "bg-white/30 backdrop-blur-sm border-[#D1D5DB]/40 cursor-not-allowed text-[#999999]" : "bg-white/70 backdrop-blur-sm border-[#D1D5DB] hover:bg-white/90 hover:border-[#140B42] focus:bg-white/90 focus:border-[#140B42] text-[#140B42]"}`}
      />
    </div>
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
      <div className="relative rounded-xl shrink-0 w-full">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 h-10 font-['Noto_Sans',_sans-serif] text-[13px] border-2 border-[#D1D5DB] rounded-xl outline-none appearance-none cursor-pointer bg-white/70 backdrop-blur-sm hover:bg-white/90 hover:border-[#140B42] focus:bg-white/90 focus:border-[#140B42] text-[#140B42] transition-all"
        >
          <option value="" className="text-[#999999]">{placeholder}</option>
          {options.map((option, index) => (
            <option key={index} value={option}>{option}</option>
          ))}
        </select>
        <div className="absolute right-3.5 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 12 12">
            <path d="M3 5L6.16667 8L9.33333 5H3Z" fill="#140B42" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function TextAreaField({ label, value, onChange, required = false }: { label: string; value: string; onChange: (value: string) => void; required?: boolean }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <FieldLabel text={label} required={required} />
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter biography..."
        className="w-full h-[165px] px-4 py-2.5 font-['Noto_Sans',_sans-serif] text-[13px] text-[#140B42] placeholder-[#999999] border-2 border-[#D1D5DB] rounded-xl outline-none resize-none bg-white/70 backdrop-blur-sm hover:bg-white/90 hover:border-[#140B42] focus:bg-white/90 focus:border-[#140B42] transition-all"
      />
    </div>
  );
}

function ProfilePictureField({ onFileSelect }: { onFileSelect?: (file: File | null) => void }) {
  // Use the same profile image as navbar for requesting surgeon
  const defaultProfileImage = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face";
  const [imagePreview, setImagePreview] = useState<string | null>(defaultProfileImage);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (onFileSelect) onFileSelect(file);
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
      <FieldLabel text="Profile Picture" required />
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-[#E8EEF3] border-2 border-solid border-[#140B42] flex items-center justify-center overflow-hidden cursor-pointer hover:border-[#0D0830] transition-colors">
          <img src={imagePreview || defaultProfileImage} alt="Profile" className="w-full h-full object-cover" />
        </div>
        <label className="cursor-pointer">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <span className="text-[13px] text-[#140B42] font-semibold hover:text-[#0D0830] transition-colors underline">
            Change Photo
          </span>
        </label>
      </div>
    </div>
  );
}

function ActionButtons({ onCancel, onSave }: { onCancel: () => void; onSave?: () => void }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0">
        <button
          onClick={onCancel}
          className="bg-[#e8eaed] box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-[30px] py-2.5 relative rounded shrink-0 hover:bg-[#d8dadd] transition-colors"
        >
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#505050] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Cancel</p>
          </div>
        </button>
        <button
          onClick={onSave}
          className="bg-[#140B42] box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-[30px] py-2.5 relative rounded shrink-0 hover:bg-[#0D0830] transition-colors"
        >
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Save</p>
          </div>
        </button>
      </div>
    </div>
  );
}

function FormContent({ onCancel, onSave, onNavigateToProfile, onLogout }: { onCancel: () => void; onSave?: () => void; onNavigateToProfile?: () => void; onLogout?: () => void }) {
  // Form state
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
      <div className="overflow-x-clip overflow-y-auto relative size-full bg-[#E8EEF3]">
        <div
          className="box-border content-stretch flex flex-col gap-6 items-start justify-start p-4 md:p-6 lg:p-8 relative size-full max-w-5xl mx-auto"
        >
          
          {/* Info Message */}
          <div className="flex items-start gap-4 p-5 glass-card rounded-2xl w-full border-l-4 border-l-[#140B42] animate-in slide-in-from-top-2 duration-500">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#140B42] to-[#0D0830] flex items-center justify-center shrink-0 shadow-md">
              <Info className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <p className="font-['Noto_Sans',_sans-serif] text-[#140B42] text-[13px] leading-[1.7] font-medium">
              Since this is your first time logging into the system, you must first create a profile. Upon completion of the profile, you can proceed with initiating a Surgeon Connect request.
            </p>
          </div>

          {/* Section Header */}
          <div className="flex items-center gap-3 w-full">
            <div className="w-1.5 h-6 bg-gradient-to-b from-[#140B42] to-[#0D0830] rounded-full shadow-sm" />
            <div className="font-['Noto_Sans',_sans-serif] not-italic text-[#140B42] text-[15px] font-bold text-left">
              <p className="block leading-[normal] text-[#140B42]">Please Enter the Details</p>
            </div>
          </div>
          
          {/* Form Container */}
          <div className="relative rounded-3xl w-full glass-card floating-shadow overflow-hidden flex-1 min-h-[500px]">
            {/* Top accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-[#0D0830] via-[#140B42] to-[#1E1260]" />
            <div className="overflow-x-clip overflow-y-auto relative w-full h-full hide-scrollbar">
              <div className="box-border content-stretch flex flex-col gap-6 items-start justify-start px-6 md:px-8 lg:px-10 py-8 relative w-full min-h-full">
                
                {/* Personal Information Section */}
                <div className="flex items-center gap-3 w-full pb-3 border-b-2 border-[#E8EEF3]">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#140B42]/10 to-[#0D0830]/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#140B42]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <p className="font-['Noto_Sans',_sans-serif] text-[12px] tracking-wider text-[#140B42] font-bold">Personal Information</p>
                </div>

                {/* Profile Picture - Under Personal Information */}
                <ProfilePictureField onFileSelect={setProfilePicture} />

                {/* Responsive Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 w-full">
                  {/* Row 1 */}
                  <Field 
                    label="First Name" 
                    placeholder="Enter First Name" 
                    value={formData.firstName} 
                    onChange={(value) => updateField('firstName', value)}
                    required
                  />
                  <Field 
                    label="Last Name" 
                    placeholder="Enter Last Name" 
                    value={formData.lastName}
                    onChange={(value) => updateField('lastName', value)}
                    required
                  />
                  
                  {/* Row 2 */}
                  <Field 
                    label="Email" 
                    placeholder="Enter Email Address" 
                    value={formData.email}
                    onChange={(value) => updateField('email', value)} 
                    readOnly
                    required
                  />
                  <Field 
                    label="Phone" 
                    placeholder="Enter Phone Number" 
                    value={formData.phone}
                    onChange={(value) => updateField('phone', value)} 
                  />
                </div>

                {/* Professional Details Section */}
                <div className="flex items-center gap-3 w-full pb-3 border-b-2 border-[#E8EEF3] mt-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#140B42]/10 to-[#0D0830]/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#140B42]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#140B42] tracking-wider font-bold">Professional Details</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 w-full">
                  {/* Row 3 */}
                  <Field 
                    label="NPI" 
                    placeholder="Enter NPI Number" 
                    value={formData.npi}
                    onChange={(value) => updateField('npi', value)}
                    required
                  />
                  <SelectField 
                    label="Professional Type and Title (MD/DO)" 
                    placeholder="Select Professional Type" 
                    value={formData.professionalType}
                    onChange={(value) => updateField('professionalType', value)}
                    options={professionalTypeOptions}
                    required
                  />
                  
                  {/* Row 4 */}
                  <Field 
                    label="Institute Name" 
                    placeholder="Enter Institute Name" 
                    value={formData.instituteName}
                    onChange={(value) => updateField('instituteName', value)}
                    required
                  />
                  <Field 
                    label="Institute Address" 
                    placeholder="Enter Institute Address" 
                    value={formData.instituteAddress}
                    onChange={(value) => updateField('instituteAddress', value)}
                    required
                  />
                  
                  {/* Row 5 */}
                  <Field 
                    label="Zip Code" 
                    placeholder="Enter Zip Code" 
                    value={formData.zipCode}
                    onChange={(value) => updateField('zipCode', value)}
                    required
                  />
                  <SelectField 
                    label="Years in Practice" 
                    placeholder="Select Years in Practice" 
                    value={formData.yearsInPractice}
                    onChange={(value) => updateField('yearsInPractice', value)}
                    options={yearsInPracticeOptions}
                    required
                  />
                </div>

                {/* Sales Rep Section */}
                <div className="flex items-center gap-3 w-full pb-3 border-b-2 border-[#E8EEF3] mt-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#140B42]/10 to-[#0D0830]/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#140B42]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#140B42] tracking-wider font-bold">Sales Representative</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 w-full">
                  {/* Row 6 */}
                  <Field 
                    label="Sales Rep Name" 
                    placeholder="Enter Sales Rep Name" 
                    value={formData.salesRepName}
                    onChange={(value) => updateField('salesRepName', value)} 
                  />
                  <Field 
                    label="Sales Rep Email" 
                    placeholder="Enter Sales Rep Email" 
                    value={formData.salesRepEmail}
                    onChange={(value) => updateField('salesRepEmail', value)} 
                    readOnly
                  />
                </div>

                {/* Additional Info Section */}
                <div className="flex items-center gap-3 w-full pb-3 border-b-2 border-[#E8EEF3] mt-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#140B42]/10 to-[#0D0830]/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#140B42]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#140B42] tracking-wider font-bold">Additional Information</p>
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
                <div className="w-full p-2 bg-[#f8f9fb] border border-[#E8EEF3] rounded-xl mt-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 rounded border-2 border-[#140B42] text-[#140B42] focus:ring-2 focus:ring-[#140B42] focus:ring-offset-0 cursor-pointer accent-[#140B42]"
                    />
                    <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#505050] leading-[1.6]">
                      Any personal information you provide to IQVIA for the purpose of attending this event will be used solely for this event and in accordance with IQVIA's Privacy Notice.{' '}
                      <a 
                        href="https://www.iqvia.com/about-us/privacy/privacy-policy" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[#140B42] font-semibold hover:text-[#0D0830] underline transition-colors"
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
                    onClick={onCancel}
                    className="px-8 py-2.5 bg-white border-2 border-[#140B42] text-[#140B42] font-['Noto_Sans',_sans-serif] font-bold text-[13px] rounded-xl hover:bg-[#f0f0f8] transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={onSave}
                    className="px-8 py-2.5 bg-gradient-to-r from-[#0D0830] to-[#140B42] text-white font-['Noto_Sans',_sans-serif] font-bold text-[13px] rounded-xl hover:shadow-lg transition-all"
                  >
                    Save
                  </button>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-col h-[31px] items-center justify-end pb-2.5 pt-0 px-0 relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full">
      <div className="font-['Noto_Sans:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[10px] text-muted-foreground text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre text-[#959CA0]">
          © 2026. All rights reserved. IQVIA® is a registered trademark of IQVIA Inc.
        </p>
      </div>
    </div>
  );
}

function Container({ onCancel, onSave, onNavigateToProfile, onLogout }: { onCancel: () => void; onSave?: () => void; onNavigateToProfile?: () => void; onLogout?: () => void }) {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row items-start justify-start p-0 relative shrink-0 w-full">
        <ComponentsNavbar />
      </div>
      <FormContent onCancel={onCancel} onSave={onSave} onNavigateToProfile={onNavigateToProfile} onLogout={onLogout} />
      <Footer />
    </div>
  );
}

export function S2SForm({ onCancel, onSave, onNavigateToProfile, onLogout }: S2SFormProps) {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-col items-center justify-start p-0 relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] min-h-screen w-full"
      data-name="Intro Form Requesting Surgeon"
    >
      <Container onCancel={onCancel} onSave={onSave} onNavigateToProfile={onNavigateToProfile} onLogout={onLogout} />
    </div>
  );
}