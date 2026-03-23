import svgPaths from "./svg-xyajfa315j";
import imgDoctor from "figma:asset/83dd89e2bb4f460b0a74e450252a099e47047034.png";
import imgEllipse33 from "figma:asset/54aeaa2cb084e2a3016b26832d9a48d736267745.png";
import imgEllipse34 from "figma:asset/638c73b97f1e711bbaafb0aa76396e492fe8877b.png";
import imgEllipse35 from "figma:asset/6b5bcd6249b856dc96f8715572aeaa0085f7a5b7.png";
import imgEllipse36 from "figma:asset/f2018a110bcd378cf0af26535044e308bc28eefe.png";
import imgEllipse37 from "figma:asset/7d61685bca163abf8a0f073d899fec965c028bc8.png";
import imgEllipse38 from "figma:asset/da23ba2b03697ef0376c56f60167c52aac66972b.png";
import imgEllipse39 from "figma:asset/e060c877554adbe12d06b8878ea2f63e136718f1.png";
import imgEllipse40 from "figma:asset/3ea491eb2a386bd0ef67e995721690adb7d66dcb.png";

function Logo() {
  return (
    <div className="h-5 relative shrink-0 w-[254px]" data-name="Logo">
      <div
        className="absolute bottom-0 left-[-0.394%] right-[92.52%] top-0"
        data-name="Path 582"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 20 20"
        >
          <path
            clipRule="evenodd"
            d={svgPaths.p6cbd500}
            fill="var(--fill-0, #3B78C4)"
            fillRule="evenodd"
            id="Path 582"
          />
        </svg>
      </div>
      <div
        className="absolute bottom-[15%] left-[46.063%] right-[53.937%] top-[15%]"
        data-name="Path 619"
      >
        <div className="absolute bottom-0 left-[-0.5px] right-[-0.5px] top-0">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 2 14"
          >
            <path d="M1 0V14" id="Path 619" stroke="var(--stroke-0, #707070)" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[15%] font-['Noto_Sans:Medium',_sans-serif] leading-[0] left-[48.819%] not-italic right-[-8.268%] text-[#303030] text-[12px] text-left top-[15%]">
        <p className="block leading-[14px]">S2S</p>
      </div>
      <div
        className="absolute bottom-[26.179%] left-[9.185%] right-[57.01%] top-[30%]"
        data-name="Path 581"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 86 9"
        >
          <path
            d={svgPaths.p366de080}
            fill="var(--fill-0, #474C55)"
            id="Path 581"
            opacity="0.8"
          />
        </svg>
      </div>
    </div>
  );
}

function Navbar() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow h-full min-h-px min-w-px relative shrink-0"
      data-name="Navbar"
    >
      <div className="absolute border-[#cacaca] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row items-start justify-between px-[21px] py-3.5 relative size-full">
          <Logo />
          <div className="flex items-center justify-center max-w-6 relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <div
                className="relative size-6"
                data-name="account_circle_24dp_E8EAED_FILL1_wght400_GRAD0_opsz24"
              >
                <svg
                  className="block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d={svgPaths.p2e73780}
                    fill="var(--fill-0, #3B78C3)"
                    id="account_circle_24dp_E8EAED_FILL1_wght400_GRAD0_opsz24"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComponentsNavbar() {
  return (
    <div
      className="box-border content-stretch flex flex-row h-[52px] items-start justify-start p-0 shrink-0 sticky top-0 w-[430px]"
      data-name="Components / Navbar"
    >
      <Navbar />
    </div>
  );
}

function Group() {
  return (
    <div
      className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative"
      data-name="Group"
    >
      <div className="[grid-area:1_/_1] font-['Noto_Sans:Bold',_sans-serif] ml-0 mt-0 not-italic relative text-[#eaeaf2] text-[14px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Existing Requests
        </p>
      </div>
    </div>
  );
}

function Group1311() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative">
      <Group />
    </div>
  );
}

function Group172() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative">
      <Group1311 />
    </div>
  );
}

function Component13654() {
  return (
    <div
      className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative"
      data-name="Component 136 – 54"
    >
      <Group172 />
    </div>
  );
}

function Enabled() {
  return (
    <div
      className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative"
      data-name="Enabled"
    >
      <Component13654 />
    </div>
  );
}

function Group177() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Enabled />
    </div>
  );
}

function Frame1310() {
  return (
    <div className="bg-[#2b2b80] box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-[10px] relative rounded shrink-0">
      <Group177 />
    </div>
  );
}

function Frame1621() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <div className="flex flex-col font-['Noto_Sans:Bold',_sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[16px] text-center text-nowrap">
        <p className="block leading-[12px] whitespace-pre">New Request</p>
      </div>
      <Frame1310 />
    </div>
  );
}

function Component1411() {
  return (
    <div
      className="basis-0 grow min-h-px min-w-px relative rounded-lg shrink-0"
      data-name="Component 141 – 1"
    >
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-[11px] pt-1.5 px-2.5 relative w-full">
          <Frame1621 />
        </div>
      </div>
    </div>
  );
}

function Frame1619() {
  return (
    <div className="box-border content-stretch flex flex-row items-center justify-between p-0 relative shrink-0 w-full">
      <Component1411 />
    </div>
  );
}

function Frame1406() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-neutral-200 border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function Frame1620() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <Frame1619 />
      <Frame1406 />
      <div className="absolute h-0 left-0 top-14 w-32">
        <div className="absolute bottom-[-1px] left-0 right-0 top-[-1px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 128 2"
          >
            <path
              d="M0 1H128"
              id="Vector 13"
              stroke="var(--stroke-0, #2B2B80)"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame1618() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between px-0 py-2.5 relative shrink-0 w-full">
      <Frame1620 />
    </div>
  );
}

function IconSearch() {
  return (
    <div className="relative shrink-0 size-[19px]" data-name="icon/search">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 32 32"
      >
        <g id="icon/search" opacity="0">
          <path
            d={svgPaths.pf762400}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d={svgPaths.p127d83e0}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function Group509() {
  return (
    <div className="h-[3px] relative shrink-0 w-[6.333px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 7 3"
      >
        <g id="Group 509">
          <path
            d="M0 0L3.16667 3L6.33333 0H0Z"
            fill="var(--fill-0, #898989)"
            id="â³Color"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame1529() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end p-0 relative shrink-0">
      <IconSearch />
      <Group509 />
    </div>
  );
}

function Frame510() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[14px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Filter Host Surgeon
        </p>
      </div>
      <Frame1529 />
    </div>
  );
}

function Frame1521() {
  return (
    <div className="bg-[#f6f6f6] relative rounded shrink-0 w-full">
      <div className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-between px-4 py-2.5 relative w-full">
          <Frame510 />
        </div>
      </div>
    </div>
  );
}

function IconHelpCircle() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/help-circle">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g clipPath="url(#clip0_26_3141)" id="icon/help-circle">
          <path
            d={svgPaths.p1d11280}
            id="Vector"
            stroke="var(--stroke-0, #2B2B80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.3"
          />
          <path
            d={svgPaths.p82b0180}
            id="Vector_2"
            stroke="var(--stroke-0, #2B2B80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.3"
          />
          <path
            d="M6.5 9.20833H6.50542"
            id="Vector_3"
            stroke="var(--stroke-0, #2B2B80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.3"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3141">
            <rect fill="white" height="13" width="13" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame1612() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded shrink-0">
      <div className="absolute border border-[#2b2b80] border-solid inset-0 pointer-events-none rounded" />
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[1.831] whitespace-pre">Need Help</p>
      </div>
      <IconHelpCircle />
    </div>
  );
}

