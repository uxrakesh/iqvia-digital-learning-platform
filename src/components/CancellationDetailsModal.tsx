import { X, Ban, Calendar, AlertCircle } from "lucide-react";

interface CancellationDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  surgeonName: string;
  cancellationComment: string;
  cancellationDate: string;
  eventDate?: string;
  product?: string;
  productCategory?: string;
}

export function CancellationDetailsModal({
  isOpen,
  onClose,
  surgeonName,
  cancellationComment,
  cancellationDate,
  eventDate,
  product,
  productCategory,
}: CancellationDetailsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-[4px] w-[90%] max-w-[480px] shadow-xl overflow-hidden">
        {/* IQVIA Gradient Accent Bar */}
        <div
          className="h-[4px] w-full"
          style={{
            background: "linear-gradient(90deg, #140B42 0%, #005587 50%, #140B42 100%)",
          }}
        />

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <Ban className="w-5 h-5 text-[#005587]" />
            <span className="font-['Noto_Sans:Bold',_sans-serif] text-[15px] text-[#140B42]">
              Cancellation Details
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-[#E8EEF3] transition-colors"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-4 space-y-4">
          {/* Surgeon & Request Info Pills */}
          <div className="flex flex-wrap gap-2">
            <div className="bg-[#E8EEF3] rounded-[12px] px-3 py-1">
              <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030]">
                {surgeonName}
              </span>
            </div>
            {eventDate && (
              <div className="bg-[#E8EEF3] rounded-[12px] px-3 py-1">
                <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030]">
                  {eventDate}
                </span>
              </div>
            )}
            {productCategory && product && (
              <div className="bg-[#E8EEF3] rounded-[12px] px-3 py-1">
                <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030]">
                  {productCategory} — {product}
                </span>
              </div>
            )}
          </div>

          {/* Cancellation Date */}
          <div className="flex items-center gap-2 bg-[#E8EEF3] rounded-[4px] px-4 py-2.5">
            <Calendar className="w-4 h-4 text-[#005587] shrink-0" />
            <div>
              <span className="font-['Noto_Sans:Bold',_sans-serif] text-[11px] text-[#005587] uppercase tracking-wide block">
                Cancellation Date
              </span>
              <span className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030]">
                {cancellationDate}
              </span>
            </div>
          </div>

          {/* Cancellation Reason */}
          <div className="border-l-[3px] border-[#e67e22] bg-[#fef9f3] rounded-r-[4px] p-4">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#e67e22] mt-0.5 shrink-0" />
              <div>
                <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#e67e22] uppercase tracking-wide block mb-1.5">
                  Reason for Cancellation
                </span>
                <p className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] leading-[1.5]">
                  {cancellationComment}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#140B42] text-white px-5 py-[8px] rounded-[4px] hover:bg-[#0D0830] transition-colors font-['Noto_Sans:Bold',_sans-serif] text-[12px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
