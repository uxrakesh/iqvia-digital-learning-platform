import { useState, useRef, useEffect } from "react";
import { User, LogOut } from "lucide-react";

export type UserRole = 'requesting-surgeon' | 'host-surgeon' | 'admin' | 'sales-rep';

const ROLE_PROFILE_IMAGES: Record<UserRole, { src: string; alt: string }> = {
  'requesting-surgeon': {
    src: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face",
    alt: "Requesting surgeon profile",
  },
  'host-surgeon': {
    src: "https://images.unsplash.com/photo-1706565029539-d09af5896340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBzdXJnZW9uJTIwbWVkaWNhbCUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mjc4ODQ2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Host surgeon profile",
  },
  'admin': {
    src: "https://images.unsplash.com/photo-1758599543120-4e462429a4d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwYWRtaW5pc3RyYXRvciUyMGNvcnBvcmF0ZSUyMGhlYWRzaG90fGVufDF8fHx8MTc3Mjc4ODQ2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Admin profile",
  },
  'sales-rep': {
    src: "https://images.unsplash.com/photo-1592878995758-02b32ddabdd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxlcyUyMHJlcHJlc2VudGF0aXZlJTIwbWFuJTIwcHJvZmVzc2lvbmFsJTIwc3VpdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mjc4ODQ2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Sales rep profile",
  },
};

interface ProfileDropdownProps {
  onNavigateToProfile?: () => void;
  onLogout?: () => void;
  onViewProfile?: () => void;
  onOpenProfile?: () => void;
  userRole?: UserRole;
  userName?: string;
  userEmail?: string;
}

export function ProfileDropdown({ onNavigateToProfile, onLogout, onViewProfile, onOpenProfile, userRole = 'requesting-surgeon', userName, userEmail }: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleProfileClick = () => {
    if (userRole === 'host-surgeon' || userRole === 'sales-rep') return; // Do nothing for host surgeon & sales rep
    setIsOpen(false);
    onNavigateToProfile?.();
    onViewProfile?.();
    onOpenProfile?.();
  };

  const handleLogoutClick = () => {
    setIsOpen(false);
    onLogout?.();
  };

  const isAdmin = userRole === 'admin';
  const displayName = userName ?? (isAdmin ? 'Admin User' : '');
  const displayEmail = userEmail ?? (isAdmin ? 'admin@iqvia.com' : '');

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center size-6 relative hover:opacity-80 transition-opacity"
      >
        <img 
          src={ROLE_PROFILE_IMAGES[userRole].src}
          alt={ROLE_PROFILE_IMAGES[userRole].alt}
          className="w-6 h-6 rounded-full object-cover"
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-8 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-[9999]">
          <div className="py-2">
            {isAdmin ? (
              <>
                <button
                  onClick={handleProfileClick}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                >
                  <p className="font-semibold text-[#140B42] text-sm">{displayName}</p>
                  <p className="text-xs text-gray-500 mt-0.5 lowercase">{displayEmail}</p>
                  <span className="inline-block mt-2 px-2 py-0.5 bg-[#0C7BC0]/10 text-[#0C7BC0] text-[10px] font-semibold rounded">
                    Admin
                  </span>
                </button>
                <div className="border-t border-gray-100 my-2"></div>
                <button
                  onClick={handleLogoutClick}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Logout
                </button>
              </>
            ) : (
              <>
                {userRole !== 'host-surgeon' && (
                  <>
                    <button
                      onClick={handleProfileClick}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      <User className="w-4 h-4 mr-3" />
                      My Profile
                    </button>
                    <div className="border-t border-gray-100 my-1"></div>
                  </>
                )}
                <button
                  onClick={handleLogoutClick}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}