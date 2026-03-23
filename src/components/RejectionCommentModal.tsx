import { X, MessageSquareX, AlertCircle } from "lucide-react";

interface RejectionCommentModalProps {
  isOpen: boolean;
  onClose: () => void;
  surgeonName: string;
  rejectionComment: string;
  eventDate?: string;
  product?: string;
  productCategory?: string;
}

export function RejectionCommentModal({
  isOpen,
  onClose,
  surgeonName,
  rejectionComment,
  eventDate,
  product,
  productCategory,
}: RejectionCommentModalProps) {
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
            <MessageSquareX className="w-5 h-5 text-[#005587]" />
            <span className="font-['Noto_Sans:Bold',_sans-serif] text-[15px] text-[#140B42]">
              Rejection Comment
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
          {/* Surgeon & Request Info */}
          <div className="flex flex-wrap gap-2">
            <div className="bg-[#E8EEF3] rounded-[12px] px-3 py-1 flex items-center gap-1.5">
              <span className="font-['Noto_Sans',_sans-serif] text-[#898989] text-[12px]">Name</span>
              <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030]">
                {surgeonName}
              </span>
            </div>
            {eventDate && (
              <div className="bg-[#E8EEF3] rounded-[12px] px-3 py-1 flex items-center gap-1.5">
                <span className="font-['Noto_Sans',_sans-serif] text-[#898989] text-[12px]">Date</span>
                <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030]">
                  {eventDate}
                </span>
              </div>
            )}
            {productCategory && product && (
              <div className="bg-[#E8EEF3] rounded-[12px] px-3 py-1 flex items-center gap-1.5">
                <span className="font-['Noto_Sans',_sans-serif] text-[#898989] text-[12px]">Product</span>
                <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030]">
                  {productCategory} — {product}
                </span>
              </div>
            )}
          </div>

          {/* Rejection Reason */}
          <div className="border-l-[3px] border-[#c0392b] bg-[#fdf2f2] rounded-r-[4px] p-4">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#c0392b] mt-0.5 shrink-0" />
              <div>
                <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#c0392b] uppercase tracking-wide block mb-1.5">
                  Reason for Rejection
                </span>
                <p className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] leading-[1.5]">
                  {rejectionComment}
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