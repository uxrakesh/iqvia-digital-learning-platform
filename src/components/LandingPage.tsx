import { Calendar, Users, Network, FileText } from 'lucide-react';

interface LandingPageProps {
  onNavigateToS2S: () => void;
  onNavigateToProductBrochures?: () => void;
  onNavigateToCourseCalendar?: () => void;
  onNavigateToIQVIANetwork?: () => void;
}

// Header Components
function Frame1() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center p-[10px] relative w-full -mt-8 md:mt-8 lg:mt-12">
          <div className="font-bold leading-tight not-italic relative text-[#ffffff] text-[24px] sm:text-[28px] md:text-[40px] lg:text-[50px] text-center max-w-[979px] px-4" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
            <p className="block leading-[normal] text-[24px] md:text-[40px] -mt-12 md:mt-0">
              Welcome to IQVIA Institute's Digital Learning Portal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-[10px] top-[85px] left-1/2 transform -translate-x-1/2 w-[95%] max-w-[900px]">
      <Frame1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute box-border content-stretch flex flex-row gap-2.5 items-center justify-center left-1/2 transform -translate-x-1/2 p-[10px] top-[140px] md:top-[267px] w-[95%] max-w-[800px]">
      <div className="basis-0 font-light grow leading-normal min-h-px min-w-px not-italic relative text-[#BFD4E1] text-[14px] sm:text-[16px] md:text-[22px] lg:text-[27px] text-center" style={{ fontFamily: 'Noto Sans, sans-serif' }}>
        <p className="block leading-[normal] text-[15px]">
          Here you will find the most common medical education resources
          provided by IQVIA Institute.
        </p>
      </div>
    </div>
  );
}

// Module Components
interface ModuleProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

