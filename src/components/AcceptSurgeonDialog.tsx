import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Upload, X, Check } from "lucide-react";
import Lottie from "lottie-react";

// Success checkmark Lottie animation data
const successAnimationData = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 40,
  w: 200,
  h: 200,
  nm: "Success",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Check",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ind: 0,
              ty: "sh",
              ks: {
                a: 0,
                k: {
                  i: [[0, 0], [0, 0], [0, 0]],
                  o: [[0, 0], [0, 0], [0, 0]],
                  v: [[-28, 0], [-10, 18], [28, -18]],
                  c: false
                }
              },
              nm: "Path"
            },
            {
              ty: "st",
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 8 },
              lc: 2,
              lj: 2,
              nm: "Stroke"
            },
            {
              ty: "tm",
              s: { a: 0, k: 0 },
              e: {
                a: 1,
                k: [
                  { i: { x: [0.3], y: [1] }, o: { x: [0.7], y: [0] }, t: 12, s: [0] },
                  { t: 28, s: [100] }
                ]
              },
              o: { a: 0, k: 0 },
              m: 1,
              nm: "Trim"
            },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ],
          nm: "Check",
          np: 3
        }
      ],
      ip: 0,
      op: 40,
      st: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Circle",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { i: { x: [0.3, 0.3, 0.3], y: [1, 1, 1] }, o: { x: [0.7, 0.7, 0.7], y: [0, 0, 0] }, t: 0, s: [0, 0, 100] },
            { t: 15, s: [100, 100, 100] }
          ]
        }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [120, 120] },
              p: { a: 0, k: [0, 0] },
              nm: "Ellipse"
            },
            {
              ty: "fl",
              c: { a: 0, k: [0.078, 0.043, 0.259, 1] },
              o: { a: 0, k: 100 },
              r: 1,
              nm: "Fill"
            },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ],
          nm: "Circle",
          np: 2
        }
      ],
      ip: 0,
      op: 40,
      st: 0
    }
  ]
};

interface AcceptSurgeonDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AcceptanceFormData) => void;
  surgeonName: string;
}

interface AcceptanceFormData {
  reasonForAcceptance: string;
  uploadedDocuments: File[];
  travelRequired: boolean;
  needHotel: boolean;
  additionalAttendees: boolean;
  attendeeDetails: string;
  preparatorySession: string;
  goals: string[];
  notes: string;
  affirmation: boolean;
}

const UploadIcon = () => <Upload className="w-3 h-3" />;
const CloseIcon = () => <X className="w-4 h-4" />;
const CheckIcon = () => <Check className="w-4 h-4" />;