function Frame1430() {
  return (
    <div className="box-border content-stretch flex flex-row items-center justify-between max-h-[50px] p-0 relative shrink-0 w-full">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[14px] text-left text-nowrap">
        <p className="block leading-[1.831] whitespace-pre">
          Search Available Surgeons
        </p>
      </div>
      <Frame1612 />
    </div>
  );
}

function Frame1535() {
  return (
    <div className="bg-[#f6f6f6] relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start px-4 py-2.5 relative w-full">
          <Frame1430 />
        </div>
      </div>
    </div>
  );
}

function Components() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 shrink-0 sticky top-0 w-full"
      data-name="Components"
    >
      <Frame1521 />
      <Frame1535 />
    </div>
  );
}

function Components1() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 shrink-0 sticky top-0 w-full"
      data-name="Components"
    >
      <Frame1618 />
      <Components />
    </div>
  );
}

function Frame1417() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#2e2e2e] text-[16px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Harrison Bosco
        </p>
      </div>
      <div className="font-['Noto_Sans:Medium',_sans-serif] relative shrink-0 text-[#505050] text-[12px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Sports Medicine
        </p>
      </div>
    </div>
  );
}

function Frame1531() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10" data-name="DOCTOR">
        <img
          className="block max-w-none size-full"
          height="40"
          src={imgDoctor}
          width="40"
        />
      </div>
      <Frame1417 />
    </div>
  );
}

function ComponentsProfileDetailChips() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">View Profile</p>
      </div>
    </div>
  );
}

function Components2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-px h-full items-center justify-center px-0 py-[3px] relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips />
    </div>
  );
}

function Frame1532() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1531 />
      <Components2 />
    </div>
  );
}

function Frame1530() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1532 />
      </div>
    </div>
  );
}

function Frame1407() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1407 />
    </div>
  );
}

function ComponentsProfileDetailChips1() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.25px] relative shrink-0 w-[10.125px]"
        data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 11 12"
        >
          <path
            d={svgPaths.p2f1aa810}
            fill="var(--fill-0, #262626)"
            id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Event Date</p>
      </div>
    </div>
  );
}

function Frame1624() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-0 py-0.5 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">24/05/2025</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <Frame1624 />
    </div>
  );
}

function Frame1622() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-start justify-center p-0 relative shrink-0 w-full">
      <ComponentsProfileDetailChips1 />
      <ComponentsProfileDetailChips2 />
    </div>
  );
}

function ComponentsProfileDetailChips3() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.826px] relative shrink-0 w-[11.235px]"
        data-name="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 12"
        >
          <path
            d={svgPaths.p3f79a0f0}
            fill="var(--fill-0, #262626)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Institution Name
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips4() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Binford.</p>
      </div>
    </div>
  );
}

function Components3() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips3 />
      <ComponentsProfileDetailChips4 />
    </div>
  );
}

function IconMapPin() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf6ce00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p2d617c80}
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips5() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-0.5 items-center justify-start px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">City</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips6() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">3605 Parker Rd.</p>
      </div>
    </div>
  );
}

function Frame1544() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-3 py-1 relative shrink-0">
      <ComponentsProfileDetailChips6 />
    </div>
  );
}

function Components4() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips5 />
      <Frame1544 />
    </div>
  );
}

function IconMap() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_26_3122)" id="icon/map">
          <path
            d={svgPaths.p290f3a00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 1.5V9"
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M7.5 3V10.5"
            id="Vector_3"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3122">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips7() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMap />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          State
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips8() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Cincinnati (OH)
        </p>
      </div>
    </div>
  );
}

function Frame1545() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-1 relative w-full">
          <ComponentsProfileDetailChips8 />
        </div>
      </div>
    </div>
  );
}

function Components5() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <ComponentsProfileDetailChips7 />
      <Frame1545 />
    </div>
  );
}

function Frame1559() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Components5 />
    </div>
  );
}

function ComponentProfileCardChipsContent() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1559 />
    </div>
  );
}

function Frame1558() {
  return (
    <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1622 />
      <Components3 />
      <Components4 />
      <ComponentProfileCardChipsContent />
    </div>
  );
}

function Components6() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative self-stretch shrink-0 w-[179px]"
      data-name="Components"
    >
      <Frame1558 />
    </div>
  );
}

function IconFolderKey() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="icon/folder-key">
          <path
            d={svgPaths.p1046ba80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p9c4b500}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p11a19c00}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.pc9d9c80}
            id="Vector_4"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips9() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconFolderKey />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Credentials Required
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips10() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-5 items-center justify-center pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <ol className="list-decimal" start="1">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 1</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 2</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 3</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Frame1623() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-2.5 pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips9 />
      <ComponentsProfileDetailChips10 />
    </div>
  );
}

function Components7() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-end justify-end p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <Frame1623 />
    </div>
  );
}

function Frame1477() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div
        className="h-[12.5px] relative shrink-0 w-[10px]"
        data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 13"
        >
          <path
            d={svgPaths.p39774380}
            fill="var(--fill-0, white)"
            id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Accept</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1477 />
    </div>
  );
}

function Frame1483() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end px-0 py-2.5 relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton />
    </div>
  );
}

function Frame1560() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1483 />
    </div>
  );
}

function Components8() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-between p-0 relative self-stretch shrink-0"
      data-name="Components"
    >
      <Components7 />
      <Frame1560 />
    </div>
  );
}

function Frame1561() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Components6 />
      <Components8 />
    </div>
  );
}

function Frame1562() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1561 />
    </div>
  );
}

function ComponentProfileCardChipsContent1() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start mb-[-32px] p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1562 />
    </div>
  );
}

function Frame1563() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px pb-8 pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent1 />
    </div>
  );
}

function ComponentProfileCardChipsContent2() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1563 />
    </div>
  );
}

function Frame1548() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <ComponentProfileCardChipsContent2 />
    </div>
  );
}

function ComponentProfileCardChipsContent3() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1548 />
    </div>
  );
}

function Frame1600() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1530 />
      <ComponentsDivider />
      <ComponentProfileCardChipsContent3 />
    </div>
  );
}

function Frame1557() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1600 />
    </div>
  );
}

function ProfileCards() {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shadow-[0px_0px_10px_0px_rgba(0,0,0,0.13)] shrink-0 w-full"
      data-name="Profile cards"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit px-3 py-2 relative w-full">
          <Frame1557 />
        </div>
      </div>
    </div>
  );
}

function Frame1418() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-center leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030] text-[14px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Ronald Richards
        </p>
      </div>
      <div className="font-['Noto_Sans:Medium',_sans-serif] relative shrink-0 text-[#505050] text-[12px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Sports Medicine
        </p>
      </div>
    </div>
  );
}

function Frame1534() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          src={imgEllipse33}
          width="40"
        />
      </div>
      <Frame1418 />
    </div>
  );
}

function ComponentsProfileDetailChips11() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">View Profile</p>
      </div>
    </div>
  );
}

function Components9() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-px h-full items-start justify-start px-0 py-[3px] relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips11 />
    </div>
  );
}

function Frame1537() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1534 />
      <Components9 />
    </div>
  );
}

function Frame1538() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1537 />
      </div>
    </div>
  );
}

function Frame1408() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider1() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1408 />
    </div>
  );
}

