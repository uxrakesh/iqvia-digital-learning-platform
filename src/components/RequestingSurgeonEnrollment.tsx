import React, { useState } from "react";
import { Logo } from "./Logo";

interface RequestingSurgeonEnrollmentProps {
  onNavigateToLogin: () => void;
  onBackToPortal: () => void;
}

function Navbar({ onBackToPortal }: { onBackToPortal: () => void }) {
  return (
    <div
      className="bg-[#ffffff] h-12 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 sticky top-0 w-full"
      data-name="Navbar"
    >
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-4 h-12 items-center justify-start px-4 py-3.5 relative w-full">
          <button onClick={onBackToPortal}>
            <div className="mt-[6px]"><Logo /></div>
          </button>
        </div>
      </div>
    </div>
  );
}

function FormField({ 
  label, 
  value, 
  placeholder, 
  type = "text",
  onChange,
  readOnly = false,
}: { 
  label: string; 
  value: string; 
  placeholder: string; 
  type?: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
}) {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
        <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#140B42] text-[12px] text-left w-[169px]">
          <p className="block leading-[normal]">{label}</p>
        </div>
      </div>
      <div className="relative shrink-0 w-full">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          readOnly={readOnly}
          className={`w-full px-3.5 py-3 font-['Noto_Sans',_sans-serif] text-[13px] border-0 outline-none rounded-xl placeholder:text-[#959CA0] placeholder:font-normal ${readOnly ? "bg-[#f5f5f5] cursor-not-allowed text-[#898989]" : "bg-white text-[#140B42] font-medium"}`}
        />
      </div>
    </div>
  );
}