export function AcceptSurgeonDialog({ isOpen, onClose, onSubmit, surgeonName }: AcceptSurgeonDialogProps) {
  const [formData, setFormData] = useState<AcceptanceFormData>({
    reasonForAcceptance: "",
    uploadedDocuments: [],
    travelRequired: false,
    needHotel: false,
    additionalAttendees: false,
    attendeeDetails: "",
    preparatorySession: "",
    goals: ["", "", ""],
    notes: "",
    affirmation: false,
  });

  const [validationError, setValidationError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const reasonOptions = [
    "Expertise in required specialty",
    "Geographic location preference", 
    "Hospital/Institution reputation",
    "Previous successful collaboration",
    "Recommended by colleagues",
    "Other"
  ];

  const sampleDocuments = [
    "Sample Document 1",
    "Sample Document 2", 
    "Sample Document 3"
  ];

  const handleInputChange = (field: keyof AcceptanceFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setValidationError("");
  };

  const handleGoalChange = (index: number, value: string) => {
    const newGoals = [...formData.goals];
    newGoals[index] = value;
    setFormData(prev => ({
      ...prev,
      goals: newGoals
    }));
  };

  const handleFileUpload = (index: number) => {
    // Mock file upload - in real implementation, would handle actual file upload
    console.log(`Upload file for document ${index + 1}`);
  };

  const validateForm = () => {
    if (!formData.reasonForAcceptance) {
      setValidationError("Please select a reason for acceptance");
      return false;
    }

    if (!formData.preparatorySession) {
      setValidationError("Please select preparatory session preference");
      return false;
    }

    if (!formData.goals[0]) {
      setValidationError("At least one goal is required");
      return false;
    }

    if (!formData.affirmation) {
      setValidationError("Please confirm the affirmation statement");
      return false;
    }

    return true;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    setFormData({
      reasonForAcceptance: "",
      uploadedDocuments: [],
      travelRequired: false,
      needHotel: false,
      additionalAttendees: false,
      attendeeDetails: "",
      preparatorySession: "",
      goals: ["", "", ""],
      notes: "",
      affirmation: false,
    });
    setValidationError("");
    setSubmitted(false);
    onClose();
  };

  // Auto-close after success animation
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        onSubmit(formData);
        handleClose();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto p-0 bg-white rounded-lg">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 px-6">
            <div className="w-[150px] h-[150px]">
              <Lottie
                animationData={successAnimationData}
                loop={false}
                autoplay={true}
              />
            </div>
            <h3 className="font-['Noto_Sans',_sans-serif] text-[#140B42] text-[16px] mt-4 text-center">
              Successfully Submitted!
            </h3>
            <p className="font-['Noto_Sans',_sans-serif] text-[#505050] text-[12px] mt-2 text-center">
              Your request has been submitted for admin review.
            </p>
          </div>
        ) : (
        <>
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 rounded-t-lg">
          <DialogHeader>
            <DialogTitle className="font-['Noto_Sans',_sans-serif] text-[#2e2e2e] text-[14px] text-left">
              Provide Additional Details
            </DialogTitle>
            <DialogDescription className="sr-only">
              Complete the form below to provide additional details for accepting the surgeon request. Fill in the required fields and provide any necessary information.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-4 py-3 space-y-4">
          {/* Reason for Acceptance */}
          <div className="space-y-2">
            <Label className="font-['Noto_Sans',_sans-serif] text-[#303030] text-[12px]">
              Reason for Acceptance
            </Label>
            <Select 
              value={formData.reasonForAcceptance} 
              onValueChange={(value) => handleInputChange("reasonForAcceptance", value)}
            >
              <SelectTrigger className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 h-auto text-[12px]">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {reasonOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#aaaaaa] opacity-30 my-3"></div>

          {/* Upload Documents */}
          <div className="space-y-2">
            <Label className="font-['Noto_Sans',_sans-serif] text-[#505050] text-[12px]">
              Upload Documents
            </Label>
            
            <div className="space-y-3">
              {sampleDocuments.map((doc, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="font-['Noto_Sans',_sans-serif] text-[#303030] text-[12px]">
                    {index + 1}. {doc}
                  </span>
                  <Button
                    type="button"
                    onClick={() => handleFileUpload(index)}
                    className="bg-[#140B42] hover:bg-[#0D0830] text-white px-2 py-1.5 h-auto text-[12px] flex items-center gap-1"
                  >
                    <UploadIcon />
                    Upload
                  </Button>
                </div>
              ))}
            </div>
            
            <p className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[9px] opacity-80">
              Note: Allowed File extensions pdf, docx, xlsx
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#aaaaaa] opacity-30 my-3"></div>

          {/* Checkboxes */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="travel"
                checked={formData.travelRequired}
                onCheckedChange={(checked) => handleInputChange("travelRequired", !!checked)}
              />
              <Label htmlFor="travel" className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[12px]">
                Travel Required
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="hotel"
                checked={formData.needHotel}
                onCheckedChange={(checked) => handleInputChange("needHotel", !!checked)}
              />
              <Label htmlFor="hotel" className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[12px]">
                Need Hotel
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="attendees"
                checked={formData.additionalAttendees}
                onCheckedChange={(checked) => handleInputChange("additionalAttendees", !!checked)}
              />
              <Label htmlFor="attendees" className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[12px]">
                There are additional attendees
              </Label>
            </div>

            {/* Attendee Details - Only show if checkbox is checked */}
            {formData.additionalAttendees && (
              <div className="ml-6 space-y-2">
                <Label className="font-['Noto_Sans',_sans-serif] text-[#505050] text-[12px]">
                  Name, Title, Email ID
                </Label>
                <Textarea
                  value={formData.attendeeDetails}
                  onChange={(e) => handleInputChange("attendeeDetails", e.target.value)}
                  placeholder="Enter"
                  className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 text-[12px] min-h-[80px]"
                />
                <p className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[9px] opacity-80">
                  Note: Format should be [ Name, Title, Email ]
                </p>
              </div>
            )}

            {/* Preparatory Session */}
            <div className="space-y-2">
              <Label className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[12px]">
                Preparatory Session
              </Label>
              <Select 
                value={formData.preparatorySession} 
                onValueChange={(value) => handleInputChange("preparatorySession", value)}
              >
                <SelectTrigger className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2.5 h-10 text-[12px]">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
              <p className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[8px] opacity-80">
                Includes dinner the night before, or breakfast, coffee on the morning of your visit
              </p>
            </div>
          </div>

          {/* Goals */}
          <div className="space-y-3">
            <Label className="font-['Noto_Sans',_sans-serif] text-[#2e2e2e] text-[14px]">
              Goals
            </Label>
            
            {formData.goals.map((goal, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Label className="font-['Noto_Sans',_sans-serif] text-[#505050] text-[12px] w-4">
                  {index + 1}{index === 0 ? '*' : ''}
                </Label>
                <Input
                  value={goal}
                  onChange={(e) => handleGoalChange(index, e.target.value)}
                  placeholder="Enter"
                  className="flex-1 bg-white border border-[#dddddd] rounded-[3px] px-2.5 py-2.5 h-auto text-[12px]"
                />
              </div>
            ))}
            
            <p className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[8px] opacity-80">
              One expected goals form the session is mandatory
            </p>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[12px]">
              Notes:
            </Label>
            <Textarea
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              placeholder="Notes Goes Here"
              className="w-full bg-white border border-[#dddddd] rounded px-2.5 py-2.5 text-[12px] min-h-[120px]"
            />
          </div>

          {/* Affirmation */}
          <div className="flex items-start space-x-2 pt-2">
            <Checkbox
              id="affirmation"
              checked={formData.affirmation}
              onCheckedChange={(checked) => handleInputChange("affirmation", !!checked)}
              className="mt-1"
            />
            <Label htmlFor="affirmation" className="font-['Noto_Sans',_sans-serif] text-[#000000] text-[14px] leading-[21px]">
              I hereby affirm that the information provided herein is true, complete, and accurate to the best of my knowledge and belief.
            </Label>
          </div>

          {/* Validation Error */}
          {validationError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm">{validationError}</p>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-3 flex justify-end space-x-3 rounded-b-lg">
          <Button
            onClick={handleClose}
            variant="outline"
            className="bg-white border-[#140B42] text-[#140B42] hover:bg-gray-50 px-4 py-2 h-auto text-[14px] flex items-center gap-2"
          >
            <CloseIcon />
            Close
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-[#140B42] hover:bg-[#0D0830] text-white px-4 py-2 h-auto text-[14px] flex items-center gap-2"
          >
            <CheckIcon />
            Submit
          </Button>
        </div>
        </>
        )}
      </DialogContent>
    </Dialog>
  );
}