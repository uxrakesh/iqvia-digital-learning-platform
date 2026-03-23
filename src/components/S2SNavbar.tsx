import { Logo } from "./Logo";

interface S2SNavbarProps {
  onNavigateToHome?: () => void;
}

export function S2SNavbar({ onNavigateToHome }: S2SNavbarProps) {
  return (
    <div className="bg-white h-12 shadow-[0px_2px_8px_0px_rgba(20,11,66,0.08)] shrink-0 sticky top-0 w-full z-50 border-b border-[#E8EEF3]" data-name="Navbar">
      <div className="flex flex-row items-center relative size-full">
        <div 
          className={`box-border content-stretch flex gap-4 h-12 items-center justify-start px-4 py-3.5 relative w-full ${onNavigateToHome ? 'cursor-pointer' : ''}`}
          onClick={onNavigateToHome}
        >
          <div className="mt-[6px]"><Logo /></div>
        </div>
      </div>
    </div>
  );
}