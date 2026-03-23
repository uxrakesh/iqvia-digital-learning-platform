import svgPaths from "./svg-w299u8ofxr";
import imgDoctor from "figma:asset/af4cef760bdfb5cff25f2c41912bbaa8cf7a0bc9.png";

function Frame1417() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[148px]">
      <p className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[normal] relative shrink-0 text-[#2e2e2e] text-[16px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        James Carter
      </p>
    </div>
  );
}

function Frame1531() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <div className="relative shrink-0 size-[40px]" data-name="DOCTOR">
        <img alt="" className="block max-w-none size-full" height="40" src={imgDoctor} width="40" />
      </div>
      <Frame1417 />
    </div>
  );
}

function ComponentsProfileDetailChips() {
  return (
    <div className="bg-[#eaeaf2] box-border content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[4px] shrink-0" data-name="Components / Profile Detail chips">
      <p className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[normal] relative shrink-0 text-[#2b2b80] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        View Profile
      </p>
    </div>
  );
}

function Components() {
  return (
    <div className="box-border content-stretch flex gap-px h-full items-center justify-center px-0 py-[3px] relative shrink-0" data-name="Components">
      <ComponentsProfileDetailChips />
    </div>
  );
}

function Frame1532() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center justify-between min-h-px min-w-px relative shrink-0">
      <Frame1531 />
      <Components />
    </div>
  );
}

function Frame1530() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1532 />
      </div>
    </div>
  );
}

function Frame1406() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-start opacity-30 px-0 py-[8px] relative shrink-0 w-full" data-name="Components / divider">
      <Frame1406 />
    </div>
  );
}

function ComponentsProfileDetailChips1() {
  return (
    <div className="bg-gray-100 box-border content-stretch flex gap-[4px] items-center justify-center px-[12px] py-[4px] relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <div className="h-[11.25px] relative shrink-0 w-[10.125px]" data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 12">
          <path d={svgPaths.p2f1aa810} fill="var(--fill-0, #262626)" id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24" />
        </svg>
      </div>
      <p className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[normal] relative shrink-0 text-[#303030] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Event Date
      </p>
    </div>
  );
}

function Frame1624() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-0 py-[2px] relative shrink-0">
      <p className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#303030] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        10/17/2025
      </p>
    </div>
  );
}

function ComponentsProfileDetailChips2() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center pb-[2px] pt-[4px] px-[8px] relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <Frame1624 />
    </div>
  );
}

function Frame1622() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start justify-center relative shrink-0 w-full">
      <ComponentsProfileDetailChips1 />
      <ComponentsProfileDetailChips2 />
    </div>
  );
}

function School24DpE3E3E3Fill0Wght400Grad0Opsz241() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="school_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="school_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24 1">
          <path d={svgPaths.pb029f00} fill="var(--fill-0, #303030)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips3() {
  return (
    <div className="bg-gray-100 box-border content-stretch flex gap-[4px] items-center justify-center px-[12px] py-[4px] relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <School24DpE3E3E3Fill0Wght400Grad0Opsz241 />
      <p className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[normal] relative shrink-0 text-[#303030] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Institute Details
      </p>
    </div>
  );
}

function ComponentsProfileDetailChips4() {
  return (
    <div className="box-border content-stretch flex gap-[4px] items-center pb-[2px] pt-[4px] px-[10px] relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <p className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#303030] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Barone.
      </p>
    </div>
  );
}

function Components1() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0" data-name="Components">
      <ComponentsProfileDetailChips3 />
      <ComponentsProfileDetailChips4 />
    </div>
  );
}

function CategorySearch24DpE3E3E3Fill0Wght400Grad0Opsz241() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="category_search_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="category_search_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24 1">
          <path d={svgPaths.p3bf8f400} fill="var(--fill-0, #2A2A2A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips5() {
  return (
    <div className="bg-gray-100 box-border content-stretch flex gap-[2px] items-center px-[12px] py-[4px] relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <CategorySearch24DpE3E3E3Fill0Wght400Grad0Opsz241 />
      <p className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[normal] relative shrink-0 text-[#303030] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Product
      </p>
    </div>
  );
}

function ComponentsProfileDetailChips6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <p className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#303030] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Arcos
      </p>
    </div>
  );
}

function Frame1544() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[12px] py-[4px] relative shrink-0">
      <ComponentsProfileDetailChips6 />
    </div>
  );
}

function Components2() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0" data-name="Components">
      <ComponentsProfileDetailChips5 />
      <Frame1544 />
    </div>
  );
}

function Surgical24DpE3E3E3Fill0Wght400Grad0Opsz241() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="surgical_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="surgical_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24 1">
          <path d={svgPaths.p369a2800} fill="var(--fill-0, #303030)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips7() {
  return (
    <div className="bg-gray-100 box-border content-stretch flex gap-[4px] items-center justify-center px-[12px] py-[4px] relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <Surgical24DpE3E3E3Fill0Wght400Grad0Opsz241 />
      <p className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[normal] overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Approach
      </p>
    </div>
  );
}

function ComponentsProfileDetailChips8() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[normal] overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-nowrap w-[159px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="[white-space-collapse:collapse] mb-0 overflow-ellipsis overflow-hidden">Anterior Supine</p>
        <p className="[white-space-collapse:collapse] overflow-ellipsis overflow-hidden">&nbsp;</p>
      </div>
    </div>
  );
}

