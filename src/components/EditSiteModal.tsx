import { useState, useEffect, useRef } from "react";
import { X, ChevronDown, ChevronRight, Download, Trash2, Upload, Plus } from "lucide-react";

interface VisitorRequirement {
  id: number;
  documentName: string;
  documentType: string[];
  fileName: string;
}

interface SiteData {
  id: number;
  siteName: string;
  orSetting: string;
  participationMode: string;
  visitType: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  visitorRequirements: VisitorRequirement[];
}

interface EditSiteModalProps {
  isOpen: boolean;
  onClose: () => void;
  site: {
    id: number;
    siteName: string;
    orSetting: string;
    city: string;
  } | null;
  onSave?: (data: SiteData) => void;
}

const OR_SETTING_OPTIONS = ["ASC", "Hospital"];
const PARTICIPATION_MODE_OPTIONS = ["Scrub In", "Observe"];
const VISIT_TYPE_OPTIONS = ["In Person", "Virtual"];
const DOCUMENT_TYPE_OPTIONS = ["Upload Required", "Acknowledgment Only", "Optional"];

/* ─── Reusable: Text Input with required asterisk ─── */
function InputField({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex flex-row gap-0.5 items-center px-1">
        <span className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] font-semibold">
          {label}
        </span>
        {required && <span className="text-[#e53935] text-[13px]">*</span>}
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 py-2.5 h-10 text-[13px] text-[#303030] placeholder:text-[#999999] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] font-['Noto_Sans',_sans-serif] transition-all"
      />
    </div>
  );
}

/* ─── Reusable: Textarea with required asterisk ─── */
function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex flex-row gap-0.5 items-center px-1">
        <span className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] font-semibold">
          {label}
        </span>
        {required && <span className="text-[#e53935] text-[13px]">*</span>}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 py-2.5 text-[13px] text-[#303030] placeholder:text-[#999999] hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] font-['Noto_Sans',_sans-serif] resize-y transition-all"
      />
    </div>
  );
}

