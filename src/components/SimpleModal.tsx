import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import svgPaths from "../imports/svg-fpjofxdvor";
import imgAPersonUsingASmartphoneToExploreVariousAppFeaturesInABrightAndModernWorkspace from "figma:asset/5afb44e97e938281b83d9b7f4ef83870101c08a2.png";
import imgStep2 from "figma:asset/c3c55bacfd859da3be6d4b1e2ab000351259bcb8.png";
import imgStep3 from "figma:asset/a8c86db7b56c334b6b926950c08ec79b048e2929.png";

interface SimpleModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
}

interface TutorialStep {
  title: string;
  description: string;
  image: string;
}

const tutorialSteps: TutorialStep[] = [
  {
    title: "Step 1",
    description: "Fill out the search form, then click the search button to proceed.",
    image: imgAPersonUsingASmartphoneToExploreVariousAppFeaturesInABrightAndModernWorkspace
  },
  {
    title: "Step 2", 
    description: "Faculty matching your request needs will be displayed. If you would like to see more information on any surgeon, please click \"View Profile\"",
    image: imgStep2
  },
  {
    title: "Step 3",
    description: "Select the surgeon for whom you'd like to visit by clicking the \"Accept\" button.",
    image: imgStep3
  },
  {
    title: "Step 4",
    description: "Track your request status and manage existing requests from your dashboard.",
    image: imgAPersonUsingASmartphoneToExploreVariousAppFeaturesInABrightAndModernWorkspace
  }
];

function TableHeader({ onClose }: { onClose: () => void }) {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Table Header">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col items-start pb-0 pt-0 px-[16px] relative w-full">
          <div className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[0] relative shrink-0 text-[20px] text-black tracking-[-0.4px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            <p className="leading-[normal] text-[16px]">How to navigate?</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button 
      onClick={onClose}
      className="block cursor-pointer relative shrink-0 size-[24px]" 
      data-name="close_24dp_E3E3E3_FILL0_wght300_GRAD0_opsz24 1"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="close_24dp_E3E3E3_FILL0_wght300_GRAD0_opsz24 1">
          <path d={svgPaths.p2056d980} fill="var(--fill-0, #2C2B2B)" id="Vector" />
        </g>
      </svg>
    </button>
  );
}

function StepImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="h-full relative rounded-[12px] w-full" data-name="Step Image">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[rgba(0,0,0,0.17)] inset-0 rounded-[12px]" />
        <img alt={alt} className="absolute max-w-none object-center object-contain rounded-[12px] size-full" src={src} />
      </div>
    </div>
  );
}

function StepContent({ title, description }: { title: string; description: string }) {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start leading-[0] relative shrink-0 text-black text-center w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans:Bold',_sans-serif] font-bold justify-end relative shrink-0 text-[20px] tracking-[-0.4px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[normal] text-[16px]">{title}</p>
      </div>
      <div className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-end relative shrink-0 text-[16px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
        <p className="leading-[1.35] text-[12px]">{description}</p>
      </div>
    </div>
  );
}

function NavigationButton({ direction, onClick, disabled }: { direction: 'back' | 'forward'; onClick: () => void; disabled?: boolean }) {
  const isForward = direction === 'forward';
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative shrink-0 size-[34px] ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${isForward ? 'flex-none rotate-[180deg] scale-y-[-100%]' : ''}`}
      data-name={`arrow_${direction}_button`}
    >
      <div className="absolute inset-[-29.412%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 54">
          <g filter={`url(#filter0_d_176_${isForward ? '467' : '464'})`}>
            <rect fill="var(--fill-0, white)" height="34" rx="4" width="34" x="10" y="10" />
            <path d={svgPaths.p2fd99400} fill="var(--fill-0, #787878)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="54" id={`filter0_d_176_${isForward ? '467' : '464'}`} width="54" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="erode" radius="2" result={`effect1_dropShadow_176_${isForward ? '467' : '464'}`} />
              <feOffset />
              <feGaussianBlur stdDeviation="6" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result={`effect1_dropShadow_176_${isForward ? '467' : '464'}`} />
              <feBlend in="SourceGraphic" in2={`effect1_dropShadow_176_${isForward ? '467' : '464'}`} mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </button>
  );
}

function PageIndicator({ isActive }: { isActive: boolean }) {
  if (isActive) {
    return (
      <div className="relative shrink-0 size-[6px]" data-name="Page Indicator Active">
        <div className="absolute bg-[#140B42] inset-0 rounded-[360px]" data-name="Rectangle" />
      </div>
    );
  }
  
  return (
    <div className="backdrop-blur-[25px] backdrop-filter relative shrink-0 size-[6px]" data-name="Page Indicator Inactive">
      <div className="absolute bg-[rgba(0,0,0,0.3)] inset-0 rounded-[360px]" data-name="Rectangle" />
    </div>
  );
}

function PageIndicators({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Page Indicator" style={{ width: `${totalSteps * 6 + (totalSteps - 1) * 8}px` }}>
      {Array.from({ length: totalSteps }, (_, i) => (
        <PageIndicator key={i} isActive={i === currentStep} />
      ))}
    </div>
  );
}

export function SimpleModal({ isOpen, onClose, title = "Help Tutorial", children }: SimpleModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  
  if (!isOpen) {
    return null;
  }

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentStep(prev => Math.min(tutorialSteps.length - 1, prev + 1));
  };

  const currentTutorialStep = tutorialSteps[currentStep];

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4" 
      style={{ zIndex: 99999 }} 
      data-name="Tutorial Modal"
      onClick={onClose}
    >
      <div 
        className="bg-white relative rounded-[8px] w-full max-w-sm h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div aria-hidden="true" className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-col h-full">
          {/* Header - Fixed */}
          <div className="bg-white shrink-0 px-4 pt-4 pb-2" data-name="Table Title Huge">
            <div className="flex items-center justify-between w-full">
              <TableHeader onClose={onClose} />
              <CloseButton onClose={onClose} />
            </div>
          </div>
          
          {/* Carousel Content - Flexible */}
          <div className="flex-1 flex flex-col px-4 pb-4 overflow-hidden">
            {/* Image Container - 78% of modal */}
            <div className="flex-[78] min-h-0">
              <StepImage 
                src={currentTutorialStep.image} 
                alt={`${currentTutorialStep.title} illustration`}
              />
            </div>
            
            {/* Text Content */}
            <div className="flex-[15] flex flex-col justify-center py-2">
              <StepContent 
                title={currentTutorialStep.title}
                description={currentTutorialStep.description}
              />
            </div>
            
            {/* Navigation - Fixed at bottom */}
            <div className="shrink-0 flex items-center justify-between w-full pt-2">
              <NavigationButton 
                direction="back" 
                onClick={handlePrevious}
                disabled={currentStep === 0}
              />
              <PageIndicators 
                currentStep={currentStep} 
                totalSteps={tutorialSteps.length}
              />
              <div className="flex items-center justify-center">
                <NavigationButton 
                  direction="forward" 
                  onClick={handleNext}
                  disabled={currentStep === tutorialSteps.length - 1}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}