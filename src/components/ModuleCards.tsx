import { ModuleBackground } from './ModuleBackground';
import { CalendarIcon, SurgeonIcon, NetworkIcon, BrochureIcon } from './ModuleIcons';

interface ModuleContentProps {
  title: string;
  description: string;
  children: React.ReactNode;
  onClick?: () => void;
}

function ModuleContent({ title, description, children, onClick }: ModuleContentProps) {
  return (
    <div className="relative w-full max-w-[550px]">
      <ModuleBackground onClick={onClick}>
        {children}
      </ModuleBackground>
      {/* Text overlay positioned on the left side */}
      <div className="absolute left-8 top-1/2 transform -translate-y-1/2 max-w-[280px] text-white pointer-events-none z-10">
        <div className="flex flex-col gap-3">
          <div className="font-['Noto_Sans:Bold',_sans-serif] text-[25px] leading-[1.2]">
            <p className="block leading-[1.2]">{title}</p>
          </div>
          <div className="font-['Noto_Sans:Light',_sans-serif] text-[15px] leading-[1.4] text-left">
            <p className="block leading-[1.4]">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CourseCalendarCard() {
  return (
    <ModuleContent
      title="Course Calendar"
      description="Check out upcoming live and virtual medical education & training events throughout the United States!"
    >
      <CalendarIcon />
    </ModuleContent>
  );
}

interface S2SPortalCardProps {
  onNavigateToS2S: () => void;
}

export function S2SPortalCard({ onNavigateToS2S }: S2SPortalCardProps) {
  return (
    <ModuleContent
      title="Surgeon Connect Portal"
      description="Connect with experienced IQVIA surgeon consultants. Watch them safely and effectively utilize IQVIA products in the OR, either in-person or virtually!"
      onClick={onNavigateToS2S}
    >
      <SurgeonIcon />
    </ModuleContent>
  );
}

export function ZBINetworkCard() {
  return (
    <ModuleContent
      title="ZBI Network"
      description="Access IQVIA's impressive library of surgical videos, online modules, and other educational resources geared towards orthopaedic surgeons!"
    >
      <NetworkIcon />
    </ModuleContent>
  );
}

export function ProductBrochuresCard() {
  return (
    <ModuleContent
      title="Product Brochures"
      description="Review IQVIA's published surgical technique guides and product brochures to ensure you are up to date on the latest products and releases!"
    >
      <BrochureIcon />
    </ModuleContent>
  );
}