function ComponentsProfileDetailChips12() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.25px] relative shrink-0 w-[10.125px]"
        data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 11 12"
        >
          <path
            d={svgPaths.p2f1aa810}
            fill="var(--fill-0, #262626)"
            id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Event Date</p>
      </div>
    </div>
  );
}

function Frame1625() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-0 py-0.5 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">24/05/2025</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips13() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <Frame1625 />
    </div>
  );
}

function Frame1626() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-start justify-center p-0 relative shrink-0 w-full">
      <ComponentsProfileDetailChips12 />
      <ComponentsProfileDetailChips13 />
    </div>
  );
}

function ComponentsProfileDetailChips14() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.826px] relative shrink-0 w-[11.235px]"
        data-name="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 12"
        >
          <path
            d={svgPaths.p3f79a0f0}
            fill="var(--fill-0, #262626)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Institution Name
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips15() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Barone.</p>
      </div>
    </div>
  );
}

function Components10() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips14 />
      <ComponentsProfileDetailChips15 />
    </div>
  );
}

function IconMapPin1() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf6ce00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p2d617c80}
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips16() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-0.5 items-center justify-start px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin1 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">City</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips17() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">3605 Parker Rd.</p>
      </div>
    </div>
  );
}

function Frame1546() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-3 py-1 relative shrink-0">
      <ComponentsProfileDetailChips17 />
    </div>
  );
}

function Components11() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips16 />
      <Frame1546 />
    </div>
  );
}

function IconMap1() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_26_3122)" id="icon/map">
          <path
            d={svgPaths.p290f3a00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 1.5V9"
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M7.5 3V10.5"
            id="Vector_3"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3122">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips18() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMap1 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          State
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips19() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Cincinnati (OH)
        </p>
      </div>
    </div>
  );
}

function Frame1549() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-1 relative w-full">
          <ComponentsProfileDetailChips19 />
        </div>
      </div>
    </div>
  );
}

function Components12() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <ComponentsProfileDetailChips18 />
      <Frame1549 />
    </div>
  );
}

function Frame1564() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Components12 />
    </div>
  );
}

function ComponentProfileCardChipsContent4() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1564 />
    </div>
  );
}

function Frame1565() {
  return (
    <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1626 />
      <Components10 />
      <Components11 />
      <ComponentProfileCardChipsContent4 />
    </div>
  );
}

function Components13() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative self-stretch shrink-0 w-[179px]"
      data-name="Components"
    >
      <Frame1565 />
    </div>
  );
}

function IconFolderKey1() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="icon/folder-key">
          <path
            d={svgPaths.p1046ba80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p9c4b500}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p11a19c00}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.pc9d9c80}
            id="Vector_4"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips20() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconFolderKey1 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Credentials Required
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips21() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-5 items-center justify-center pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <ol className="list-decimal" start="1">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 1</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 2</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 3</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Frame1627() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-2.5 pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips20 />
      <ComponentsProfileDetailChips21 />
    </div>
  );
}

function Components14() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-end justify-end p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <Frame1627 />
    </div>
  );
}

function Frame1478() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div
        className="h-[12.5px] relative shrink-0 w-[10px]"
        data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 13"
        >
          <path
            d={svgPaths.p39774380}
            fill="var(--fill-0, white)"
            id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Accept</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton1() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1478 />
    </div>
  );
}

function Frame1484() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end px-0 py-2.5 relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton1 />
    </div>
  );
}

function Frame1566() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1484 />
    </div>
  );
}

function Components15() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-between p-0 relative self-stretch shrink-0"
      data-name="Components"
    >
      <Components14 />
      <Frame1566 />
    </div>
  );
}

function Frame1567() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Components13 />
      <Components15 />
    </div>
  );
}

function Frame1568() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1567 />
    </div>
  );
}

function ComponentProfileCardChipsContent5() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start mb-[-32px] p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1568 />
    </div>
  );
}

function Frame1569() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px pb-8 pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent5 />
    </div>
  );
}

function ComponentProfileCardChipsContent6() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1569 />
    </div>
  );
}

function Frame1547() {
  return (
    <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <ComponentProfileCardChipsContent6 />
    </div>
  );
}

function ProfileCards1() {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shrink-0 w-full"
      data-name="Profile cards"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit px-3 py-2 relative w-full">
          <Frame1538 />
          <ComponentsDivider1 />
          <Frame1547 />
        </div>
      </div>
    </div>
  );
}

function Frame1419() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-center leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030] text-[14px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Courtney Henry
        </p>
      </div>
      <div className="font-['Noto_Sans:Medium',_sans-serif] relative shrink-0 text-[#505050] text-[12px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Sports Medicine
        </p>
      </div>
    </div>
  );
}

function Frame1539() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          loading="lazy"
          src={imgEllipse34}
          width="40"
        />
      </div>
      <Frame1419 />
    </div>
  );
}

function ComponentsProfileDetailChips22() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">View Profile</p>
      </div>
    </div>
  );
}

function Components16() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-px h-full items-start justify-start px-0 py-[3px] relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips22 />
    </div>
  );
}

function Frame1540() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1539 />
      <Components16 />
    </div>
  );
}

function Frame1541() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1540 />
      </div>
    </div>
  );
}

function Frame1409() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider2() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1409 />
    </div>
  );
}

function ComponentsProfileDetailChips23() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.25px] relative shrink-0 w-[10.125px]"
        data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 11 12"
        >
          <path
            d={svgPaths.p2f1aa810}
            fill="var(--fill-0, #262626)"
            id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Event Date</p>
      </div>
    </div>
  );
}

function Frame1628() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-0 py-0.5 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">24/05/2025</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips24() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <Frame1628 />
    </div>
  );
}

function Frame1629() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-start justify-center p-0 relative shrink-0 w-full">
      <ComponentsProfileDetailChips23 />
      <ComponentsProfileDetailChips24 />
    </div>
  );
}

function ComponentsProfileDetailChips25() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.826px] relative shrink-0 w-[11.235px]"
        data-name="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 12"
        >
          <path
            d={svgPaths.p3f79a0f0}
            fill="var(--fill-0, #262626)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Institution Name
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips26() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components17() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips25 />
      <ComponentsProfileDetailChips26 />
    </div>
  );
}

function IconMapPin2() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf6ce00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p2d617c80}
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips27() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-0.5 items-center justify-start px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin2 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">City</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips28() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">3605 Parker Rd.</p>
      </div>
    </div>
  );
}

function Frame1550() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-3 py-1 relative shrink-0">
      <ComponentsProfileDetailChips28 />
    </div>
  );
}

function Components18() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips27 />
      <Frame1550 />
    </div>
  );
}

function IconMap2() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_26_3122)" id="icon/map">
          <path
            d={svgPaths.p290f3a00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 1.5V9"
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M7.5 3V10.5"
            id="Vector_3"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3122">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips29() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMap2 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          State
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips30() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Cincinnati (OH)
        </p>
      </div>
    </div>
  );
}

function Frame1551() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-1 relative w-full">
          <ComponentsProfileDetailChips30 />
        </div>
      </div>
    </div>
  );
}

function Components19() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <ComponentsProfileDetailChips29 />
      <Frame1551 />
    </div>
  );
}

function Frame1570() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Components19 />
    </div>
  );
}

function ComponentProfileCardChipsContent7() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1570 />
    </div>
  );
}

function Frame1571() {
  return (
    <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1629 />
      <Components17 />
      <Components18 />
      <ComponentProfileCardChipsContent7 />
    </div>
  );
}

function Components20() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative self-stretch shrink-0 w-[179px]"
      data-name="Components"
    >
      <Frame1571 />
    </div>
  );
}

