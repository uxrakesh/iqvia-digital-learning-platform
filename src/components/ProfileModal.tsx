import { X, MapPin, User } from "lucide-react";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  surgeon: {
    name: string;
    title: string;
    image: string;
    productCategory?: string;
    siteDetails?: string;
    bio?: string;
  };
}

function ProfileDetails() {
  return (
    <div className="content-stretch flex flex-col gap-1.5 items-start justify-start relative shrink-0">
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2e2e2e] text-[14px] w-full">
        <p className="leading-[normal] text-[16px] font-bold">Profile Details</p>
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="h-0 opacity-[0.34] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ProfileHeader({ surgeon }: { surgeon: ProfileModalProps['surgeon'] }) {
  return (
    <div className="content-stretch flex gap-2.5 items-center justify-center relative shrink-0">
      <div className="relative shrink-0 size-[43px]">
        <img className="block max-w-none size-full rounded-full" height="43" src={surgeon.image} width="43" alt={surgeon.name} />
      </div>
      <div className="content-stretch flex flex-col gap-0.5 items-start justify-start leading-[0] not-italic relative shrink-0 text-[#2e2e2e] text-nowrap">
        <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[16px]">
          <p className="leading-[normal] text-nowrap whitespace-pre">{surgeon.name}</p>
        </div>
        <div className="font-['Noto_Sans:Regular',_sans-serif] relative shrink-0 text-[12px]">
          <p className="leading-[normal] text-nowrap whitespace-pre">{surgeon.title}</p>
        </div>
      </div>
    </div>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="content-stretch flex flex-col gap-0.5 items-start justify-start relative shrink-0 w-full">
      <div className="bg-gray-100 box-border content-stretch flex flex-col gap-1.5 h-[17px] items-start justify-start px-2.5 py-0.5 relative rounded-[20px] shrink-0">
        <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2e2e2e] text-[12px] text-nowrap">
          <p className="leading-[12px] whitespace-pre">{label}</p>
        </div>
      </div>
      <div className="relative shrink-0 w-full">
        <div className="flex flex-row items-center justify-center relative size-full">
          <div className="box-border content-stretch flex gap-2.5 items-center justify-center px-2.5 py-0.5 relative w-full">
            <div className="font-['Noto_Sans:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2e2e2e] text-[12px] w-full overflow-visible">
              <p className="leading-[normal]">{value}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BioSection({ bio }: { bio: string }) {
  return (
    <div className="relative rounded-[8px] w-full h-full flex flex-col">
      <div className="overflow-x-clip overflow-y-auto relative flex-1">
        <div className="box-border flex flex-col gap-2.5 items-start justify-start px-3 py-2.5 h-full">
          <div className="box-border flex flex-col gap-2.5 items-center justify-center pb-2.5 pt-0 px-0 relative w-full">
            <div className="font-['Noto_Sans:Regular',_sans-serif] leading-[20px] not-italic relative text-[12px] text-black w-full">
              <p className="mb-0">{bio}</p>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event bubbling
    onClick();
  };

  return (
    <button 
      onClick={handleClick}
      className="absolute right-4 top-4 flex items-center justify-center size-[35px] hover:bg-gray-100 rounded-md transition-colors z-10"
      type="button"
      aria-label="Close modal"
    >
      <X className="w-5 h-5 text-[#303030]" />
    </button>
  );
}

export function ProfileModal({ isOpen, onClose, surgeon }: ProfileModalProps) {
  if (!isOpen) return null;

  const defaultBio = `${surgeon.name} is a board-certified, fellowship-trained orthopedic surgeon at Baptist Health Orthopedic Care. Dr. ${surgeon.name.split(' ')[1] || surgeon.name} specializes in adult hip and knee joint replacement surgery, including hip resurfacing, anterior approach hip replacement, robotic-assisted partial and total knee replacement, and revision joint replacement. He has a particular interest in cementless total knee replacement, total joint replacement in young, active individuals, and the use of technology throughout the episode of care to improve outcomes for hip and knee replacement surgical care.

He joined Miami Orthopedics & Sports Medicine Institute from Washington University School of Medicine, where he served as an assistant professor in the Joint Preservation, Resurfacing and Replacement Division of the Department of Orthopedic Surgery. He is passionate about improving patient experience and outcomes through research, education and clinical excellence.

He leads cutting-edge research in his field. He holds a Master of Science in Clinical Investigation. He routinely publishes and presents at national conferences his clinical research on hip and knee arthroplasty. His research has been published in peer-reviewed publications, including The Journal of Arthroplasty, The Bone & Joint Journal, The Journal of Bone & Joint Surgery and The Annals of Joint.`;

  // Handle clicking on the backdrop to close modal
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
      <div className="bg-white relative rounded-[8px] w-full max-w-[600px] min-h-[80vh] max-h-[90vh] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
        <div className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]" />
        
        <CloseButton onClick={onClose} />
        
        <div className="flex flex-col h-full overflow-hidden p-4">
          {/* Header */}
          <div className="flex flex-col gap-2 items-start justify-start relative shrink-0 w-full mb-4">
            <ProfileDetails />
            <Divider />
          </div>
          
          {/* Profile Content - This should grow to fill available space */}
          <div className="flex flex-col gap-5 flex-1 overflow-hidden">
            
            {/* Profile Info */}
            <div className="flex flex-col gap-[5px] items-start justify-start relative shrink-0 w-full">
              <ProfileHeader surgeon={surgeon} />
              
              {/* Divider */}
              <div className="flex flex-col gap-2 items-start justify-start relative shrink-0 w-full">
                <div className="flex flex-col gap-2 items-start justify-start opacity-30 pb-0 pt-1 px-0 relative shrink-0 w-full">
                  <Divider />
                </div>
              </div>
              
              {/* Fields */}
              <div className="flex flex-col gap-3 items-start justify-start pb-0 pt-2.5 px-0 relative shrink-0 w-full">
                {surgeon.productCategory && (
                  <ProfileField label="Product Category" value={surgeon.productCategory} />
                )}
                {surgeon.siteDetails && (
                  <ProfileField label="Host Site Detail" value={surgeon.siteDetails} />
                )}
              </div>
            </div>
            
            {/* Bio Section - This should take remaining space */}
            <div className="flex-1 min-h-0">
              <BioSection bio={surgeon.bio || defaultBio} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}