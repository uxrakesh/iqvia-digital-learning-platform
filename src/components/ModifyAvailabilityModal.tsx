import { useState, useEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface ModifyAvailabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  surgeon: {
    firstName: string;
    lastName: string;
  } | null;
  onSave?: (dates: AvailabilityDate[]) => void;
}

interface AvailabilityDate {
  date: string; // YYYY-MM-DD
  type: "current-site" | "other-site" | "booked";
}

const siteOptions = [
  "Rothman Orthopaedics",
  "Baptist Health South Florida",
  "Cleveland Clinic Florida",
  "Mount Sinai Medical Center",
  "Jackson Memorial Hospital",
];

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const MONTHS_FULL = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

// Mock availability data matching the screenshot
const generateMockAvailability = (): AvailabilityDate[] => [
  { date: "2026-05-07", type: "current-site" },
  { date: "2026-05-14", type: "booked" },
  { date: "2026-05-18", type: "current-site" },
  { date: "2026-05-21", type: "other-site" },
  { date: "2026-06-02", type: "current-site" },
];

export function ModifyAvailabilityModal({
  isOpen,
  onClose,
  surgeon,
  onSave,
}: ModifyAvailabilityModalProps) {
  const [selectedSite, setSelectedSite] = useState(siteOptions[0]);
  const [currentMonth, setCurrentMonth] = useState(4); // May (0-indexed)
  const [currentYear, setCurrentYear] = useState(2026);
  const [availabilityDates, setAvailabilityDates] = useState<AvailabilityDate[]>([]);
  const [initialDates, setInitialDates] = useState<AvailabilityDate[]>([]);

  useEffect(() => {
    if (isOpen) {
      const mock = generateMockAvailability();
      setAvailabilityDates(mock);
      setInitialDates(mock);
      setCurrentMonth(4); // May (0-indexed)
      setCurrentYear(2026);
      setSelectedSite(siteOptions[0]);
    }
  }, [isOpen]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    const days: { day: number; isCurrentMonth: boolean; dateStr: string; dayOfWeek: number }[] = [];

    // Previous month trailing days
    for (let i = firstDay - 1; i >= 0; i--) {
      const d = daysInPrevMonth - i;
      const m = currentMonth === 0 ? 11 : currentMonth - 1;
      const y = currentMonth === 0 ? currentYear - 1 : currentYear;
      const dow = new Date(y, m, d).getDay();
      days.push({
        day: d,
        isCurrentMonth: false,
        dateStr: `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
        dayOfWeek: dow,
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const dow = new Date(currentYear, currentMonth, i).getDay();
      days.push({
        day: i,
        isCurrentMonth: true,
        dateStr: `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`,
        dayOfWeek: dow,
      });
    }

    // Next month leading days to fill 6 rows
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      const m = currentMonth === 11 ? 0 : currentMonth + 1;
      const y = currentMonth === 11 ? currentYear + 1 : currentYear;
      const dow = new Date(y, m, i).getDay();
      days.push({
        day: i,
        isCurrentMonth: false,
        dateStr: `${y}-${String(m + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`,
        dayOfWeek: dow,
      });
    }

    return days;
  }, [currentMonth, currentYear]);

  const getDateType = (dateStr: string): AvailabilityDate | undefined => {
    return availabilityDates.find((d) => d.date === dateStr);
  };

  const toggleDate = (dateStr: string, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return;
    const existing = getDateType(dateStr);
    if (existing?.type === "booked") return;

    if (existing?.type === "current-site") {
      setAvailabilityDates((prev) => prev.filter((d) => d.date !== dateStr));
    } else if (!existing) {
      setAvailabilityDates((prev) => [
        ...prev,
        { date: dateStr, type: "current-site" },
      ]);
    }
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleReset = () => {
    setAvailabilityDates(initialDates);
  };

  const handleSave = () => {
    onSave?.(availabilityDates);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!isOpen || !surgeon) return null;

  // Generate year options
  const yearOptions = Array.from({ length: 5 }, (_, i) => 2026 + i);

  return (
    <div
      className="fixed inset-0 z-50 bg-[rgba(5,5,5,0.39)] flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white relative rounded-[12px] w-full max-w-[440px] max-h-[90vh] flex flex-col shadow-[0px_4px_20px_0px_rgba(0,0,0,0.15)]">
        {/* Modal Content */}
        <div className="flex flex-col h-full overflow-hidden px-6 pt-6 pb-5">
          {/* Title */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-['Noto_Sans',_sans-serif] text-[20px] font-bold text-[#1a1a1a]">
              Modify Availability Dates
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="size-8 flex items-center justify-center rounded-full hover:bg-[#f0f0f0] transition-colors shrink-0 cursor-pointer"
            >
              <X className="size-5 text-[#505050]" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="flex flex-col gap-4">
              {/* Host Surgeon */}
              <div className="bg-[#f6f6f6] border border-[#e8e8e8] rounded-[6px] px-4 py-3">
                <p className="font-['Noto_Sans',_sans-serif] text-[12px] text-[#898989] mb-0.5">
                  Host Surgeon:
                </p>
                <p className="font-['Noto_Sans',_sans-serif] text-[15px] text-[#1a1a1a] font-bold">
                  {surgeon.firstName} {surgeon.lastName}
                </p>
              </div>

              {/* Select Site Name */}
              <div className="flex flex-col gap-1.5">
                <p className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#1a1a1a] font-bold">
                  Select Site Name:
                </p>
                <Select value={selectedSite} onValueChange={setSelectedSite}>
                  <SelectTrigger className="w-full bg-white border-[#d0d0d0] rounded-[6px] h-[42px] text-[13px] text-[#303030] font-['Noto_Sans',_sans-serif]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {siteOptions.map((site) => (
                      <SelectItem key={site} value={site}>
                        {site}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Calendar */}
              <div className="border border-[#e0e0e0] rounded-[8px] overflow-hidden mt-1">
                {/* Calendar Navigation */}
                <div className="flex items-center justify-between px-3 py-3">
                  <button
                    onClick={prevMonth}
                    type="button"
                    className="size-[30px] flex items-center justify-center rounded-full hover:bg-[#f0f0f0] transition-colors"
                  >
                    <ChevronLeft className="size-5 text-[#505050]" />
                  </button>

                  <div className="flex items-center gap-2">
                    {/* Month Dropdown */}
                    <Select
                      value={String(currentMonth)}
                      onValueChange={(val) => setCurrentMonth(Number(val))}
                    >
                      <SelectTrigger className="h-[30px] min-w-[70px] border-[#d0d0d0] rounded-[4px] text-[13px] font-semibold text-[#303030] font-['Noto_Sans',_sans-serif] px-2 gap-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {MONTHS.map((m, i) => (
                          <SelectItem key={i} value={String(i)}>
                            {m}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Year Dropdown */}
                    <Select
                      value={String(currentYear)}
                      onValueChange={(val) => setCurrentYear(Number(val))}
                    >
                      <SelectTrigger className="h-[30px] min-w-[75px] border-[#d0d0d0] rounded-[4px] text-[13px] font-semibold text-[#303030] font-['Noto_Sans',_sans-serif] px-2 gap-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {yearOptions.map((y) => (
                          <SelectItem key={y} value={String(y)}>
                            {y}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <button
                    onClick={nextMonth}
                    type="button"
                    className="size-[30px] flex items-center justify-center rounded-full hover:bg-[#f0f0f0] transition-colors"
                  >
                    <ChevronRight className="size-5 text-[#505050]" />
                  </button>
                </div>

                {/* Day Headers */}
                <div className="grid grid-cols-7 px-2">
                  {DAYS.map((day) => (
                    <div
                      key={day}
                      className="py-2 text-center font-['Noto_Sans',_sans-serif] text-[12px] text-[#898989] font-semibold"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 px-2 pb-3">
                  {calendarDays.map((dayObj, idx) => {
                    const avail = getDateType(dayObj.dateStr);
                    const isCurrentMonth = dayObj.isCurrentMonth;
                    const isWeekend = dayObj.dayOfWeek === 0 || dayObj.dayOfWeek === 6;

                    // Determine styling
                    let circleClass = "";
                    let textColor = "";
                    let isClickable = isCurrentMonth;

                    if (!isCurrentMonth) {
                      textColor = "text-[#c8c8c8]";
                      isClickable = false;
                    } else if (avail) {
                      if (avail.type === "current-site") {
                        circleClass = "bg-[#2abf6b]";
                        textColor = "text-white";
                      } else if (avail.type === "other-site") {
                        circleClass = "bg-[#3b82f6]";
                        textColor = "text-white";
                      } else if (avail.type === "booked") {
                        circleClass = "bg-[#ef4444]";
                        textColor = "text-white";
                        isClickable = false;
                      }
                    } else if (isWeekend) {
                      textColor = "text-[#c8c8c8]";
                    } else {
                      textColor = "text-[#303030]";
                    }

                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-center py-[5px]"
                      >
                        <button
                          type="button"
                          onClick={() => toggleDate(dayObj.dateStr, isCurrentMonth)}
                          disabled={!isClickable || avail?.type === "booked"}
                          className={`
                            size-[34px] flex items-center justify-center rounded-full
                            font-['Noto_Sans',_sans-serif] text-[13px] transition-all
                            ${circleClass} ${textColor}
                            ${isClickable && !avail ? "hover:bg-[#e8eef3]" : ""}
                            ${!isClickable ? "cursor-default" : "cursor-pointer"}
                          `}
                        >
                          {dayObj.day}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Date Legend */}
              <div className="mt-3 mb-1 px-1">
                <p className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#505050] italic mb-2.5">
                  Date Legend:
                </p>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="size-[12px] rounded-full bg-[#2abf6b] shrink-0" />
                    <span className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030]">
                      Available for the current site
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="size-[12px] rounded-full bg-[#3b82f6] shrink-0" />
                    <span className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030]">
                      Available for other sites
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="size-[12px] rounded-full bg-[#ef4444] shrink-0" />
                    <span className="font-['Noto_Sans',_sans-serif] text-[13px] text-[#303030]">
                      Already booked (cannot be modified)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-end gap-3 pt-5 mt-3 border-t border-[#eeeeee] shrink-0">
            <button
              onClick={onClose}
              className="min-w-[100px] px-6 py-2.5 border border-[#d0d0d0] rounded-[6px] text-[#303030] text-[13px] font-['Noto_Sans',_sans-serif] font-semibold hover:bg-gray-50 transition-colors"
              type="button"
            >
              Close
            </button>
            <button
              onClick={handleReset}
              className="min-w-[100px] px-6 py-2.5 border border-[#d0d0d0] rounded-[6px] text-[#303030] text-[13px] font-['Noto_Sans',_sans-serif] font-semibold hover:bg-gray-50 transition-colors"
              type="button"
            >
              Reset
            </button>
            <button
              onClick={handleSave}
              className="min-w-[100px] px-6 py-2.5 bg-[#140B42] rounded-[6px] text-white text-[13px] font-['Noto_Sans',_sans-serif] font-semibold hover:bg-[#0D0830] transition-colors"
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