/* ─── Reusable: Tag / Chip Select ─── */
function TagSelect({
  label,
  selectedTags,
  options,
  onAdd,
  onRemove,
  required = false,
}: {
  label: string;
  selectedTags: string[];
  options: string[];
  onAdd: (val: string) => void;
  onRemove: (val: string) => void;
  required?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const availableOptions = options.filter((o) => !selectedTags.includes(o));

  return (
    <div className="flex flex-col gap-1 w-full" ref={ref}>
      <div className="flex flex-row gap-0.5 items-center px-1">
        <span className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#505050]">
          {label}
        </span>
        {required && <span className="text-[#e53935] text-[12px]">*</span>}
      </div>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-white border border-[#dddddd] rounded-[3px] px-2 py-1.5 flex items-center gap-1.5 flex-wrap min-h-[36px] focus:outline-none focus:ring-1 focus:ring-[#140B42] cursor-pointer"
        >
          {selectedTags.length > 0 ? (
            selectedTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 bg-[#E8EEF3] text-[#303030] text-[11px] font-['Noto_Sans',_sans-serif] px-2 py-1 rounded-[3px]"
              >
                {tag}
                <span
                  role="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(tag);
                  }}
                  className="text-[#898989] hover:text-[#303030] cursor-pointer ml-0.5"
                >
                  <X className="size-3" />
                </span>
              </span>
            ))
          ) : (
            <span className="text-[#c1c1c1] text-[12px] font-['Noto_Sans',_sans-serif]">
              Select...
            </span>
          )}
          <ChevronDown className="size-3.5 text-[#898989] ml-auto shrink-0" />
        </button>

        {isOpen && availableOptions.length > 0 && (
          <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-[#dddddd] rounded-[4px] shadow-lg max-h-[140px] overflow-y-auto">
            {availableOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onAdd(opt);
                  setIsOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-[12px] text-[#303030] font-['Noto_Sans',_sans-serif] hover:bg-[#E8EEF3] transition-colors"
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Reusable: Single Select Dropdown ─── */
function SelectField({
  label,
  value,
  options,
  onChange,
  required = false,
  placeholder = "Select...",
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="flex flex-col gap-2 w-full" ref={ref}>
      <div className="flex flex-row gap-0.5 items-center px-1">
        <span className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030] font-semibold">
          {label}
        </span>
        {required && <span className="text-[#e53935] text-[13px]">*</span>}
      </div>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-white/70 backdrop-blur-sm border-2 border-[#D1D5DB] rounded-lg px-4 py-2.5 h-10 flex items-center justify-between hover:bg-white/90 hover:border-[#005587] focus:outline-none focus:ring-2 focus:ring-[#005587]/30 focus:border-[#005587] cursor-pointer transition-all"
        >
          {value ? (
            <span className="inline-flex items-center gap-1 bg-[#E8EEF3] text-[#303030] text-[11px] font-['Noto_Sans',_sans-serif] px-2 py-1 rounded-[3px]">
              {value}
              <span
                role="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange("");
                }}
                className="text-[#898989] hover:text-[#303030] cursor-pointer ml-0.5"
              >
                <X className="size-3" />
              </span>
            </span>
          ) : (
            <span className="text-[#c1c1c1] text-[12px] font-['Noto_Sans',_sans-serif]">
              {placeholder}
            </span>
          )}
          <ChevronDown className="size-3.5 text-[#898989] shrink-0" />
        </button>

        {isOpen && (
          <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-[#dddddd] rounded-[4px] shadow-lg max-h-[140px] overflow-y-auto">
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2 text-[12px] font-['Noto_Sans',_sans-serif] transition-colors ${
                  opt === value
                    ? "bg-[#E8EEF3] text-[#140B42] font-semibold"
                    : "text-[#303030] hover:bg-[#E8EEF3]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Visitor Requirement Accordion Item ─── */
function VisitorRequirementItem({
  requirement,
  index,
  isExpanded,
  onToggle,
  onUpdate,
  onDelete,
}: {
  requirement: VisitorRequirement;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  onUpdate: (data: Partial<VisitorRequirement>) => void;
  onDelete: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="border border-[#dddddd] rounded-[4px] overflow-hidden">
      {/* Accordion Header */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-3 py-2.5 bg-[#f9f9f9] hover:bg-[#f0f0f0] transition-colors"
      >
        <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#303030] font-semibold">
          Visitor Requirement {index + 1}
        </span>
        {isExpanded ? (
          <ChevronDown className="size-4 text-[#898989]" />
        ) : (
          <ChevronRight className="size-4 text-[#898989]" />
        )}
      </button>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-3 py-3 flex flex-col gap-3 bg-white">
          {/* Document Name */}
          <InputField
            label="Document Name"
            value={requirement.documentName}
            onChange={(val) => onUpdate({ documentName: val })}
            required
          />

          {/* Document Type - Tag Select */}
          <TagSelect
            label="Document type"
            selectedTags={requirement.documentType}
            options={DOCUMENT_TYPE_OPTIONS}
            onAdd={(val) =>
              onUpdate({ documentType: [...requirement.documentType, val] })
            }
            onRemove={(val) =>
              onUpdate({
                documentType: requirement.documentType.filter((t) => t !== val),
              })
            }
            required
          />

          {/* Document Upload */}
          <div className="flex flex-col gap-1 w-full">
            <div className="flex flex-row gap-0.5 items-center px-1">
              <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] text-[#505050]">
                Document
              </span>
              <span className="text-[#e53935] text-[12px]">*</span>
            </div>
            <div className="border border-[#dddddd] rounded-[3px] bg-[#fafafa]">
              {requirement.fileName ? (
                <div className="px-3 py-2 flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-[#303030] font-['Noto_Sans',_sans-serif] truncate">
                      {requirement.fileName}
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-[11px] text-[#005587] font-['Noto_Sans',_sans-serif] hover:underline mt-0.5"
                    >
                      Click here to re-upload or select a different file
                    </button>
                  </div>
                  <div className="flex items-center gap-2 ml-3 shrink-0">
                    <button
                      type="button"
                      className="size-[28px] flex items-center justify-center rounded-[4px] bg-[#140B42] hover:bg-[#0D0830] transition-colors"
                      title="Download"
                    >
                      <Download className="size-3.5 text-white" />
                    </button>
                    <button
                      type="button"
                      onClick={onDelete}
                      className="size-[28px] flex items-center justify-center rounded-[4px] hover:bg-[#fde8e8] transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="size-3.5 text-[#e53935]" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-3 py-4 flex flex-col items-center gap-1.5 hover:bg-[#f0f0f0] transition-colors"
                >
                  <Upload className="size-5 text-[#898989]" />
                  <span className="text-[11px] text-[#898989] font-['Noto_Sans',_sans-serif]">
                    Click to upload a file
                  </span>
                </button>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onUpdate({ fileName: file.name });
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════ */
/* ─── Main Modal Component ─── */
/* ═══════════════════════════════════════════════════ */
export function EditSiteModal({
  isOpen,
  onClose,
  site,
  onSave,
}: EditSiteModalProps) {
  const [formData, setFormData] = useState<SiteData>({
    id: 0,
    siteName: "",
    orSetting: "",
    participationMode: "",
    visitType: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    visitorRequirements: [],
  });

  const [initialFormData, setInitialFormData] = useState<SiteData | null>(null);
  const [expandedReqs, setExpandedReqs] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (site) {
      const data: SiteData = {
        id: site.id,
        siteName: site.siteName,
        orSetting: site.orSetting || "ASC",
        participationMode: "Observe",
        visitType: "In Person",
        address: "2000 Howard Farm Drive",
        city: site.city || "Cumming",
        state: "Georgia",
        zip: "30041",
        visitorRequirements: [
          {
            id: 1,
            documentName: "OR visitor release form",
            documentType: ["Upload Required"],
            fileName: "or_visitor_release_2024.pdf",
          },
          {
            id: 2,
            documentName: "HIPAA Acknowledgment",
            documentType: ["Acknowledgment Only"],
            fileName: "hipaa_ack.pdf",
          },
          {
            id: 3,
            documentName: "Background Check Authorization",
            documentType: ["Upload Required"],
            fileName: "",
          },
          {
            id: 4,
            documentName: "Vaccination Record",
            documentType: ["Upload Required"],
            fileName: "",
          },
          {
            id: 5,
            documentName: "Professional Liability Insurance",
            documentType: ["Optional"],
            fileName: "",
          },
          {
            id: 6,
            documentName: "Drug Screen Results",
            documentType: ["Upload Required"],
            fileName: "",
          },
          {
            id: 7,
            documentName: "Confidentiality Agreement",
            documentType: ["Acknowledgment Only"],
            fileName: "",
          },
        ],
      };
      setFormData(data);
      setInitialFormData(data);
      setExpandedReqs(new Set([1])); // Expand first requirement by default
    }
  }, [site]);

  if (!isOpen || !site) return null;

  const handleReset = () => {
    if (initialFormData) {
      setFormData(initialFormData);
      setExpandedReqs(new Set([1]));
    }
  };

  const handleSave = () => {
    onSave?.(formData);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  const toggleExpanded = (id: number) => {
    setExpandedReqs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const updateRequirement = (id: number, data: Partial<VisitorRequirement>) => {
    setFormData((prev) => ({
      ...prev,
      visitorRequirements: prev.visitorRequirements.map((r) =>
        r.id === id ? { ...r, ...data } : r
      ),
    }));
  };

  const deleteRequirement = (id: number) => {
    setFormData((prev) => ({
      ...prev,
      visitorRequirements: prev.visitorRequirements.filter((r) => r.id !== id),
    }));
    setExpandedReqs((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const addRequirement = () => {
    const newId =
      formData.visitorRequirements.length > 0
        ? Math.max(...formData.visitorRequirements.map((r) => r.id)) + 1
        : 1;
    setFormData((prev) => ({
      ...prev,
      visitorRequirements: [
        ...prev.visitorRequirements,
        { id: newId, documentName: "", documentType: [], fileName: "" },
      ],
    }));
    setExpandedReqs((prev) => new Set(prev).add(newId));
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white relative rounded-[8px] w-full max-w-[600px] max-h-[90vh] flex flex-col shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
        <div
          aria-hidden="true"
          className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]"
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex items-center justify-center size-[35px] hover:bg-gray-100 rounded-md transition-colors z-10"
          type="button"
          aria-label="Close modal"
        >
          <X className="w-5 h-5 text-[#303030]" />
        </button>

        {/* Modal Content */}
        <div className="flex flex-col h-full overflow-hidden p-4">
          {/* Header */}
          <div className="flex flex-col gap-2 items-start justify-start relative shrink-0 w-full mb-4">
            <div className="content-stretch flex flex-col gap-1.5 items-start justify-start relative shrink-0">
              <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2e2e2e] text-[14px] w-full">
                <p className="leading-[normal] text-[16px] font-bold">
                  Edit Site Details
                </p>
              </div>
            </div>
            <div className="h-0 opacity-[0.34] relative shrink-0 w-full">
              <div
                aria-hidden="true"
                className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none"
              />
              <div className="relative size-full">
                <div className="h-0 w-full" />
              </div>
            </div>
          </div>

          {/* Scrollable Form Content */}
          <div className="flex-1 overflow-y-auto pr-1">
            <div className="flex flex-col gap-4">
              {/* Site Name - Full Width */}
              <InputField
                label="Site Name"
                value={formData.siteName}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, siteName: val }))
                }
                required
              />

              {/* OR Setting + Participation Mode - Side by Side on Desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SelectField
                  label="OR Setting"
                  value={formData.orSetting}
                  options={OR_SETTING_OPTIONS}
                  onChange={(val) =>
                    setFormData((prev) => ({ ...prev, orSetting: val }))
                  }
                  required
                />

                <SelectField
                  label="Participation Mode"
                  value={formData.participationMode}
                  options={PARTICIPATION_MODE_OPTIONS}
                  onChange={(val) =>
                    setFormData((prev) => ({ ...prev, participationMode: val }))
                  }
                  required
                />
              </div>

              {/* Type of Visit - Full Width */}
              <SelectField
                label="Type of Visit"
                value={formData.visitType}
                options={VISIT_TYPE_OPTIONS}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, visitType: val }))
                }
                required
              />

              {/* Physical Address - Full Width */}
              <TextAreaField
                label="Physical Address"
                value={formData.address}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, address: val }))
                }
                rows={2}
                required
              />

              {/* City + State - Side by Side on Desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="City"
                  value={formData.city}
                  onChange={(val) =>
                    setFormData((prev) => ({ ...prev, city: val }))
                  }
                  required
                />

                <InputField
                  label="State"
                  value={formData.state}
                  onChange={(val) =>
                    setFormData((prev) => ({ ...prev, state: val }))
                  }
                  required
                />
              </div>

              {/* Zip Code - Full Width */}
              <InputField
                label="Zip Code"
                value={formData.zip}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, zip: val }))
                }
                required
              />

              {/* ─── Visitor Requirements Section ─── */}
              <div className="flex flex-col gap-2.5 mt-2">
                <div className="flex flex-col gap-1 px-1">
                  <span className="font-['Noto_Sans:Bold',_sans-serif] text-[13px] text-[#303030] font-bold">
                    Visitor Requirements
                  </span>
                  <p className="text-[11px] text-[#898989] font-['Noto_Sans',_sans-serif] italic">
                    (Click 'Add Visitor Requirements' to enter visitor
                    requirements.)
                  </p>
                  <p className="text-[11px] text-[#898989] font-['Noto_Sans',_sans-serif]">
                    Note: Allowed File extensions:{" "}
                    <span className="font-semibold">.pdf,.doc,.docx</span>
                  </p>
                </div>

                {/* Accordion list */}
                <div className="flex flex-col gap-2">
                  {formData.visitorRequirements.map((req, idx) => (
                    <VisitorRequirementItem
                      key={req.id}
                      requirement={req}
                      index={idx}
                      isExpanded={expandedReqs.has(req.id)}
                      onToggle={() => toggleExpanded(req.id)}
                      onUpdate={(data) => updateRequirement(req.id, data)}
                      onDelete={() => deleteRequirement(req.id)}
                    />
                  ))}
                </div>

                {/* Add button */}
                <button
                  type="button"
                  onClick={addRequirement}
                  className="flex items-center gap-1.5 px-1 py-1 text-[#005587] hover:text-[#140B42] transition-colors self-start"
                >
                  <Plus className="size-3.5" />
                  <span className="font-['Noto_Sans:Bold',_sans-serif] text-[12px] font-semibold">
                    Add Visitor Requirements
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-end gap-3 pt-4 mt-2 border-t border-[#eeeeee] shrink-0">
            <button
              onClick={onClose}
              className="px-5 py-2 border border-[#dddddd] rounded-[4px] text-[#303030] text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-gray-50 transition-colors"
              type="button"
            >
              Cancel
            </button>
            <button
              onClick={handleReset}
              className="px-5 py-2 border border-[#140B42] rounded-[4px] text-[#140B42] text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#E8EEF3] transition-colors font-bold"
              type="button"
            >
              Reset
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-[#140B42] rounded-[4px] text-white text-[12px] font-['Noto_Sans:Bold',_sans-serif] hover:bg-[#0D0830] transition-colors font-bold"
              type="button"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}