import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HelpCarouselProps {
  isOpen: boolean;
  onClose: () => void;
}

const helpSteps = [
  {
    title: "Step 1",
    description: "Fill out the search form, then click the search button to proceed.",
    image: "https://images.unsplash.com/photo-1555017997-792d006eafae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwYXBwJTIwdHV0b3JpYWwlMjBtb2Rlcm4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU5MTQ5ODczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Step 2", 
    description: "Review the search results and use filters to narrow down your options.",
    image: "https://images.unsplash.com/photo-1555017997-792d006eafae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwYXBwJTIwdHV0b3JpYWwlMjBtb2Rlcm4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU5MTQ5ODczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Step 3",
    description: "Select a host surgeon and submit your request for approval.",
    image: "https://images.unsplash.com/photo-1555017997-792d006eafae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwYXBwJTIwdHV0b3JpYWwlMjBtb2Rlcm4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU5MTQ5ODczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Step 4",
    description: "Track your request status in the Existing Requests section.",
    image: "https://images.unsplash.com/photo-1555017997-792d006eafae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwYXBwJTIwdHV0b3JpYWwlMjBtb2Rlcm4lMjB3b3Jrc3BhY2V8ZW48MXx8fHwxNzU5MTQ5ODczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

function TableHeader() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col items-start pb-[4px] pt-0 px-[16px] relative w-full">
          <div className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[0] relative shrink-0 text-[20px] text-black tracking-[-0.4px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            <p className="leading-[normal]">How to navigate?</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="block cursor-pointer relative shrink-0 size-[24px] hover:opacity-80 transition-opacity"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p2056d980} fill="var(--fill-0, #2C2B2B)" />
        </g>
      </svg>
    </button>
  );
}

function Frame1698({ onClose }: { onClose: () => void }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <TableHeader />
      <CloseButton onClick={onClose} />
    </div>
  );
}

function TableTitleHuge({ onClose }: { onClose: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame1698 onClose={onClose} />
    </div>
  );
}

function StepImage({ src }: { src: string }) {
  return (
    <div className="h-[180px] sm:h-[220px] relative rounded-[12px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[rgba(0,0,0,0.17)] inset-0 rounded-[12px]" />
        <ImageWithFallback alt="Tutorial step" className="absolute max-w-none object-center object-contain rounded-[12px] size-full" src={src} />
      </div>
    </div>
  );
}

function Container({ step }: { step: typeof helpSteps[0] }) {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start leading-[0] relative shrink-0 text-black text-center w-full">
      <div className="flex flex-col font-['Noto_Sans:Bold',_sans-serif] font-bold justify-end relative shrink-0 text-[20px] tracking-[-0.4px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[normal]">{step.title}</p>
      </div>
      <div className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-end relative shrink-0 text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[1.35]">{step.description}</p>
      </div>
    </div>
  );
}

