"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner@2.0.3";
import { UserCircle, Stethoscope, Shield, Briefcase, Home as HomeIcon, Sparkles } from "lucide-react";

interface LoginFormProps {
  onLoginSuccess?: () => void;
  onNavigateToRegistration?: () => void;
  onNavigateToHome?: () => void;
  onHostSurgeonLogin?: () => void;
  onAdminLogin?: () => void;
  onSalesRepLogin?: () => void;
}

const ROLE_OPTIONS = [
  {
    value: "admin",
    label: "Admin",
    icon: Shield,
    gradient: "from-purple-500 to-purple-700",
    description: "Manage platform and users"
  },
  {
    value: "host-surgeon",
    label: "Host Surgeon",
    icon: Stethoscope,
    gradient: "from-[#005587] to-[#4080A5]",
    description: "Share expertise with peers"
  },
  {
    value: "requesting-surgeon",
    label: "Requesting Surgeon",
    icon: UserCircle,
    gradient: "from-[#140B42] to-[#005587]",
    description: "Learn from experienced surgeons"
  },
  {
    value: "sales-rep",
    label: "Sales Rep",
    icon: Briefcase,
    gradient: "from-[#4080A5] to-[#7FAAC3]",
    description: "Support surgical partnerships"
  }
];

export function LoginForm({
  onLoginSuccess,
  onNavigateToRegistration,
  onNavigateToHome,
  onHostSurgeonLogin,
  onAdminLogin,
  onSalesRepLogin,
}: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>("");

  const handleSSOLogin = async () => {
    // Validate role selection
    if (!selectedRole) {
      toast.error("Please select a role before logging in.");
      return;
    }

    setIsLoading(true);

    // Mock SSO authentication process
    toast.info("Initiating SSO authentication...");

    // Simulate SSO authentication delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    toast.success("SSO authentication successful!");

    // Navigate based on selected role
    setTimeout(() => {
      if (selectedRole === "admin") {
        onAdminLogin?.();
      } else if (selectedRole === "host-surgeon") {
        onHostSurgeonLogin?.();
      } else if (selectedRole === "sales-rep") {
        onSalesRepLogin?.();
      } else {
        // For other roles, navigate to the requesting surgeon flow (default)
        onLoginSuccess?.();
      }
    }, 1000);

    setIsLoading(false);
  };

  const selectedRoleData = ROLE_OPTIONS.find(r => r.value === selectedRole);

  return (
    <div className="max-w-[440px] md:max-w-[480px] relative shrink-0 w-full animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col items-center justify-center max-w-inherit relative size-full px-4">
        
        {/* Home Button - Floating top right */}
        <div className="w-full flex justify-end mb-4">
          <button
            onClick={onNavigateToHome}
            className="glass-card px-4 py-2.5 rounded-2xl flex items-center gap-2 hover:scale-105 transition-all duration-300 floating-shadow group"
          >
            <HomeIcon className="w-4 h-4 text-[#140B42] group-hover:text-[#005587] transition-colors" strokeWidth={2.5} />
            <span className="text-sm font-bold text-[#140B42] group-hover:text-[#005587] transition-colors">
              Home
            </span>
          </button>
        </div>

        {/* Main Card */}
        <div className="glass-card rounded-[32px] w-full overflow-hidden floating-shadow">
          <div className="p-8 space-y-6">
            
            {/* Header with gradient accent */}
            <div className="text-center space-y-3 animate-in fade-in duration-500">
              <h1 className="text-2xl font-bold text-[#140B42]">
                Welcome to Surgeon Connect
              </h1>
              <p className="text-sm text-[#606B71] leading-relaxed px-4">
                Secure peer-to-peer learning platform connecting surgeons USA
              </p>
            </div>

            {/* Role Selection Cards */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-[#505050] uppercase tracking-wide px-1">
                Select Your Role
              </label>
              
              <div className="grid grid-cols-1 gap-3">
                {ROLE_OPTIONS.map((role) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.value;
                  
                  return (
                    <button
                      key={role.value}
                      onClick={() => setSelectedRole(role.value)}
                      className={`
                        relative p-4 rounded-2xl text-left transition-all duration-300
                        ${isSelected 
                          ? 'glass-card border-2 border-[#005587] scale-[1.02] shadow-lg' 
                          : 'bg-white/40 border border-white/30 hover:bg-white/60 hover:scale-[1.01]'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-12 h-12 rounded-xl flex items-center justify-center
                          shadow-md
                          ${isSelected ? 'scale-110' : 'scale-100'}
                          transition-transform duration-300
                        `}
                        style={{
                          background: 'linear-gradient(135deg, #0C7BC0 0%, #0A5A91 100%)'
                        }}>
                          <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-[#140B42] text-sm">
                            {role.label}
                          </div>
                          <div className="text-xs text-[#606B71] mt-0.5">
                            {role.description}
                          </div>
                        </div>
                        {isSelected && (
                          <div className="w-6 h-6 rounded-full bg-[#005587] flex items-center justify-center animate-in zoom-in-50 duration-200">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Login Button */}
            <button
              onClick={handleSSOLogin}
              disabled={isLoading || !selectedRole}
              className={`
                w-full glossy-button text-white py-4 rounded-2xl font-bold text-base
                flex items-center justify-center gap-2
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-all duration-300
                ${!isLoading && selectedRole ? 'hover:scale-[1.02]' : ''}
              `}
            >
              {isLoading && (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              )}
              <span>
                {isLoading ? "Authenticating..." : "Login with SSO"}
              </span>
            </button>

            {/* Info text */}
            <p className="text-xs leading-relaxed text-[#2B3A42]">
              The Surgeon Connect platform offers secure peer-to-peer learning sessions. Connect with experienced surgeons to gain hands-on insights into IQVIA tools and techniques—fostering collaboration, mentorship, and professional growth.
            </p>

          </div>

          {/* Footer */}
          <div className="border-t border-white/30 bg-white/20 px-8 py-5">
            <div className="text-center">
              <p className="text-sm text-[#2B3A42]">
                New to Surgeon Connect?{" "}
                <button
                  onClick={onNavigateToRegistration}
                  className="font-bold text-[#140B42] hover:text-[#005587] underline underline-offset-2 transition-colors"
                >
                  Click Here
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Subtle branding */}
        <div className="mt-6 text-center">
          <p className="text-xs text-white/60">
            Powered by IQVIA
          </p>
        </div>
      </div>
    </div>
  );
}