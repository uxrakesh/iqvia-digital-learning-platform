import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";

interface RejectSurgeonDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}

export function RejectSurgeonDialog({ isOpen, onClose, onSubmit }: RejectSurgeonDialogProps) {
  const [rejectionReason, setRejectionReason] = useState("");
  const [validationError, setValidationError] = useState("");

  const rejectionReasons = [
    "Scheduling conflicts",
    "Geographic distance too far",
    "Insufficient experience in specialty",
    "Resource limitations",
    "Hospital policy restrictions",
    "Previous collaboration issues",
    "Other"
  ];

  const handleSubmit = () => {
    if (!rejectionReason) {
      setValidationError("Please select a reason for rejection");
      return;
    }

    onSubmit(rejectionReason);
    handleClose();
  };

  const handleClose = () => {
    setRejectionReason("");
    setValidationError("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md p-0 bg-white rounded-lg">
        <div className="px-4 pt-4 pb-2">
          <DialogHeader>
            <DialogTitle className="font-['Noto_Sans:Bold',_sans-serif] text-[#303030] text-[14px] text-left">
              Submit reason for rejection*
            </DialogTitle>
            <DialogDescription className="sr-only">
              Please select a reason for rejecting all surgeon requests before proceeding.
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Divider */}
        <div className="px-4">
          <div className="h-0 border-t border-[#ededed] w-full"></div>
        </div>

        <div className="px-4 py-2">
          {/* Reason for Rejection */}
          <div className="space-y-1">
            <Label className="font-['Noto_Sans:SemiBold',_sans-serif] text-[#303030] text-[12px]">
              Reason for Rejection
            </Label>
            <Select 
              value={rejectionReason} 
              onValueChange={(value) => {
                setRejectionReason(value);
                setValidationError("");
              }}
            >
              <SelectTrigger className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 h-auto text-[12px]">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {rejectionReasons.map((reason) => (
                  <SelectItem key={reason} value={reason}>
                    {reason}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Validation Error */}
          {validationError && (
            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm">{validationError}</p>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="px-4 pb-4 pt-5 flex justify-end space-x-2.5">
          <Button
            onClick={handleSubmit}
            className="bg-[#140B42] hover:bg-[#0D0830] text-white px-2 py-1.5 h-auto text-[12px]"
          >
            <span className="font-['Noto_Sans:Medium',_sans-serif]">Reject</span>
          </Button>
          <Button
            onClick={handleClose}
            variant="outline"
            className="bg-[#E8EEF3] border-[#E8EEF3] text-[#140B42] hover:bg-[#d8d8e0] px-2 py-1.5 h-auto text-[12px]"
          >
            <span className="font-['Noto_Sans:Bold',_sans-serif]">Cancel</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}