function ArrowButton({ direction, onClick, disabled }: { 
  direction: 'left' | 'right', 
  onClick: () => void, 
  disabled?: boolean 
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative shrink-0 size-[34px] hover:opacity-80 transition-opacity ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${direction === 'right' ? 'rotate-[180deg] scale-y-[-100%]' : ''}`}
    >
      <div className="absolute inset-[-29.412%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 54">
          <g filter="url(#filter0_d_176_464)">
            <rect fill="var(--fill-0, white)" height="34" rx="4" width="34" x="10" y="10" />
            <path d={svgPaths.p2fd99400} fill="var(--fill-0, #787878)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="54" id="filter0_d_176_464" width="54" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="erode" radius="2" result="effect1_dropShadow_176_464" />
              <feOffset />
              <feGaussianBlur stdDeviation="6" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_176_464" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_176_464" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </button>
  );
}

function PageIndicator({ currentStep, totalSteps }: { currentStep: number, totalSteps: number }) {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div key={index} className="relative shrink-0 size-[6px]">
          <div 
            className={`absolute inset-0 rounded-[360px] ${
              index === currentStep ? 'bg-[#140B42]' : 'bg-[rgba(0,0,0,0.3)]'
            }`} 
          />
        </div>
      ))}
    </div>
  );
}

function Frame1697({ 
  currentStep, 
  onPrev, 
  onNext, 
  totalSteps 
}: { 
  currentStep: number, 
  onPrev: () => void, 
  onNext: () => void,
  totalSteps: number 
}) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <ArrowButton 
        direction="left" 
        onClick={onPrev} 
        disabled={currentStep === 0}
      />
      <PageIndicator currentStep={currentStep} totalSteps={totalSteps} />
      <ArrowButton 
        direction="right" 
        onClick={onNext} 
        disabled={currentStep === totalSteps - 1}
      />
    </div>
  );
}

function OnboardingPageCarouselWithIllustrations({ 
  currentStep, 
  onPrev, 
  onNext,
  totalSteps 
}: { 
  currentStep: number, 
  onPrev: () => void, 
  onNext: () => void,
  totalSteps: number 
}) {
  const step = helpSteps[currentStep];
  
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[19px] items-center pb-[16px] pt-0 px-[16px] relative size-full">
          <StepImage src={step.image} />
          <Container step={step} />
          <Frame1697 
            currentStep={currentStep} 
            onPrev={onPrev} 
            onNext={onNext}
            totalSteps={totalSteps}
          />
        </div>
      </div>
    </div>
  );
}

function Frame1514({ 
  currentStep, 
  onPrev, 
  onNext, 
  onClose,
  totalSteps 
}: { 
  currentStep: number, 
  onPrev: () => void, 
  onNext: () => void, 
  onClose: () => void,
  totalSteps: number 
}) {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0 w-full">
      <TableTitleHuge onClose={onClose} />
      <OnboardingPageCarouselWithIllustrations 
        currentStep={currentStep} 
        onPrev={onPrev} 
        onNext={onNext}
        totalSteps={totalSteps}
      />
    </div>
  );
}

function Frame1520({ 
  currentStep, 
  onPrev, 
  onNext, 
  onClose,
  totalSteps 
}: { 
  currentStep: number, 
  onPrev: () => void, 
  onNext: () => void, 
  onClose: () => void,
  totalSteps: number 
}) {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full max-w-md">
      <div aria-hidden="true" className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start pb-[16px] pt-[20px] px-[16px] relative size-full">
          <Frame1514 
            currentStep={currentStep} 
            onPrev={onPrev} 
            onNext={onNext} 
            onClose={onClose}
            totalSteps={totalSteps}
          />
        </div>
      </div>
    </div>
  );
}

export function HelpCarousel({ isOpen, onClose }: HelpCarouselProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentStep(prev => Math.min(helpSteps.length - 1, prev + 1));
  };

  const handleClose = () => {
    setCurrentStep(0);
    onClose();
  };

  if (!isOpen) return null;

  console.log('HelpCarousel rendering with isOpen:', isOpen);

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[9999]"
      onClick={handleClose}
    >
      <div 
        className="bg-white rounded-lg max-w-md w-full h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed */}
        <div className="shrink-0 flex justify-between items-center px-4 pt-4 pb-2">
          <h2 className="text-lg sm:text-xl font-bold">Tutorial - Step {currentStep + 1}</h2>
          <button 
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 text-2xl leading-none p-1"
          >
            ×
          </button>
        </div>
        
        {/* Content Area */}
        <div className="flex-1 flex flex-col px-4 pb-4 overflow-hidden">
          {/* Image Container - 78% */}
          <div className="flex-[78] min-h-0">
            <img 
              src={helpSteps[currentStep].image} 
              alt="Tutorial step"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          
          {/* Text Content */}
          <div className="flex-[15] flex flex-col justify-center py-2">
            <h3 className="text-base sm:text-lg font-semibold mb-1 text-center">{helpSteps[currentStep].title}</h3>
            <p className="text-gray-600 text-sm sm:text-base text-center">{helpSteps[currentStep].description}</p>
          </div>
          
          {/* Navigation - Fixed at bottom */}
          <div className="shrink-0 flex justify-between items-center pt-2">
            <button 
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="px-3 sm:px-4 py-2 bg-gray-200 rounded text-sm disabled:opacity-50"
            >
              Previous
            </button>
            
            <div className="flex space-x-2">
              {Array.from({ length: helpSteps.length }).map((_, index) => (
                <div 
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentStep ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            
            <button 
              onClick={handleNext}
              disabled={currentStep === helpSteps.length - 1}
              className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded text-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}