function IconFolderKey2() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="icon/folder-key">
          <path
            d={svgPaths.p1046ba80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p9c4b500}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p11a19c00}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.pc9d9c80}
            id="Vector_4"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips31() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconFolderKey2 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Credentials Required
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips32() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-5 items-center justify-center pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <ol className="list-decimal" start="1">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 1</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 2</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 3</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Frame1630() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-2.5 pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips31 />
      <ComponentsProfileDetailChips32 />
    </div>
  );
}

function Components21() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-end justify-end p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <Frame1630 />
    </div>
  );
}

function Frame1479() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div
        className="h-[12.5px] relative shrink-0 w-[10px]"
        data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 13"
        >
          <path
            d={svgPaths.p39774380}
            fill="var(--fill-0, white)"
            id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Accept</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton2() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1479 />
    </div>
  );
}

function Frame1485() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end px-0 py-2.5 relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton2 />
    </div>
  );
}

function Frame1572() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1485 />
    </div>
  );
}

function Components22() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-between p-0 relative self-stretch shrink-0"
      data-name="Components"
    >
      <Components21 />
      <Frame1572 />
    </div>
  );
}

function Frame1573() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Components20 />
      <Components22 />
    </div>
  );
}

function Frame1574() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1573 />
    </div>
  );
}

function ComponentProfileCardChipsContent8() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start mb-[-32px] p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1574 />
    </div>
  );
}

function Frame1575() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px pb-8 pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent8 />
    </div>
  );
}

function ComponentProfileCardChipsContent9() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1575 />
    </div>
  );
}

function Frame1552() {
  return (
    <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <ComponentProfileCardChipsContent9 />
    </div>
  );
}

function ProfileCards2() {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shrink-0 w-full"
      data-name="Profile cards"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit px-3 py-2 relative w-full">
          <Frame1541 />
          <ComponentsDivider2 />
          <Frame1552 />
        </div>
      </div>
    </div>
  );
}

function Frame1420() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-center leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030] text-[14px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Leslie Alexander
        </p>
      </div>
      <div className="font-['Noto_Sans:Medium',_sans-serif] relative shrink-0 text-[#505050] text-[12px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Sports Medicine
        </p>
      </div>
    </div>
  );
}

function Frame1542() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          loading="lazy"
          src={imgEllipse35}
          width="40"
        />
      </div>
      <Frame1420 />
    </div>
  );
}

function ComponentsProfileDetailChips33() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">View Profile</p>
      </div>
    </div>
  );
}

function Components23() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-px h-full items-start justify-start px-0 py-[3px] relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips33 />
    </div>
  );
}

function Frame1543() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1542 />
      <Components23 />
    </div>
  );
}

function Frame1553() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1543 />
      </div>
    </div>
  );
}

function Frame1410() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider3() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1410 />
    </div>
  );
}

function ComponentsProfileDetailChips34() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.25px] relative shrink-0 w-[10.125px]"
        data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 11 12"
        >
          <path
            d={svgPaths.p2f1aa810}
            fill="var(--fill-0, #262626)"
            id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Event Date</p>
      </div>
    </div>
  );
}

function Frame1631() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-0 py-0.5 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">24/05/2025</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips35() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <Frame1631 />
    </div>
  );
}

function Frame1632() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-start justify-center p-0 relative shrink-0 w-full">
      <ComponentsProfileDetailChips34 />
      <ComponentsProfileDetailChips35 />
    </div>
  );
}

function ComponentsProfileDetailChips36() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.826px] relative shrink-0 w-[11.235px]"
        data-name="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 12"
        >
          <path
            d={svgPaths.p3f79a0f0}
            fill="var(--fill-0, #262626)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Institution Name
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips37() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components24() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips36 />
      <ComponentsProfileDetailChips37 />
    </div>
  );
}

function IconMapPin3() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf6ce00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p2d617c80}
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips38() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-0.5 items-center justify-start px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin3 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">City</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips39() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">3605 Parker Rd.</p>
      </div>
    </div>
  );
}

function Frame1554() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-3 py-1 relative shrink-0">
      <ComponentsProfileDetailChips39 />
    </div>
  );
}

function Components25() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips38 />
      <Frame1554 />
    </div>
  );
}

function IconMap3() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_26_3122)" id="icon/map">
          <path
            d={svgPaths.p290f3a00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 1.5V9"
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M7.5 3V10.5"
            id="Vector_3"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3122">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips40() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMap3 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          State
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips41() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Cincinnati (OH)
        </p>
      </div>
    </div>
  );
}

function Frame1555() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-1 relative w-full">
          <ComponentsProfileDetailChips41 />
        </div>
      </div>
    </div>
  );
}

function Components26() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <ComponentsProfileDetailChips40 />
      <Frame1555 />
    </div>
  );
}

function Frame1576() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Components26 />
    </div>
  );
}

function ComponentProfileCardChipsContent10() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1576 />
    </div>
  );
}

function Frame1577() {
  return (
    <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1632 />
      <Components24 />
      <Components25 />
      <ComponentProfileCardChipsContent10 />
    </div>
  );
}

function Components27() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative self-stretch shrink-0 w-[179px]"
      data-name="Components"
    >
      <Frame1577 />
    </div>
  );
}

function IconFolderKey3() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="icon/folder-key">
          <path
            d={svgPaths.p1046ba80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p9c4b500}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p11a19c00}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.pc9d9c80}
            id="Vector_4"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips42() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconFolderKey3 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Credentials Required
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips43() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-5 items-center justify-center pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <ol className="list-decimal" start="1">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 1</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 2</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 3</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Frame1633() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-2.5 pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips42 />
      <ComponentsProfileDetailChips43 />
    </div>
  );
}

function Components28() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-end justify-end p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <Frame1633 />
    </div>
  );
}

function Frame1480() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div
        className="h-[12.5px] relative shrink-0 w-[10px]"
        data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 13"
        >
          <path
            d={svgPaths.p39774380}
            fill="var(--fill-0, white)"
            id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Accept</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton3() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1480 />
    </div>
  );
}

function Frame1486() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end px-0 py-2.5 relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton3 />
    </div>
  );
}

function Frame1578() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1486 />
    </div>
  );
}

function Components29() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-between p-0 relative self-stretch shrink-0"
      data-name="Components"
    >
      <Components28 />
      <Frame1578 />
    </div>
  );
}

function Frame1579() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Components27 />
      <Components29 />
    </div>
  );
}

function Frame1580() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1579 />
    </div>
  );
}

function ComponentProfileCardChipsContent11() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start mb-[-32px] p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1580 />
    </div>
  );
}

function Frame1581() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px pb-8 pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent11 />
    </div>
  );
}

function ComponentProfileCardChipsContent12() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1581 />
    </div>
  );
}

function Frame1556() {
  return (
    <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <ComponentProfileCardChipsContent12 />
    </div>
  );
}

function ProfileCards3() {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shrink-0 w-full"
      data-name="Profile cards"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit px-3 py-2 relative w-full">
          <Frame1553 />
          <ComponentsDivider3 />
          <Frame1556 />
        </div>
      </div>
    </div>
  );
}

function Frame1421() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-center leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030] text-[14px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Robert Fox
        </p>
      </div>
      <div className="font-['Noto_Sans:Medium',_sans-serif] relative shrink-0 text-[#505050] text-[12px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Sports Medicine
        </p>
      </div>
    </div>
  );
}

