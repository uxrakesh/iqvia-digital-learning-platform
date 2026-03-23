"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner@2.0.3";
import svgPaths from "../imports/svg-b531cqqa7d";
import imgImage3 from "figma:asset/a85f21d01298b29682a3ee5ede2460572627ced1.png";

interface FormData {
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
  biography: string;
  salesRepName: string;
  salesRepEmail: string;
  profilePicture: File | null;
}

interface SurgeonRegistrationFormProps {
  onBackToLogin?: () => void;
}

export function SurgeonRegistrationForm({ onBackToLogin }: SurgeonRegistrationFormProps = {}) {
  const [formData, setFormData] = useState<FormData>({
    firstName: "Harrison",
    lastName: "Bosco", 
    email: "Harrison.bosco@sample.com",
    phone: "21 3342523453",
    npi: "",
    professionalType: "",
    instituteName: "",
    instituteAddress: "",
    zipCode: "",
    yearsInPractice: "",
    biography: "",
    salesRepName: "",
    salesRepEmail: "",
    profilePicture: null
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, profilePicture: file }));
    if (file) {
      toast.success("Profile picture uploaded successfully!");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock save process
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Validate required fields
    if (!formData.npi || !formData.professionalType || !formData.instituteName || 
        !formData.instituteAddress || !formData.zipCode || !formData.yearsInPractice) {
      toast.error("Please fill in all required fields");
      setIsLoading(false);
      return;
    }

    toast.success("Registration saved successfully!");
    setIsLoading(false);
  };

  const handleCancel = () => {
    toast.info("Registration cancelled");
    // Here you would typically navigate back or reset the form
  };

  const handleBackToLogin = () => {
    onBackToLogin?.();
  };

  return (
    <div className="h-screen bg-[#ffffff] flex flex-col overflow-hidden">
      {/* Navbar */}
      <div className="bg-[#ffffff] border-b border-[#cacaca] h-[52px] flex items-center justify-between px-[21px] py-3.5 sticky top-0 z-10">
        <div className="h-5 w-[254px] relative">
          {/* Logo */}
          <div className="absolute bottom-0 left-0 w-5 h-5">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
              <path
                clipRule="evenodd"
                d={svgPaths.p6cbd500}
                fill="#3B78C4"
                fillRule="evenodd"
              />
            </svg>
          </div>
          <div className="absolute bottom-[15%] left-[46.063%] w-0.5 h-[70%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 14">
              <path d="M1 0V14" stroke="#707070" />
            </svg>
          </div>
          <div className="absolute bottom-[15%] left-[48.819%] font-['Noto_Sans:Medium',_sans-serif] text-[#303030] text-[12px]">
            <p className="block leading-[14px]">S2S</p>
          </div>
          <div className="absolute bottom-[26.179%] left-[9.185%] w-[86px] h-[9px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86 9">
              <path d={svgPaths.p366de080} fill="#474C55" opacity="0.8" />
            </svg>
          </div>
        </div>
        
        {/* Navigation */}
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={handleBackToLogin}
            className="text-[#140B42] hover:text-[#140B42]/80"
          >
            Back to Login
          </Button>
          <div className="size-6 relative">
            <svg className="block size-full rotate-180 scale-y-[-1]" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p2e73780} fill="#3B78C3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Main Content - Full height layout */}
      <div className="flex-1 flex flex-col p-4 pb-6 overflow-hidden">
        <div className="max-w-[430px] md:max-w-[600px] lg:max-w-[700px] mx-auto flex flex-col w-full" style={{ height: 'calc(100vh - 52px - 2.5rem)' }}>
          {/* Sticky Header */}
          <h1 className="font-['Noto_Sans:Bold',_sans-serif] text-[#050505] text-[14px] mb-2.5 flex-shrink-0">
            Please Enter the details
          </h1>
          
          <Card className="border border-[#dddddd] rounded-lg flex flex-col" style={{ height: 'calc(100% - 1.5rem)' }}>
            <CardContent className="p-4 flex flex-col h-full">
              <form onSubmit={handleSave} className="flex flex-col h-full">
                {/* Scrollable Form Content */}
                <div className="flex-1 overflow-y-auto pr-2 -mr-2" style={{ scrollbarWidth: 'thin' }}>
                  <div className="space-y-3 pb-4">
                {/* First Name and Last Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      First Name
                    </Label>
                    <div className="relative rounded-[3px] border border-[#dddddd]">
                      <Input
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="border-0 text-[12px] font-['Noto_Sans:SemiBold',_sans-serif] text-[#303030] opacity-60 pl-2.5 pr-3.5 py-2.5 h-auto"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      Last Name
                    </Label>
                    <div className="relative rounded-[3px] border border-[#dddddd]">
                      <Input
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="border-0 text-[12px] font-['Noto_Sans:SemiBold',_sans-serif] text-[#303030] opacity-60 pl-2.5 pr-3.5 py-2.5 h-auto"
                      />
                    </div>
                  </div>
                </div>

                {/* Email and Phone Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      Email
                    </Label>
                    <div className="relative rounded-[3px] border border-[#dddddd]">
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        readOnly
                        className="border-0 text-[12px] font-['Noto_Sans:SemiBold',_sans-serif] text-[#898989] opacity-60 pl-2.5 pr-3.5 py-2.5 h-auto bg-[#f5f5f5] cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      Phone
                    </Label>
                    <div className="relative rounded-[3px] border border-[#dddddd]">
                      <Input
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="border-0 text-[12px] font-['Noto_Sans:SemiBold',_sans-serif] text-[#303030] opacity-60 pl-2.5 pr-3.5 py-2.5 h-auto"
                      />
                    </div>
                  </div>
                </div>

                {/* NPI and Professional Type Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      NPI*
                    </Label>
                    <div className="relative rounded-[3px] border border-[#dddddd]">
                      <Input
                        value={formData.npi}
                        onChange={(e) => handleInputChange('npi', e.target.value)}
                        placeholder="Enter"
                        required
                        className="border-0 text-[12px] font-['Noto_Sans:SemiBold',_sans-serif] text-[#c1c1c1] pl-2.5 pr-3.5 py-2.5 h-auto"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      Professional Type and Title (MD/DO)*
                    </Label>
                    <Select value={formData.professionalType} onValueChange={(value) => handleInputChange('professionalType', value)}>
                      <SelectTrigger className="border border-[#dddddd] rounded-[3px] text-[12px] font-['Noto_Sans:SemiBold',_sans-serif] text-[#c1c1c1] pl-2.5 pr-3.5 py-2.5 h-auto !h-auto">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="md">MD - Doctor of Medicine</SelectItem>
                        <SelectItem value="do">DO - Doctor of Osteopathic Medicine</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Institute Name - Full Width */}
                <div className="space-y-1">
                  <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                    Institute Name*
                  </Label>
                  <div className="relative rounded-[3px] border border-[#dddddd]">
                    <Input
                      value={formData.instituteName}
                      onChange={(e) => handleInputChange('instituteName', e.target.value)}
                      placeholder="Enter"
                      required
                      className="border-0 text-[12px] font-['Noto_Sans:SemiBold',_sans-serif] text-[#c1c1c1] pl-2.5 pr-3.5 py-2.5 h-auto"
                    />
                  </div>
                </div>

                {/* Institute Address - Full Width */}
                <div className="space-y-1">
                  <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                    Institute Address*
                  </Label>
                  <div className="relative rounded-[3px] border border-[#dddddd]">
                    <Input
                      value={formData.instituteAddress}
                      onChange={(e) => handleInputChange('instituteAddress', e.target.value)}
                      placeholder="Enter"
                      required
                      className="border-0 text-[12px] font-['Noto_Sans:Medium',_sans-serif] text-[#c1c1c1] pl-2.5 pr-3.5 py-2.5 h-auto"
                    />
                  </div>
                </div>

                {/* Zip Code and Years in Practice Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      Zip Code*
                    </Label>
                    <div className="relative rounded-[3px] border border-[#dddddd]">
                      <Input
                        value={formData.zipCode}
                        onChange={(e) => handleInputChange('zipCode', e.target.value)}
                        placeholder="Enter"
                        required
                        className="border-0 text-[12px] font-['Noto_Sans:SemiBold',_sans-serif] text-[#c1c1c1] pl-2.5 pr-3.5 py-2.5 h-auto"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      Years in Practice*
                    </Label>
                    <Select value={formData.yearsInPractice} onValueChange={(value) => handleInputChange('yearsInPractice', value)}>
                      <SelectTrigger className="border border-[#dddddd] rounded-[3px] text-[12px] font-['Noto_Sans:Medium',_sans-serif] text-[#c1c1c1] pl-2.5 pr-3.5 py-2.5 h-auto !h-auto">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-5">0-5 years</SelectItem>
                        <SelectItem value="6-10">6-10 years</SelectItem>
                        <SelectItem value="11-15">11-15 years</SelectItem>
                        <SelectItem value="16-20">16-20 years</SelectItem>
                        <SelectItem value="21+">21+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Biography */}
                <div className="space-y-1">
                  <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                    Biography
                  </Label>
                  <div className="relative rounded-[3px] border border-[#dddddd]">
                    <Textarea
                      value={formData.biography}
                      onChange={(e) => handleInputChange('biography', e.target.value)}
                      className="border-0 text-[12px] font-['Noto_Sans:Medium',_sans-serif] text-[#c1c1c1] pl-2.5 pr-2 pt-2.5 pb-3.5 h-[165px] resize-none"
                    />
                  </div>
                </div>

                {/* Sales Rep Name and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      Sales Rep Name
                    </Label>
                    <div className="relative rounded-[3px] border border-[#dddddd]">
                      <Input
                        value={formData.salesRepName}
                        onChange={(e) => handleInputChange('salesRepName', e.target.value)}
                        placeholder="Enter"
                        className="border-0 text-[12px] font-['Noto_Sans:Medium',_sans-serif] text-[#c1c1c1] pl-2.5 pr-3.5 py-2.5 h-auto"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                      Sales Rep Email
                    </Label>
                    <div className="relative rounded-[3px] border border-[#dddddd]">
                      <Input
                        type="email"
                        value={formData.salesRepEmail}
                        onChange={(e) => handleInputChange('salesRepEmail', e.target.value)}
                        placeholder="Enter"
                        readOnly
                        className="border-0 text-[12px] font-['Noto_Sans:Medium',_sans-serif] text-[#898989] pl-2.5 pr-3.5 py-2.5 h-auto bg-[#f5f5f5] cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>

                {/* Profile Picture */}
                <div className="space-y-1">
                  <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#505050] text-[12px]">
                    Profile Picture
                  </Label>
                  <div className="h-[139px] border border-[#ededed] rounded p-2.5">
                    <div className="h-full border border-dashed border-[#ededed] rounded flex flex-col items-center justify-center p-16 relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="flex flex-col items-center gap-2.5">
                        <ImageWithFallback
                          src={imgImage3}
                          alt="Upload icon"
                          className="h-9 w-[27px] object-cover"
                        />
                        <p className="font-['Noto_Sans:Regular',_sans-serif] text-[#505050] text-[12px] text-center leading-[30px]">
                          Drag the file here or click to upload
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                  </div>
                </div>
                
                {/* Sticky Action Buttons */}
                <div className="flex justify-end gap-5 pt-4 border-t border-[#ededed] mt-4 flex-shrink-0 bg-white">
                  <Button
                    type="button"
                    onClick={handleCancel}
                    className="bg-[#e8eaed] hover:bg-[#e8eaed]/90 text-[#505050] font-['Noto_Sans:Bold',_sans-serif] text-[12px] px-[30px] py-2.5 rounded"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="bg-[#140B42] hover:bg-[#140B42]/90 text-[#ffffff] font-['Noto_Sans:Bold',_sans-serif] text-[12px] px-[30px] py-2.5 rounded"
                  >
                    {isLoading ? "Saving..." : "Save"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>


    </div>
  );
}