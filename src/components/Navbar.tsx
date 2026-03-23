import { Logo } from "./Logo";

interface NavbarProps {
  showProfileIcon?: boolean;
}

export function Navbar({ showProfileIcon = false }: NavbarProps) {
  return (
    <div
      className="bg-[#ffffff] h-12 shadow-[0px_2px_8px_0px_rgba(20,11,66,0.08)] shrink-0 sticky top-0 w-full border-b border-[#E8EEF3]"
      data-name="Navbar"
    >
      <div className="flex flex-row items-center justify-between relative size-full">
        <div className="box-border content-stretch flex flex-row gap-4 h-12 items-center justify-start px-4 py-3.5">
          <div className="mt-[6px]"><Logo /></div>
        </div>
        {showProfileIcon && (
          <div className="px-4">
            {/* Profile icon will be added here in the next prompt */}
          </div>
        )}
      </div>
    </div>
  );
}