function Frame1582() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          loading="lazy"
          src={imgEllipse36}
          width="40"
        />
      </div>
      <Frame1421 />
    </div>
  );
}

function ComponentsProfileDetailChips44() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">View Profile</p>
      </div>
    </div>
  );
}

function Components30() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-px h-full items-start justify-start px-0 py-[3px] relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips44 />
    </div>
  );
}

function Frame1583() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1582 />
      <Components30 />
    </div>
  );
}

function Frame1584() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1583 />
      </div>
    </div>
  );
}

function Frame1411() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider4() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1411 />
    </div>
  );
}

function ComponentsProfileDetailChips45() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.25px] relative shrink-0 w-[10.125px]"
        data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 11 12"
        >
          <path
            d={svgPaths.p2f1aa810}
            fill="var(--fill-0, #262626)"
            id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Event Date</p>
      </div>
    </div>
  );
}

function Frame1634() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-0 py-0.5 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">24/05/2025</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips46() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <Frame1634 />
    </div>
  );
}

function Frame1635() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-start justify-center p-0 relative shrink-0 w-full">
      <ComponentsProfileDetailChips45 />
      <ComponentsProfileDetailChips46 />
    </div>
  );
}

function ComponentsProfileDetailChips47() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.826px] relative shrink-0 w-[11.235px]"
        data-name="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 12"
        >
          <path
            d={svgPaths.p3f79a0f0}
            fill="var(--fill-0, #262626)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Institution Name
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips48() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components31() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips47 />
      <ComponentsProfileDetailChips48 />
    </div>
  );
}

function IconMapPin4() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf6ce00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p2d617c80}
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips49() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-0.5 items-center justify-start px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin4 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">City</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips50() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">3605 Parker Rd.</p>
      </div>
    </div>
  );
}

function Frame1585() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-3 py-1 relative shrink-0">
      <ComponentsProfileDetailChips50 />
    </div>
  );
}

function Components32() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips49 />
      <Frame1585 />
    </div>
  );
}

function IconMap4() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_26_3122)" id="icon/map">
          <path
            d={svgPaths.p290f3a00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 1.5V9"
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M7.5 3V10.5"
            id="Vector_3"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3122">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips51() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMap4 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          State
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips52() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Cincinnati (OH)
        </p>
      </div>
    </div>
  );
}

function Frame1586() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-1 relative w-full">
          <ComponentsProfileDetailChips52 />
        </div>
      </div>
    </div>
  );
}

function Components33() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <ComponentsProfileDetailChips51 />
      <Frame1586 />
    </div>
  );
}

function Frame1587() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Components33 />
    </div>
  );
}

function ComponentProfileCardChipsContent13() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1587 />
    </div>
  );
}

function Frame1588() {
  return (
    <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1635 />
      <Components31 />
      <Components32 />
      <ComponentProfileCardChipsContent13 />
    </div>
  );
}

function Components34() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative self-stretch shrink-0 w-[179px]"
      data-name="Components"
    >
      <Frame1588 />
    </div>
  );
}

function IconFolderKey4() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="icon/folder-key">
          <path
            d={svgPaths.p1046ba80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p9c4b500}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p11a19c00}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.pc9d9c80}
            id="Vector_4"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips53() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconFolderKey4 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Credentials Required
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips54() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-5 items-center justify-center pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <ol className="list-decimal" start="1">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 1</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 2</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 3</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Frame1636() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-2.5 pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips53 />
      <ComponentsProfileDetailChips54 />
    </div>
  );
}

function Components35() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-end justify-end p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <Frame1636 />
    </div>
  );
}

function Frame1481() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div
        className="h-[12.5px] relative shrink-0 w-[10px]"
        data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 13"
        >
          <path
            d={svgPaths.p39774380}
            fill="var(--fill-0, white)"
            id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Accept</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton4() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1481 />
    </div>
  );
}

function Frame1487() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end px-0 py-2.5 relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton4 />
    </div>
  );
}

function Frame1589() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1487 />
    </div>
  );
}

function Components36() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-between p-0 relative self-stretch shrink-0"
      data-name="Components"
    >
      <Components35 />
      <Frame1589 />
    </div>
  );
}

function Frame1590() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Components34 />
      <Components36 />
    </div>
  );
}

function Frame1591() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1590 />
    </div>
  );
}

function ComponentProfileCardChipsContent14() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start mb-[-32px] p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1591 />
    </div>
  );
}

function Frame1592() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px pb-8 pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent14 />
    </div>
  );
}

function ComponentProfileCardChipsContent15() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1592 />
    </div>
  );
}

function Frame1593() {
  return (
    <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <ComponentProfileCardChipsContent15 />
    </div>
  );
}

function ProfileCards4() {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shrink-0 w-full"
      data-name="Profile cards"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit px-3 py-2 relative w-full">
          <Frame1584 />
          <ComponentsDivider4 />
          <Frame1593 />
        </div>
      </div>
    </div>
  );
}

function Frame1422() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-center leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030] text-[14px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Eleanor Pena
        </p>
      </div>
      <div className="font-['Noto_Sans:Medium',_sans-serif] relative shrink-0 text-[#505050] text-[12px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Sports Medicine
        </p>
      </div>
    </div>
  );
}

function Frame1594() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          loading="lazy"
          src={imgEllipse37}
          width="40"
        />
      </div>
      <Frame1422 />
    </div>
  );
}

function ComponentsProfileDetailChips55() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">View Profile</p>
      </div>
    </div>
  );
}

function Components37() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-px h-full items-start justify-start px-0 py-[3px] relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips55 />
    </div>
  );
}

function Frame1595() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1594 />
      <Components37 />
    </div>
  );
}

function Frame1596() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1595 />
      </div>
    </div>
  );
}

function Frame1412() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider5() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1412 />
    </div>
  );
}

function ComponentsProfileDetailChips56() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.25px] relative shrink-0 w-[10.125px]"
        data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 11 12"
        >
          <path
            d={svgPaths.p2f1aa810}
            fill="var(--fill-0, #262626)"
            id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Event Date</p>
      </div>
    </div>
  );
}

function Frame1637() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-0 py-0.5 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">24/05/2025</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips57() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <Frame1637 />
    </div>
  );
}

function Frame1638() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-start justify-center p-0 relative shrink-0 w-full">
      <ComponentsProfileDetailChips56 />
      <ComponentsProfileDetailChips57 />
    </div>
  );
}

function ComponentsProfileDetailChips58() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.826px] relative shrink-0 w-[11.235px]"
        data-name="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 12"
        >
          <path
            d={svgPaths.p3f79a0f0}
            fill="var(--fill-0, #262626)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Institution Name
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips59() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components38() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips58 />
      <ComponentsProfileDetailChips59 />
    </div>
  );
}

function IconMapPin5() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf6ce00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p2d617c80}
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips60() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-0.5 items-center justify-start px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin5 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">City</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips61() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">3605 Parker Rd.</p>
      </div>
    </div>
  );
}

function Frame1597() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-3 py-1 relative shrink-0">
      <ComponentsProfileDetailChips61 />
    </div>
  );
}

function Components39() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips60 />
      <Frame1597 />
    </div>
  );
}

function IconMap5() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_26_3122)" id="icon/map">
          <path
            d={svgPaths.p290f3a00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 1.5V9"
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M7.5 3V10.5"
            id="Vector_3"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3122">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips62() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMap5 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          State
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips63() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Cincinnati (OH)
        </p>
      </div>
    </div>
  );
}