function Frame1545() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[10px] py-[4px] relative w-full">
          <ComponentsProfileDetailChips8 />
        </div>
      </div>
    </div>
  );
}

function Components3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Components">
      <ComponentsProfileDetailChips7 />
      <Frame1545 />
    </div>
  );
}

function Frame1559() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[10px] grow items-start min-h-px min-w-px relative shrink-0">
      <Components3 />
    </div>
  );
}

function ComponentProfileCardChipsContent() {
  return (
    <div className="content-start flex flex-wrap gap-[10px] items-start relative shrink-0 w-full" data-name="Component / ProfileCard / Chips Content">
      <Frame1559 />
    </div>
  );
}

function Frame1558() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame1622 />
      <Components1 />
      <Components2 />
      <ComponentProfileCardChipsContent />
    </div>
  );
}

function Components4() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative self-stretch shrink-0 w-[179px]" data-name="Components">
      <Frame1558 />
    </div>
  );
}

function IconFolderKey() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="icon/folder-key">
          <path d={svgPaths.p1046ba80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d={svgPaths.p9c4b500} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d={svgPaths.p11a19c00} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d={svgPaths.pc9d9c80} id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips9() {
  return (
    <div className="bg-gray-100 box-border content-stretch flex gap-[4px] items-center justify-center px-[12px] py-[4px] relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <IconFolderKey />
      <p className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[normal] relative shrink-0 text-[#303030] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Credentials Required
      </p>
    </div>
  );
}

function ComponentsProfileDetailChips10() {
  return (
    <div className="box-border content-stretch flex gap-[20px] items-center justify-center pb-[2px] pt-[4px] px-[10px] relative rounded-[12px] shrink-0" data-name="Components / Profile Detail chips">
      <ol className="[white-space-collapse:collapse] block font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] list-decimal relative shrink-0 text-[#303030] text-[12px] text-nowrap" start="1" style={{ fontVariationSettings: "'wdth' 100" }}>
        <li className="ms-[18px]">
          <span className="leading-[27px]">Sample Document</span>
        </li>
      </ol>
    </div>
  );
}

function Frame1623() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-[10px] pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips9 />
      <ComponentsProfileDetailChips10 />
    </div>
  );
}

function Components5() {
  return (
    <div className="content-stretch flex flex-col gap-px items-end justify-end relative shrink-0 w-full" data-name="Components">
      <Frame1623 />
    </div>
  );
}

function Frame1477() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="h-[12.5px] relative shrink-0 w-[10px]" data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 13">
          <path d={svgPaths.p39774380} fill="var(--fill-0, white)" id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24" />
        </svg>
      </div>
      <p className="font-['Noto_Sans:Bold',_sans-serif] font-bold leading-[normal] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Accept
      </p>
    </div>
  );
}

function ComponentsBtnButton() {
  return (
    <div className="bg-[#2b2b80] box-border content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[4px] shrink-0" data-name="Components / Btn / Button">
      <Frame1477 />
    </div>
  );
}

function Frame1483() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-end opacity-0 px-0 py-[10px] relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton />
    </div>
  );
}

function Frame1560() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-end justify-end relative shrink-0 w-full">
      <Frame1483 />
    </div>
  );
}

function Components6() {
  return (
    <div className="content-stretch flex flex-col items-start justify-between relative self-stretch shrink-0" data-name="Components">
      <Components5 />
      <Frame1560 />
    </div>
  );
}

function Frame1561() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Components4 />
      <Components6 />
    </div>
  );
}

function Frame1562() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[10px] grow items-start min-h-px min-w-px relative shrink-0">
      <Frame1561 />
    </div>
  );
}

function ComponentProfileCardChipsContent1() {
  return (
    <div className="box-border content-start flex flex-wrap gap-[10px] items-start mb-[-32px] relative shrink-0 w-full" data-name="Component / ProfileCard / Chips Content">
      <Frame1562 />
    </div>
  );
}

function Frame1563() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start min-h-px min-w-px pb-[32px] pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent1 />
    </div>
  );
}

function ComponentProfileCardChipsContent2() {
  return (
    <div className="basis-0 content-start flex flex-wrap gap-[10px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Component / ProfileCard / Chips Content">
      <Frame1563 />
    </div>
  );
}

function Frame1547() {
  return (
    <div className="content-start flex flex-wrap gap-[10px] items-start relative shrink-0 w-full">
      <ComponentProfileCardChipsContent2 />
    </div>
  );
}

function Frame1600() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame1530 />
      <ComponentsDivider />
      <Frame1547 />
    </div>
  );
}

function Frame1557() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <Frame1600 />
    </div>
  );
}

export default function ProfileCards() {
  return (
    <div className="bg-white relative rounded-[4px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.13)] size-full" data-name="Profile cards">
      <div className="flex flex-col items-center max-w-inherit min-w-inherit size-full">
        <div className="box-border content-stretch flex flex-col items-center max-w-inherit min-w-inherit overflow-clip px-[12px] py-[8px] relative size-full">
          <Frame1557 />
        </div>
      </div>
    </div>
  );
}