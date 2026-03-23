import { X, Target } from "lucide-react";

interface GoalsModalProps {
  isOpen: boolean;
  onClose: () => void;
  surgeonName: string;
  eventId: string;
  goals: string[];
}

export function GoalsModal({
  isOpen,
  onClose,
  surgeonName,
  eventId,
  goals,
}: GoalsModalProps) {
  if (!isOpen) return null;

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
      <div className="bg-white relative rounded-[8px] w-full max-w-[520px] flex flex-col shadow-[0px_4px_12px_0px_rgba(0,0,0,0.15)]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 flex items-center justify-center size-[30px] hover:bg-gray-100 rounded-md transition-colors z-10"
          type="button"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 text-[#303030]" />
        </button>

        {/* Modal Content */}
        <div className="flex flex-col p-5 pt-4">
          {/* Header */}
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-[18px] h-[18px] text-[#140B42]" />
            <div className="font-['Noto_Sans:Bold',_sans-serif] font-bold text-[15px] text-[#140B42]">
              Visitation Goals
            </div>
          </div>

          {/* Surgeon & Event Info */}
          <div className="flex items-center gap-2 mb-4">
            <span className="font-['Noto_Sans:Regular',_sans-serif] text-[12px] text-[#606060]">
              {surgeonName}
            </span>
            <span className="text-[#c0c0c0] text-[10px]">|</span>
            <span className="font-['Noto_Sans:Regular',_sans-serif] text-[12px] text-[#606060]">
              Event #{eventId}
            </span>
          </div>

          {/* Info Banner */}
          <div className="flex items-start gap-2.5 bg-[#f0f6fa] border-l-[3px] border-[#140B42] rounded-r-[4px] px-3 py-2.5 mb-4">
            <div className="font-['Noto_Sans:Regular',_sans-serif] text-[11px] text-[#303030] leading-[16px]">
              The following goals were submitted for this visitation.
            </div>
          </div>

          {/* Section Divider */}
          <div className="flex items-center gap-2.5 mb-3">
            <div className="font-['Noto_Sans:Bold',_sans-serif] font-bold text-[10px] text-[#140B42] uppercase tracking-wider whitespace-nowrap">
              Goals
            </div>
            <div className="flex-1 h-[1px] bg-[#E8EEF3]" />
          </div>

          {/* Goals List */}
          <div className="flex flex-col gap-3">
            {goals.map((goal, index) => (
              <div key={index} className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <span className="bg-[#E8EEF3] rounded-[12px] px-2 py-[1px] font-['Noto_Sans:Bold',_sans-serif] font-bold text-[9px] text-[#140B42] uppercase tracking-wider">
                    Goal {index + 1}
                  </span>
                </div>
                <div className="bg-[#f9fafb] border border-[#e0e0e0] rounded-[4px] px-3 py-2.5">
                  <p className="font-['Noto_Sans:Regular',_sans-serif] text-[12px] text-[#303030] leading-[18px]">
                    {goal}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Close Button */}
          <div className="flex items-center justify-end mt-5 pt-3 border-t border-[#E8EEF3]">
            <button
              onClick={onClose}
              className="bg-[#140B42] rounded-[4px] px-4 py-[7px] font-['Noto_Sans:Bold',_sans-serif] font-bold text-[12px] text-white hover:bg-[#0D0830] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}