function Frame1598() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-1 relative w-full">
          <ComponentsProfileDetailChips63 />
        </div>
      </div>
    </div>
  );
}

function Components40() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <ComponentsProfileDetailChips62 />
      <Frame1598 />
    </div>
  );
}

function Frame1599() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Components40 />
    </div>
  );
}

function ComponentProfileCardChipsContent16() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1599 />
    </div>
  );
}

function Frame1602() {
  return (
    <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1638 />
      <Components38 />
      <Components39 />
      <ComponentProfileCardChipsContent16 />
    </div>
  );
}

function Components41() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative self-stretch shrink-0 w-[179px]"
      data-name="Components"
    >
      <Frame1602 />
    </div>
  );
}

function IconFolderKey5() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="icon/folder-key">
          <path
            d={svgPaths.p1046ba80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p9c4b500}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p11a19c00}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.pc9d9c80}
            id="Vector_4"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips64() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconFolderKey5 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Credentials Required
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips65() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-5 items-center justify-center pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <ol className="list-decimal" start="1">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 1</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 2</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 3</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Frame1639() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-2.5 pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips64 />
      <ComponentsProfileDetailChips65 />
    </div>
  );
}

function Components42() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-end justify-end p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <Frame1639 />
    </div>
  );
}

function Frame1482() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div
        className="h-[12.5px] relative shrink-0 w-[10px]"
        data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 13"
        >
          <path
            d={svgPaths.p39774380}
            fill="var(--fill-0, white)"
            id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Accept</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton5() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1482 />
    </div>
  );
}

function Frame1488() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end px-0 py-2.5 relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton5 />
    </div>
  );
}

function Frame1603() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1488 />
    </div>
  );
}

function Components43() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-between p-0 relative self-stretch shrink-0"
      data-name="Components"
    >
      <Components42 />
      <Frame1603 />
    </div>
  );
}

function Frame1604() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Components41 />
      <Components43 />
    </div>
  );
}

function Frame1605() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1604 />
    </div>
  );
}

function ComponentProfileCardChipsContent17() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start mb-[-32px] p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1605 />
    </div>
  );
}

function Frame1606() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px pb-8 pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent17 />
    </div>
  );
}

function ComponentProfileCardChipsContent18() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1606 />
    </div>
  );
}

function Frame1607() {
  return (
    <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <ComponentProfileCardChipsContent18 />
    </div>
  );
}

function ProfileCards5() {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shrink-0 w-full"
      data-name="Profile cards"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit px-3 py-2 relative w-full">
          <Frame1596 />
          <ComponentsDivider5 />
          <Frame1607 />
        </div>
      </div>
    </div>
  );
}

function Frame1423() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-center leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030] text-[14px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Floyd Miles
        </p>
      </div>
      <div className="font-['Noto_Sans:Medium',_sans-serif] relative shrink-0 text-[#505050] text-[12px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Sports Medicine
        </p>
      </div>
    </div>
  );
}

function Frame1608() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          loading="lazy"
          src={imgEllipse38}
          width="40"
        />
      </div>
      <Frame1423 />
    </div>
  );
}

function ComponentsProfileDetailChips66() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">View Profile</p>
      </div>
    </div>
  );
}

function Components44() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-px h-full items-start justify-start px-0 py-[3px] relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips66 />
    </div>
  );
}

function Frame1609() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1608 />
      <Components44 />
    </div>
  );
}

function Frame1610() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1609 />
      </div>
    </div>
  );
}

function Frame1413() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider6() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1413 />
    </div>
  );
}

function ComponentsProfileDetailChips67() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.25px] relative shrink-0 w-[10.125px]"
        data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 11 12"
        >
          <path
            d={svgPaths.p2f1aa810}
            fill="var(--fill-0, #262626)"
            id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Event Date</p>
      </div>
    </div>
  );
}

function Frame1640() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-0 py-0.5 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">24/05/2025</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips68() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <Frame1640 />
    </div>
  );
}

function Frame1641() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-start justify-center p-0 relative shrink-0 w-full">
      <ComponentsProfileDetailChips67 />
      <ComponentsProfileDetailChips68 />
    </div>
  );
}

function ComponentsProfileDetailChips69() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.826px] relative shrink-0 w-[11.235px]"
        data-name="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 12"
        >
          <path
            d={svgPaths.p3f79a0f0}
            fill="var(--fill-0, #262626)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Institution Name
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips70() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components45() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips69 />
      <ComponentsProfileDetailChips70 />
    </div>
  );
}

function IconMapPin6() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf6ce00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p2d617c80}
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips71() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-0.5 items-center justify-start px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin6 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">City</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips72() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">3605 Parker Rd.</p>
      </div>
    </div>
  );
}

function Frame1611() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-3 py-1 relative shrink-0">
      <ComponentsProfileDetailChips72 />
    </div>
  );
}

function Components46() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips71 />
      <Frame1611 />
    </div>
  );
}

function IconMap6() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_26_3122)" id="icon/map">
          <path
            d={svgPaths.p290f3a00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 1.5V9"
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M7.5 3V10.5"
            id="Vector_3"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3122">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips73() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMap6 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          State
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips74() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Cincinnati (OH)
        </p>
      </div>
    </div>
  );
}

function Frame1613() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-1 relative w-full">
          <ComponentsProfileDetailChips74 />
        </div>
      </div>
    </div>
  );
}

function Components47() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <ComponentsProfileDetailChips73 />
      <Frame1613 />
    </div>
  );
}

function Frame1614() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Components47 />
    </div>
  );
}

function ComponentProfileCardChipsContent19() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1614 />
    </div>
  );
}

function Frame1615() {
  return (
    <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1641 />
      <Components45 />
      <Components46 />
      <ComponentProfileCardChipsContent19 />
    </div>
  );
}

function Components48() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative self-stretch shrink-0 w-[179px]"
      data-name="Components"
    >
      <Frame1615 />
    </div>
  );
}

function IconFolderKey6() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="icon/folder-key">
          <path
            d={svgPaths.p1046ba80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p9c4b500}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p11a19c00}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.pc9d9c80}
            id="Vector_4"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips75() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconFolderKey6 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Credentials Required
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips76() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-5 items-center justify-center pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <ol className="list-decimal" start="1">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 1</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 2</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 3</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Frame1642() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-2.5 pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips75 />
      <ComponentsProfileDetailChips76 />
    </div>
  );
}

function Components49() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-end justify-end p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <Frame1642 />
    </div>
  );
}

function Frame1489() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div
        className="h-[12.5px] relative shrink-0 w-[10px]"
        data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 13"
        >
          <path
            d={svgPaths.p39774380}
            fill="var(--fill-0, white)"
            id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Accept</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton6() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1489 />
    </div>
  );
}

function Frame1490() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end px-0 py-2.5 relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton6 />
    </div>
  );
}

function Frame1616() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1490 />
    </div>
  );
}

function Components50() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-between p-0 relative self-stretch shrink-0"
      data-name="Components"
    >
      <Components49 />
      <Frame1616 />
    </div>
  );
}

function Frame1617() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Components48 />
      <Components50 />
    </div>
  );
}

function Frame1643() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1617 />
    </div>
  );
}

function ComponentProfileCardChipsContent20() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start mb-[-32px] p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1643 />
    </div>
  );
}

function Frame1644() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px pb-8 pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent20 />
    </div>
  );
}

function ComponentProfileCardChipsContent21() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1644 />
    </div>
  );
}