export function RequestingSurgeonEnrollment({ onNavigateToLogin, onBackToPortal }: RequestingSurgeonEnrollmentProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    npiNumber: "",
    phoneNumber: ""
  });

  const [validationError, setValidationError] = useState("");

  const handleSubmit = () => {
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.npiNumber || !formData.phoneNumber) {
      setValidationError("Please fill in all required fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setValidationError("Please enter a valid email address");
      return;
    }

    // NPI validation (must be 10 digits)
    if (!/^\d{10}$/.test(formData.npiNumber)) {
      setValidationError("Please enter a valid 10-digit NPI number");
      return;
    }

    // Phone validation (basic)
    if (formData.phoneNumber.length < 10) {
      setValidationError("Please enter a valid phone number");
      return;
    }

    setValidationError("");
    console.log("Form submitted:", formData);
    // TODO: Handle form submission
    alert("Enrollment request submitted successfully! Please check your email for further instructions.");
    onNavigateToLogin();
  };

  return (
    <div
      className="bg-gradient-to-b box-border content-stretch flex flex-col from-[#005587] items-center justify-start p-0 relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] size-full to-[#140B42] min-h-screen"
      data-name="RequestingSurgeonEnrollment"
    >
      <div className="basis-0 box-border content-stretch flex flex-col grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
        <Navbar onBackToPortal={onBackToPortal} />
        
        {/* Back to portal navigation */}
        <div className="absolute top-20 left-4 z-10">
          <button
            onClick={onBackToPortal}
            className="text-white hover:text-blue-300 transition-colors flex items-center gap-2 text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Portal
          </button>
        </div>

        <div className="basis-0 box-border content-stretch flex flex-row gap-2.5 grow items-center justify-center min-h-px min-w-px pb-5 pt-0 px-0 shrink-0 w-full">
          <div className="w-full max-w-[398px] px-4">
            <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
              <div className="glass-card box-border content-stretch flex flex-col items-start justify-start overflow-clip px-0 py-0 relative rounded-[32px] shrink-0 w-full floating-shadow">
                <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-0 py-6 relative shrink-0 w-full">
                  
                  {/* Form container */}
                  <div className="relative shrink-0 w-full px-6">
                    <div className="overflow-x-clip overflow-y-auto relative size-full">
                      <div className="box-border content-stretch flex flex-col items-start justify-start relative w-full space-y-5">
                        
                        {/* Form header and fields */}
                        <div className="box-border content-stretch flex flex-col gap-5 items-start justify-center relative shrink-0 w-full">
                          <div className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-0 relative shrink-0 w-full">
                            
                            {/* Form header */}
                            <div className="bg-gradient-to-br from-[#E8EEF3] to-[#F4F4F4] box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-4 py-3.5 relative rounded-2xl shrink-0 w-full border border-white/50">
                              <div className="basis-0 font-['Noto_Sans',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#140B42] text-[13px] text-center font-semibold">
                                <p className="block leading-[20px]">
                                  To enroll as a Requesting Surgeon, please complete the form below.
                                </p>
                              </div>
                            </div>
                            
                            {/* Personal Information Section */}
                            <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start p-0 relative shrink-0 w-full">
                              {/* Section Header */}
                              <div className="w-full">
                                <h3 className="font-['Noto_Sans',_sans-serif] font-semibold text-[14px] text-[#140B42] mb-3">
                                  Personal Information
                                </h3>
                              </div>

                              <FormField
                                label="First Name"
                                value={formData.firstName}
                                placeholder="Enter First Name"
                                onChange={(value) => setFormData(prev => ({ ...prev, firstName: value }))}
                              />
                              
                              <FormField
                                label="Last Name"
                                value={formData.lastName}
                                placeholder="Enter Last Name"
                                onChange={(value) => setFormData(prev => ({ ...prev, lastName: value }))}
                              />
                              
                              <FormField
                                label="Email ID"
                                value={formData.email}
                                placeholder="Enter Email Address"
                                type="email"
                                onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
                              />
                              
                              <FormField
                                label="NPI Number"
                                value={formData.npiNumber}
                                placeholder="Enter NPI Number"
                                type="tel"
                                onChange={(value) => setFormData(prev => ({ ...prev, npiNumber: value }))}
                              />
                              
                              <FormField
                                label="Phone Number"
                                value={formData.phoneNumber}
                                placeholder="Enter Phone Number"
                                type="tel"
                                onChange={(value) => setFormData(prev => ({ ...prev, phoneNumber: value }))}
                              />
                            </div>
                          </div>
                        </div>
                        
                        {/* Validation Error */}
                        {validationError && (
                          <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl w-full animate-in slide-in-from-top-2 duration-300">
                            <p className="text-red-600 text-sm font-semibold">{validationError}</p>
                          </div>
                        )}
                        
                        {/* Attestation */}
                        <div className="w-full p-3 bg-[#f8f9fb] border border-[#E8EEF3] rounded-xl">
                          <p className="font-['Noto_Sans',_sans-serif] text-[11px] text-[#505050] leading-[1.5]">
                            Any personal information you provide to IQVIA for the purpose of attending this event will be used solely for this event and in accordance with IQVIA's Privacy Notice.{' '}
                            <a 
                              href="https://www.iqvia.com/about-us/privacy/privacy-policy" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-[#140B42] font-semibold hover:text-[#0D0830] underline transition-colors"
                            >
                              Read More
                            </a>
                          </p>
                        </div>

                        {/* Cancel and Save buttons */}
                        <div className="flex flex-row gap-3 w-full">
                          <button
                            onClick={onNavigateToLogin}
                            className="flex-1 relative rounded-2xl shrink-0 transition-all duration-300 hover:scale-[1.02] bg-white border-2 border-[#140B42]"
                          >
                            <div className="flex flex-col items-center relative size-full">
                              <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-start px-6 py-3 relative w-full">
                                <div className="font-['Noto_Sans',_sans-serif] font-bold leading-[0] not-italic relative shrink-0 text-[#140B42] text-[14px] text-left text-nowrap">
                                  <p className="block leading-[normal] whitespace-pre">Cancel</p>
                                </div>
                              </div>
                            </div>
                          </button>
                          <button
                            onClick={handleSubmit}
                            className="flex-1 glossy-button relative rounded-2xl shrink-0 transition-all duration-300 hover:scale-[1.02]"
                          >
                            <div className="flex flex-col items-center relative size-full">
                              <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-start px-6 py-3 relative w-full">
                                <div className="font-['Noto_Sans',_sans-serif] font-bold leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[14px] text-left text-nowrap">
                                  <p className="block leading-[normal] whitespace-pre">Save</p>
                                </div>
                              </div>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Already have account section */}
                  <div className="box-border content-stretch flex flex-col gap-[18px] items-end justify-start px-6 pt-2 pb-0 relative shrink-0 w-full border-t border-white/30 mt-2">
                    <div className="box-border content-stretch flex flex-col gap-[18px] items-start justify-start pt-4 relative shrink-0 w-full">
                      <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center p-0 relative shrink-0 w-full">
                        <div className="font-['Inter',_sans-serif] font-bold leading-[0] not-italic relative shrink-0 text-[#140B42] text-[0px] text-center text-nowrap">
                          <p className="leading-[normal] text-[13px] whitespace-pre">
                            <span className="font-['Noto_Sans',_sans-serif] text-[#2B3A42] font-normal">
                              Already have an account?
                            </span>
                            <span className="font-['Noto_Sans',_sans-serif]"> </span>
                            <button
                              type="button"
                              onClick={onNavigateToLogin}
                              className="[text-decoration-line:underline] [text-decoration-skip-ink:none] [text-decoration-style:solid] [text-underline-position:from-font] font-['Noto_Sans',_sans-serif] font-bold text-[#140B42] hover:text-[#0D0830] transition-colors underline-offset-2"
                            >
                              Click Here
                            </button>
                          </p>
                        </div>
                      </div>
                    </div>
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