function Module({ title, description, icon, onClick }: ModuleProps) {
  return (
    <div 
      className={`relative w-full group ${
        onClick ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      {/* Vertical Pill Card */}
      <div 
        className="relative overflow-hidden backdrop-blur-xl transition-all duration-500 ease-out flex flex-row md:flex-col items-center md:h-[165px] hover:-translate-y-1 hover:scale-[1.01]"
        style={{
          background: 'linear-gradient(135deg, rgba(12, 123, 192, 0.85) 0%, rgba(12, 123, 192, 0.75) 100%)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          borderRadius: '40px',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          boxShadow: '0 25px 70px rgba(12, 123, 192, 0.2), 0 10px 30px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          padding: '16px 24px',
          minHeight: '120px',
          transform: 'translateY(0)',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 35px 90px rgba(12, 123, 192, 0.3), 0 15px 40px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 25px 70px rgba(12, 123, 192, 0.2), 0 10px 30px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
        }}
      >
        {/* Large Background Icon - Left-aligned, Animated */}
        <div 
          className="absolute left-[20px] top-1/2 md:left-[25px] md:top-[30%] lg:left-[40px] lg:top-1/2 opacity-50 transition-all duration-700 ease-in-out group-hover:opacity-75 group-hover:scale-110 pointer-events-none"
          style={{
            transform: 'translateY(-45%)',
            fontSize: '200px',
            color: 'rgba(255, 255, 255, 0.9)',
          }}
        >
          <div className="scale-[1.2] md:scale-[1.3] lg:scale-[2.3]">
            {icon}
          </div>
        </div>

        {/* Content - Left aligned on mobile, Center on desktop */}
        <div className="w-full text-left relative z-10 md:my-0" style={{ marginLeft: '80px', marginRight: '8px' }}>
          <div className="md:ml-[20px] md:mr-[20px] md:max-w-[500px] lg:ml-[70px] lg:mr-[40px] lg:max-w-[800px] md:mt-2 lg:mt-4">
          {/* Title */}
          <h3 
            className="mb-2 transition-colors duration-300 text-[16px] md:text-[20px] lg:text-[27px]"
            style={{ 
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 700,
              lineHeight: '1.2',
              color: '#FFFFFF',
              letterSpacing: '-0.03em',
            }}
          >
            {title}
          </h3>

          {/* Description */}
          <p 
            className="transition-colors duration-300"
            style={{ 
              fontFamily: 'Noto Sans, sans-serif',
              fontSize: 'clamp(12px, 2vw, 14px)',
              fontWeight: 400,
              lineHeight: '1.5',
              color: 'rgba(255, 255, 255, 0.9)',
              letterSpacing: '-0.01em',
            }}
          >
            {description}
          </p>
          </div>
        </div>

        {/* Subtle gradient overlay on hover */}
        {onClick && (
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              borderRadius: '40px',
              background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 0%, transparent 80%)',
            }}
          />
        )}
      </div>

      {/* Floating shadow effect */}
      <div 
        className="absolute inset-0 -z-10 transition-all duration-500 group-hover:scale-[1.02]"
        style={{
          borderRadius: '40px',
          background: 'linear-gradient(to right, rgba(0, 85, 135, 0.4) 0%, rgba(64, 128, 165, 0.3) 100%)',
          filter: 'blur(30px)',
          transform: 'translateY(10px)',
        }}
      />
    </div>
  );
}

export function LandingPage({ onNavigateToS2S, onNavigateToProductBrochures, onNavigateToCourseCalendar, onNavigateToIQVIANetwork }: LandingPageProps) {
  return (
    <div
      className="w-full h-screen fixed inset-0 overflow-auto overflow-x-hidden"
      data-name="Digital Learning Portal"
      style={{
        background: 'linear-gradient(135deg, #0D0830 0%, #140B42 100%)',
        minHeight: '100vh'
      }}
    >
      <div className="relative w-full min-h-full">
        <Frame3 />
        <Frame2 />
        
        {/* Modules Container - Properly Centered */}
        <div className="absolute left-1/2 transform -translate-x-1/2 top-[210px] sm:top-[200px] md:top-[450px] w-[95%] max-w-6xl px-4 pb-8">
          {/* Desktop Layout - 2x2 Grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-4 lg:gap-5 place-items-center">
            {/* First Row */}
            <Module
              title="Course Calendar"
              description="Explore upcoming live and virtual medical education events and training opportunities throughout the United States."
              icon={<Calendar size={44} strokeWidth={2} className="text-white" />}
              onClick={onNavigateToCourseCalendar}
            />
            <Module
              title="Surgeon Connect Portal"
              description="Connect with experienced surgeon consultants. Observe them in the OR utilizing products, in person or virtually!"
              icon={<Users size={44} strokeWidth={2} className="text-white" />}
              onClick={onNavigateToS2S}
            />
            
            {/* Second Row */}
            <Module
              title="IQVIA Network"
              description="Access IQVIA's library of surgical videos, online educational modules, and professional resources designed for Orthopedic surgeons."
              icon={<Network size={44} strokeWidth={2} className="text-white" />}
              onClick={onNavigateToIQVIANetwork}
            />
            <Module
              title="Product Brochures"
              description="Read published surgical guides and product brochures to stay current on new products and updates."
              icon={<FileText size={44} strokeWidth={2} className="text-white" />}
              onClick={onNavigateToProductBrochures}
            />
          </div>
          
          {/* Mobile Layout - Single Column */}
          <div className="md:hidden flex flex-col items-center gap-3 max-w-sm mx-auto">
            <Module
              title="Course Calendar"
              description="Check out upcoming live and virtual medical education & training events throughout the United States!"
              icon={<Calendar size={56} strokeWidth={2} className="text-white" />}
              onClick={onNavigateToCourseCalendar}
            />
            <Module
              title="Surgeon Connect Portal"
              description="Connect with experienced IQVIA surgeon consultants. Watch them safely and effectively utilize IQVIA products in the OR, either in-person or virtually!"
              icon={<Users size={56} strokeWidth={2} className="text-white" />}
              onClick={onNavigateToS2S}
            />
            <Module
              title="IQVIA Network"
              description="Access IQVIA's impressive library of surgical videos, online modules, and other educational resources geared towards orthopaedic surgeons!"
              icon={<Network size={56} strokeWidth={2} className="text-white" />}
              onClick={onNavigateToIQVIANetwork}
            />
            <Module
              title="Product Brochures"
              description="Review IQVIA's published surgical technique guides and product brochures to ensure you are up to date on the latest products and releases!"
              icon={<FileText size={56} strokeWidth={2} className="text-white" />}
              onClick={onNavigateToProductBrochures}
            />
          </div>
        </div>
      </div>
    </div>
  );
}