function Frame1645() {
  return (
    <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <ComponentProfileCardChipsContent21 />
    </div>
  );
}

function ProfileCards6() {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shrink-0 w-full"
      data-name="Profile cards"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit px-3 py-2 relative w-full">
          <Frame1610 />
          <ComponentsDivider6 />
          <Frame1645 />
        </div>
      </div>
    </div>
  );
}

function Frame1424() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-center leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030] text-[14px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Kathryn Murphy
        </p>
      </div>
      <div className="font-['Noto_Sans:Medium',_sans-serif] relative shrink-0 text-[#505050] text-[12px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Sports Medicine
        </p>
      </div>
    </div>
  );
}

function Frame1646() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          loading="lazy"
          src={imgEllipse39}
          width="40"
        />
      </div>
      <Frame1424 />
    </div>
  );
}

function ComponentsProfileDetailChips77() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">View Profile</p>
      </div>
    </div>
  );
}

function Components51() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-px h-full items-start justify-start px-0 py-[3px] relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips77 />
    </div>
  );
}

function Frame1647() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1646 />
      <Components51 />
    </div>
  );
}

function Frame1648() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1647 />
      </div>
    </div>
  );
}

function Frame1414() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider7() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1414 />
    </div>
  );
}

function ComponentsProfileDetailChips78() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.25px] relative shrink-0 w-[10.125px]"
        data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 11 12"
        >
          <path
            d={svgPaths.p2f1aa810}
            fill="var(--fill-0, #262626)"
            id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Event Date</p>
      </div>
    </div>
  );
}

function Frame1649() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-0 py-0.5 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">24/05/2025</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips79() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <Frame1649 />
    </div>
  );
}

function Frame1650() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-start justify-center p-0 relative shrink-0 w-full">
      <ComponentsProfileDetailChips78 />
      <ComponentsProfileDetailChips79 />
    </div>
  );
}

function ComponentsProfileDetailChips80() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.826px] relative shrink-0 w-[11.235px]"
        data-name="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 12"
        >
          <path
            d={svgPaths.p3f79a0f0}
            fill="var(--fill-0, #262626)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Institution Name
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips81() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components52() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips80 />
      <ComponentsProfileDetailChips81 />
    </div>
  );
}

function IconMapPin7() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf6ce00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p2d617c80}
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips82() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-0.5 items-center justify-start px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin7 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">City</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips83() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">3605 Parker Rd.</p>
      </div>
    </div>
  );
}

function Frame1651() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-3 py-1 relative shrink-0">
      <ComponentsProfileDetailChips83 />
    </div>
  );
}

function Components53() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips82 />
      <Frame1651 />
    </div>
  );
}

function IconMap7() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_26_3122)" id="icon/map">
          <path
            d={svgPaths.p290f3a00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 1.5V9"
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M7.5 3V10.5"
            id="Vector_3"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3122">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips84() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMap7 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          State
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips85() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Cincinnati (OH)
        </p>
      </div>
    </div>
  );
}

function Frame1652() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-1 relative w-full">
          <ComponentsProfileDetailChips85 />
        </div>
      </div>
    </div>
  );
}

function Components54() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <ComponentsProfileDetailChips84 />
      <Frame1652 />
    </div>
  );
}

function Frame1653() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Components54 />
    </div>
  );
}

function ComponentProfileCardChipsContent22() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1653 />
    </div>
  );
}

function Frame1654() {
  return (
    <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1650 />
      <Components52 />
      <Components53 />
      <ComponentProfileCardChipsContent22 />
    </div>
  );
}

function Components55() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative self-stretch shrink-0 w-[179px]"
      data-name="Components"
    >
      <Frame1654 />
    </div>
  );
}

function IconFolderKey7() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="icon/folder-key">
          <path
            d={svgPaths.p1046ba80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p9c4b500}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p11a19c00}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.pc9d9c80}
            id="Vector_4"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips86() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconFolderKey7 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Credentials Required
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips87() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-5 items-center justify-center pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <ol className="list-decimal" start="1">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 1</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 2</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 3</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Frame1655() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-2.5 pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips86 />
      <ComponentsProfileDetailChips87 />
    </div>
  );
}

function Components56() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-end justify-end p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <Frame1655 />
    </div>
  );
}

function Frame1491() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div
        className="h-[12.5px] relative shrink-0 w-[10px]"
        data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 13"
        >
          <path
            d={svgPaths.p39774380}
            fill="var(--fill-0, white)"
            id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Accept</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton7() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1491 />
    </div>
  );
}

function Frame1492() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end px-0 py-2.5 relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton7 />
    </div>
  );
}

function Frame1656() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1492 />
    </div>
  );
}

function Components57() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-between p-0 relative self-stretch shrink-0"
      data-name="Components"
    >
      <Components56 />
      <Frame1656 />
    </div>
  );
}

function Frame1657() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Components55 />
      <Components57 />
    </div>
  );
}

function Frame1658() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1657 />
    </div>
  );
}

function ComponentProfileCardChipsContent23() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start mb-[-32px] p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1658 />
    </div>
  );
}

function Frame1659() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px pb-8 pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent23 />
    </div>
  );
}

function ComponentProfileCardChipsContent24() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1659 />
    </div>
  );
}

function Frame1660() {
  return (
    <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <ComponentProfileCardChipsContent24 />
    </div>
  );
}

function ProfileCards7() {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shrink-0 w-full"
      data-name="Profile cards"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit px-3 py-2 relative w-full">
          <Frame1648 />
          <ComponentsDivider7 />
          <Frame1660 />
        </div>
      </div>
    </div>
  );
}

function Frame1425() {
  return (
    <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-center leading-[0] not-italic p-0 relative shrink-0 text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030] text-[14px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Marvin McKinney
        </p>
      </div>
      <div className="font-['Noto_Sans:Medium',_sans-serif] relative shrink-0 text-[#505050] text-[12px]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Sports Medicine
        </p>
      </div>
    </div>
  );
}

function Frame1661() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          loading="lazy"
          src={imgEllipse40}
          width="40"
        />
      </div>
      <Frame1425 />
    </div>
  );
}

function ComponentsProfileDetailChips88() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center p-[8px] relative rounded shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">View Profile</p>
      </div>
    </div>
  );
}

function Components58() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-px h-full items-start justify-start px-0 py-[3px] relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips88 />
    </div>
  );
}

function Frame1662() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1661 />
      <Components58 />
    </div>
  );
}

function Frame1663() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame1662 />
      </div>
    </div>
  );
}

function Frame1415() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border-[#aaaaaa] border-[0.8px] border-solid inset-[-0.4px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider8() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1415 />
    </div>
  );
}

function ComponentsProfileDetailChips89() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.25px] relative shrink-0 w-[10.125px]"
        data-name="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 11 12"
        >
          <path
            d={svgPaths.p2f1aa810}
            fill="var(--fill-0, #262626)"
            id="event_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Event Date</p>
      </div>
    </div>
  );
}

function Frame1664() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-0 py-0.5 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">24/05/2025</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips90() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <Frame1664 />
    </div>
  );
}

function Frame1665() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-start justify-center p-0 relative shrink-0 w-full">
      <ComponentsProfileDetailChips89 />
      <ComponentsProfileDetailChips90 />
    </div>
  );
}

function ComponentsProfileDetailChips91() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[11.826px] relative shrink-0 w-[11.235px]"
        data-name="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 12"
        >
          <path
            d={svgPaths.p3f79a0f0}
            fill="var(--fill-0, #262626)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Institution Name
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips92() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components59() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips91 />
      <ComponentsProfileDetailChips92 />
    </div>
  );
}

function IconMapPin8() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf6ce00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p2d617c80}
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips93() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-0.5 items-center justify-start px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin8 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">City</p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips94() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">3605 Parker Rd.</p>
      </div>
    </div>
  );
}

function Frame1666() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-3 py-1 relative shrink-0">
      <ComponentsProfileDetailChips94 />
    </div>
  );
}

function Components60() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips93 />
      <Frame1666 />
    </div>
  );
}

function IconMap8() {
  return (
    <div className="relative shrink-0 size-3" data-name="icon/map">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g clipPath="url(#clip0_26_3122)" id="icon/map">
          <path
            d={svgPaths.p290f3a00}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M4.5 1.5V9"
            id="Vector_2"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M7.5 3V10.5"
            id="Vector_3"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3122">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips95() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMap8 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          State
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips96() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Cincinnati (OH)
        </p>
      </div>
    </div>
  );
}

function Frame1667() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-1 relative w-full">
          <ComponentsProfileDetailChips96 />
        </div>
      </div>
    </div>
  );
}

function Components61() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <ComponentsProfileDetailChips95 />
      <Frame1667 />
    </div>
  );
}

function Frame1668() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Components61 />
    </div>
  );
}

function ComponentProfileCardChipsContent25() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1668 />
    </div>
  );
}

function Frame1669() {
  return (
    <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1665 />
      <Components59 />
      <Components60 />
      <ComponentProfileCardChipsContent25 />
    </div>
  );
}

function Components62() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative self-stretch shrink-0 w-[179px]"
      data-name="Components"
    >
      <Frame1669 />
    </div>
  );
}

function IconFolderKey8() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="icon/folder-key">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 13"
      >
        <g id="icon/folder-key">
          <path
            d={svgPaths.p1046ba80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p9c4b500}
            id="Vector_2"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p11a19c00}
            id="Vector_3"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.pc9d9c80}
            id="Vector_4"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

function ComponentsProfileDetailChips97() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-3 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconFolderKey8 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Credentials Required
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips98() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-5 items-center justify-center pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <ol className="list-decimal" start="1">
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 1</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 2</span>
          </li>
          <li className="mb-0 ms-[18px]">
            <span className="leading-[27px]">Sample Document 3</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Frame1670() {
  return (
    <div className="box-border content-stretch flex flex-col gap-px items-end justify-end pb-2.5 pt-0 px-0 relative shrink-0">
      <ComponentsProfileDetailChips97 />
      <ComponentsProfileDetailChips98 />
    </div>
  );
}

function Components63() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-end justify-end p-0 relative shrink-0 w-full"
      data-name="Components"
    >
      <Frame1670 />
    </div>
  );
}

function Frame1493() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div
        className="h-[12.5px] relative shrink-0 w-[10px]"
        data-name="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 13"
        >
          <path
            d={svgPaths.p39774380}
            fill="var(--fill-0, white)"
            id="upload_file_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Accept</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton8() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1493 />
    </div>
  );
}

function Frame1494() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-end px-0 py-2.5 relative shrink-0 w-[170.001px]">
      <ComponentsBtnButton8 />
    </div>
  );
}

function Frame1671() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1494 />
    </div>
  );
}

function Components64() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-between p-0 relative self-stretch shrink-0"
      data-name="Components"
    >
      <Components63 />
      <Frame1671 />
    </div>
  );
}

function Frame1672() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Components62 />
      <Components64 />
    </div>
  );
}

function Frame1673() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1672 />
    </div>
  );
}

function ComponentProfileCardChipsContent26() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start mb-[-32px] p-0 relative shrink-0 w-full"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1673 />
    </div>
  );
}

function Frame1674() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px pb-8 pt-0 px-0 relative shrink-0">
      <ComponentProfileCardChipsContent26 />
    </div>
  );
}

function ComponentProfileCardChipsContent27() {
  return (
    <div
      className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="Component / ProfileCard / Chips Content"
    >
      <Frame1674 />
    </div>
  );
}

function Frame1675() {
  return (
    <div className="[flex-flow:wrap] box-border content-start flex gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <ComponentProfileCardChipsContent27 />
    </div>
  );
}

function ProfileCards8() {
  return (
    <div
      className="bg-[#ffffff] max-w-[460px] min-w-[338px] relative rounded shrink-0 w-full"
      data-name="Profile cards"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit px-3 py-2 relative w-full">
          <Frame1663 />
          <ComponentsDivider8 />
          <Frame1675 />
        </div>
      </div>
    </div>
  );
}

function Frame1533() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2 grow h-full items-start justify-start min-h-px min-w-px overflow-x-clip overflow-y-auto p-0 relative shrink-0">
      <ProfileCards />
      <ProfileCards1 />
      <ProfileCards2 />
      <ProfileCards3 />
      <ProfileCards4 />
      <ProfileCards5 />
      <ProfileCards6 />
      <ProfileCards7 />
      <ProfileCards8 />
    </div>
  );
}

function Frame1536() {
  return (
    <div className="basis-0 bg-[#f6f6f6] grow min-h-px min-w-px relative rounded shrink-0 w-full">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start pb-0 pt-4 px-4 relative size-full">
          <Frame1533 />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_20px_0px_inset_rgba(0,0,0,0)]" />
    </div>
  );
}

function Components65() {
  return (
    <div
      className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full"
      data-name="Components"
    >
      <div className="overflow-x-clip overflow-y-auto relative size-full">
        <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start pb-4 pt-0 px-4 relative size-full">
          <Components1 />
          <Frame1536 />
        </div>
      </div>
    </div>
  );
}

function IconXCircle() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="icon/x-circle">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 15 15"
      >
        <g clipPath="url(#clip0_26_3113)" id="icon/x-circle">
          <path
            d={svgPaths.p185087f0}
            id="Vector"
            stroke="var(--stroke-0, #2B2B80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
          <path
            d="M9.375 5.625L5.625 9.375"
            id="Vector_2"
            stroke="var(--stroke-0, #2B2B80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
          <path
            d="M5.625 5.625L9.375 9.375"
            id="Vector_3"
            stroke="var(--stroke-0, #2B2B80)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </g>
        <defs>
          <clipPath id="clip0_26_3113">
            <rect fill="white" height="15" width="15" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame1495() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <IconXCircle />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Reject All</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton9() {
  return (
    <div
      className="bg-[#eaeaf2] box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-[9px] relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1495 />
    </div>
  );
}

function Frame1601() {
  return (
    <div className="bg-[#ffffff] relative shadow-[0px_-1px_11.2px_0px_rgba(0,0,0,0.13)] shrink-0 w-full">
      <div className="flex flex-col items-end justify-end relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-end justify-end px-[30px] py-[13px] relative w-full">
          <ComponentsBtnButton9 />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div
      className="h-6 pointer-events-auto shadow-[0px_-1px_1.2px_0px_rgba(0,0,0,0.25)] sticky top-0 w-[370px]"
      data-name="Container"
    />
  );
}

function Container1() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0 w-full"
      data-name="Container"
    >
      <ComponentsNavbar />
      <Components65 />
      <Frame1601 />
      <div className="absolute bottom-0 left-0 pointer-events-none">
        <Container />
      </div>
    </div>
  );
}

export default function RequestorSearchResultHostSurgeonList() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-col items-center justify-start p-0 relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] size-full"
      data-name="Requestor - Search result Host Surgeon List"
    >
      <Container1 />
    </div>
  );
}