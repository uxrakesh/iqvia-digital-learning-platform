import svgPaths from "./svg-y79erb7e7c";
import imgEllipse33 from "figma:asset/4740bd71f901a88c2c95c716e1bc0d47030c82a6.png";
import imgEllipse34 from "figma:asset/7e108ab29701090b650b3dc65abe541e28e9c153.png";
import imgEllipse35 from "figma:asset/ff51ddd93fbdd5831f3fed2bfe040f68cfdcf2ef.png";
import imgEllipse36 from "figma:asset/b32f9127eba375e5b52bebf58c9d12936d274b40.png";
import imgEllipse37 from "figma:asset/2fa659b4af3f7f5dcade17ce38471b1f87145b5f.png";
import imgEllipse38 from "figma:asset/fe4ba404ad99dd682e2214803f27f4808a1fce44.png";
import imgEllipse39 from "figma:asset/55c314dd09ba11c8a4497dff87497f6914476850.png";
import imgEllipse40 from "figma:asset/369417be530ccbe8df54c5bf0971f3872e9a3ccb.png";
import imgEllipse41 from "figma:asset/ac24f546910c8e2148c0c911eb3264472a38ba55.png";
import imgEllipse42 from "figma:asset/43b437fd861bb141346e290ade3b33228bb69468.png";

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
        <p className="block leading-[normal] whitespace-pre">Request New</p>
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
        <p className="block leading-[12px] whitespace-pre">Existing</p>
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
      <div className="absolute h-0 left-0 top-14 w-[84px]">
        <div className="absolute bottom-[-1px] left-0 right-0 top-[-1px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 84 2"
          >
            <path
              d="M0 1H84"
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
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row items-start justify-between px-4 py-2.5 relative w-full">
          <Frame1620 />
        </div>
      </div>
    </div>
  );
}

function Icons() {
  return (
    <div className="h-[12px] relative shrink-0 w-[11.4px]" data-name="icons">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icons">
          <path
            d="M3 5L6.16667 8L9.33333 5H3Z"
            fill="var(--fill-0, #898989)"
            id="â³Color"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame1322() {
  return (
    <div className="relative rounded-[3px] shrink-0 w-full">
      <div className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-between pl-2.5 pr-3.5 py-2.5 relative w-full">
          <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[14px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">{`Approved & Travel Booked `}</p>
          </div>
          <Icons />
        </div>
      </div>
    </div>
  );
}

function Frame1324() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-1 grow items-start justify-start max-w-[420px] min-h-px min-w-40 p-0 relative shrink-0">
      <Frame1322 />
    </div>
  );
}

function Frame1440() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-5 items-center justify-start px-4 py-0 relative w-full">
          <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#535353] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Select Type</p>
          </div>
          <Frame1324 />
        </div>
      </div>
    </div>
  );
}

function Components() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-col gap-4 items-start justify-start pb-3.5 pt-0 px-0 shrink-0 sticky top-0 w-full"
      data-name="Components"
    >
      <Frame1440 />
    </div>
  );
}

function Components1() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 shrink-0 sticky top-0 w-full"
      data-name="Components"
    >
      <Components />
    </div>
  );
}

function Components2() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 shrink-0 sticky top-0 w-full"
      data-name="Components"
    >
      <Frame1618 />
      <Components1 />
    </div>
  );
}

function Frame1486() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0 w-full">
      <ComponentsNavbar />
      <Components2 />
    </div>
  );
}

function Frame1444() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start px-0 py-1 relative shrink-0 w-full">
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[14px] text-center text-nowrap">
        <p className="block leading-[12px] whitespace-pre">Approved Requests</p>
      </div>
    </div>
  );
}

function Frame1445() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-center p-0 relative shrink-0 w-full">
      <Frame1444 />
    </div>
  );
}

function Frame1456() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1445 />
    </div>
  );
}

function Frame1430() {
  return (
    <div className="absolute bottom-[93.599%] left-0 right-0 top-0">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row items-start justify-between p-[16px] relative size-full">
          <Frame1456 />
        </div>
      </div>
    </div>
  );
}

function Component144() {
  return (
    <div
      className="h-[54px] relative shrink-0 w-[370px]"
      data-name="Component 144"
    >
      <Frame1430 />
    </div>
  );
}

function Icons1() {
  return (
    <div className="h-[12px] relative shrink-0 w-[11.4px]" data-name="icons">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="icons">
          <path
            d={svgPaths.p8d981f0}
            fill="var(--fill-0, #898989)"
            id="search_FILL0_wght400_GRAD0_opsz48"
            stroke="var(--stroke-0, #898989)"
            strokeWidth="0.5"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame1323() {
  return (
    <div className="relative rounded-[3px] shrink-0 w-full">
      <div className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-between pl-2.5 pr-3.5 py-2.5 relative w-full">
          <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#c1c1c1] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Search</p>
          </div>
          <Icons1 />
        </div>
      </div>
    </div>
  );
}

function Frame1325() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-col gap-1 items-start justify-start min-w-40 p-0 relative rounded shrink-0 w-full">
      <Frame1323 />
    </div>
  );
}

function Frame1460() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative rounded shrink-0 w-full">
      <Frame1325 />
    </div>
  );
}

function Frame1454() {
  return (
    <div className="h-[35px] shrink-0 sticky top-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 h-[35px] items-start justify-start px-4 py-0 relative w-full">
          <Frame1460 />
        </div>
      </div>
    </div>
  );
}

function Frame1417() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Leslie Alexander
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1586() {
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

function Frame1434() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1586 />
      <ComponentsProfileDetailChips />
    </div>
  );
}

function Frame1435() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1434 />
    </div>
  );
}

function Frame1432() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1435 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1432 />
    </div>
  );
}

function Frame1407() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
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

function ComponentsProfileDetailChips2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1581() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips1 />
      <ComponentsProfileDetailChips2 />
    </div>
  );
}

function ComponentsProfileDetailChips3() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips4() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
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

function ComponentsProfileDetailChips5() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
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
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1544() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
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

function Frame1584() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1581 />
      <Components3 />
      <Components4 />
    </div>
  );
}

function Frame1585() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1584 />
    </div>
  );
}

function Frame1582() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1585 />
    </div>
  );
}

function ComponentsProfileDetailChips7() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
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
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1545() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips8 />
        </div>
      </div>
    </div>
  );
}

function Components5() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips7 />
      <Frame1545 />
    </div>
  );
}

function IconMapPin() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips9() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips10() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1546() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips10 />
    </div>
  );
}

function Components6() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips9 />
      <Frame1546 />
    </div>
  );
}

function Frame1588() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components5 />
      <Components6 />
    </div>
  );
}

function Frame1587() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1582 />
      <Frame1588 />
    </div>
  );
}

function Frame1547() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1587 />
    </div>
  );
}

function Frame1583() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1547 />
    </div>
  );
}

function Frame1689() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1583 />
    </div>
  );
}

function Components7() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent />
          <ComponentsDivider />
          <Frame1689 />
        </div>
      </div>
    </div>
  );
}

function Frame1418() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Savannah Nguyen
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1589() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          src={imgEllipse34}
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

function Frame1436() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1589 />
      <ComponentsProfileDetailChips11 />
    </div>
  );
}

function Frame1437() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1436 />
    </div>
  );
}

function Frame1433() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1437 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent1() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1433 />
    </div>
  );
}

function Frame1408() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider1() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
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

function ComponentsProfileDetailChips13() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1590() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips12 />
      <ComponentsProfileDetailChips13 />
    </div>
  );
}

function ComponentsProfileDetailChips14() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips15() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components8() {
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

function ComponentsProfileDetailChips16() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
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
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1548() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips17 />
    </div>
  );
}

function Components9() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips16 />
      <Frame1548 />
    </div>
  );
}

function Frame1591() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1590 />
      <Components8 />
      <Components9 />
    </div>
  );
}

function Frame1592() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1591 />
    </div>
  );
}

function Frame1593() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1592 />
    </div>
  );
}

function ComponentsProfileDetailChips18() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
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
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1549() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips19 />
        </div>
      </div>
    </div>
  );
}

function Components10() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips18 />
      <Frame1549 />
    </div>
  );
}

function IconMapPin1() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips20() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin1 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips21() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1550() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips21 />
    </div>
  );
}

function Components11() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips20 />
      <Frame1550 />
    </div>
  );
}

function Frame1594() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components10 />
      <Components11 />
    </div>
  );
}

function Frame1595() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1593 />
      <Frame1594 />
    </div>
  );
}

function Frame1551() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1595 />
    </div>
  );
}

function Frame1596() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1551 />
    </div>
  );
}

function Frame1690() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1596 />
    </div>
  );
}

function Components12() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent1 />
          <ComponentsDivider1 />
          <Frame1690 />
        </div>
      </div>
    </div>
  );
}

function Frame1419() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Kathryn Murphy
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1597() {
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

function Frame1438() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1597 />
      <ComponentsProfileDetailChips22 />
    </div>
  );
}

function Frame1439() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1438 />
    </div>
  );
}

function Frame1441() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1439 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent2() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1441 />
    </div>
  );
}

function Frame1409() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider2() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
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

function ComponentsProfileDetailChips24() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1598() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips23 />
      <ComponentsProfileDetailChips24 />
    </div>
  );
}

function ComponentsProfileDetailChips25() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips26() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components13() {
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

function ComponentsProfileDetailChips27() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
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
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1552() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips28 />
    </div>
  );
}

function Components14() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips27 />
      <Frame1552 />
    </div>
  );
}

function Frame1599() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1598 />
      <Components13 />
      <Components14 />
    </div>
  );
}

function Frame1600() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1599 />
    </div>
  );
}

function Frame1601() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1600 />
    </div>
  );
}

function ComponentsProfileDetailChips29() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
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
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1553() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips30 />
        </div>
      </div>
    </div>
  );
}

function Components15() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips29 />
      <Frame1553 />
    </div>
  );
}

function IconMapPin2() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips31() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin2 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips32() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1554() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips32 />
    </div>
  );
}

function Components16() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips31 />
      <Frame1554 />
    </div>
  );
}

function Frame1602() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components15 />
      <Components16 />
    </div>
  );
}

function Frame1603() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1601 />
      <Frame1602 />
    </div>
  );
}

function Frame1555() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1603 />
    </div>
  );
}

function Frame1604() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1555 />
    </div>
  );
}

function Frame1691() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1604 />
    </div>
  );
}

function Components17() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent2 />
          <ComponentsDivider2 />
          <Frame1691 />
        </div>
      </div>
    </div>
  );
}

function Frame1420() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Kristin Watson
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1605() {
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

function Frame1442() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1605 />
      <ComponentsProfileDetailChips33 />
    </div>
  );
}

function Frame1443() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1442 />
    </div>
  );
}

function Frame1446() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1443 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent3() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1446 />
    </div>
  );
}

function Frame1410() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider3() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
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

function ComponentsProfileDetailChips35() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1606() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips34 />
      <ComponentsProfileDetailChips35 />
    </div>
  );
}

function ComponentsProfileDetailChips36() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips37() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components18() {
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

function ComponentsProfileDetailChips38() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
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
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1556() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips39 />
    </div>
  );
}

function Components19() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips38 />
      <Frame1556 />
    </div>
  );
}

function Frame1607() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1606 />
      <Components18 />
      <Components19 />
    </div>
  );
}

function Frame1608() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1607 />
    </div>
  );
}

function Frame1609() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1608 />
    </div>
  );
}

function ComponentsProfileDetailChips40() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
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
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1557() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips41 />
        </div>
      </div>
    </div>
  );
}

function Components20() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips40 />
      <Frame1557 />
    </div>
  );
}

function IconMapPin3() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips42() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin3 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips43() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1558() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips43 />
    </div>
  );
}

function Components21() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips42 />
      <Frame1558 />
    </div>
  );
}

function Frame1610() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components20 />
      <Components21 />
    </div>
  );
}

function Frame1611() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1609 />
      <Frame1610 />
    </div>
  );
}

function Frame1559() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1611 />
    </div>
  );
}

function Frame1612() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1559 />
    </div>
  );
}

function Frame1692() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1612 />
    </div>
  );
}

function Components22() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent3 />
          <ComponentsDivider3 />
          <Frame1692 />
        </div>
      </div>
    </div>
  );
}

function Frame1421() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Cody Fisher
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1613() {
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

function Frame1447() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1613 />
      <ComponentsProfileDetailChips44 />
    </div>
  );
}

function Frame1448() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1447 />
    </div>
  );
}

function Frame1449() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1448 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent4() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1449 />
    </div>
  );
}

function Frame1411() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider4() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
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

function ComponentsProfileDetailChips46() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1614() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips45 />
      <ComponentsProfileDetailChips46 />
    </div>
  );
}

function ComponentsProfileDetailChips47() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips48() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components23() {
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

function ComponentsProfileDetailChips49() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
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
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1560() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips50 />
    </div>
  );
}

function Components24() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips49 />
      <Frame1560 />
    </div>
  );
}

function Frame1615() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1614 />
      <Components23 />
      <Components24 />
    </div>
  );
}

function Frame1616() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1615 />
    </div>
  );
}

function Frame1617() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1616 />
    </div>
  );
}

function ComponentsProfileDetailChips51() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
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
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1561() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips52 />
        </div>
      </div>
    </div>
  );
}

function Components25() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips51 />
      <Frame1561 />
    </div>
  );
}

function IconMapPin4() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips53() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin4 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips54() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1562() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips54 />
    </div>
  );
}

function Components26() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips53 />
      <Frame1562 />
    </div>
  );
}

function Frame1622() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components25 />
      <Components26 />
    </div>
  );
}

function Frame1623() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1617 />
      <Frame1622 />
    </div>
  );
}

function Frame1563() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1623 />
    </div>
  );
}

function Frame1624() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1563 />
    </div>
  );
}

function Frame1693() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1624 />
    </div>
  );
}

function Components27() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent4 />
          <ComponentsDivider4 />
          <Frame1693 />
        </div>
      </div>
    </div>
  );
}

function Frame1422() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Dianne Russell
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1625() {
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

function Frame1450() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1625 />
      <ComponentsProfileDetailChips55 />
    </div>
  );
}

function Frame1451() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1450 />
    </div>
  );
}

function Frame1452() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1451 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent5() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1452 />
    </div>
  );
}

function Frame1412() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider5() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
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

function ComponentsProfileDetailChips57() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1626() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips56 />
      <ComponentsProfileDetailChips57 />
    </div>
  );
}

function ComponentsProfileDetailChips58() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips59() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components28() {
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

function ComponentsProfileDetailChips60() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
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
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1564() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips61 />
    </div>
  );
}

function Components29() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips60 />
      <Frame1564 />
    </div>
  );
}

function Frame1627() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1626 />
      <Components28 />
      <Components29 />
    </div>
  );
}

function Frame1628() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1627 />
    </div>
  );
}

function Frame1629() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1628 />
    </div>
  );
}

function ComponentsProfileDetailChips62() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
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
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1565() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips63 />
        </div>
      </div>
    </div>
  );
}

function Components30() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips62 />
      <Frame1565 />
    </div>
  );
}

function IconMapPin5() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips64() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin5 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips65() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1566() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips65 />
    </div>
  );
}

function Components31() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips64 />
      <Frame1566 />
    </div>
  );
}

function Frame1630() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components30 />
      <Components31 />
    </div>
  );
}

function Frame1631() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1629 />
      <Frame1630 />
    </div>
  );
}

function Frame1567() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1631 />
    </div>
  );
}

function Frame1632() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1567 />
    </div>
  );
}

function Frame1694() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1632 />
    </div>
  );
}

function Components32() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent5 />
          <ComponentsDivider5 />
          <Frame1694 />
        </div>
      </div>
    </div>
  );
}

function Frame1423() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Esther Howard
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1633() {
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

function Frame1453() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1633 />
      <ComponentsProfileDetailChips66 />
    </div>
  );
}

function Frame1457() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1453 />
    </div>
  );
}

function Frame1458() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1457 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent6() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1458 />
    </div>
  );
}

function Frame1413() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider6() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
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

function ComponentsProfileDetailChips68() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1634() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips67 />
      <ComponentsProfileDetailChips68 />
    </div>
  );
}

function ComponentsProfileDetailChips69() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips70() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components33() {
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

function ComponentsProfileDetailChips71() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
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
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1568() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips72 />
    </div>
  );
}

function Components34() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips71 />
      <Frame1568 />
    </div>
  );
}

function Frame1635() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1634 />
      <Components33 />
      <Components34 />
    </div>
  );
}

function Frame1636() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1635 />
    </div>
  );
}

function Frame1637() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1636 />
    </div>
  );
}

function ComponentsProfileDetailChips73() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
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
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1569() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips74 />
        </div>
      </div>
    </div>
  );
}

function Components35() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips73 />
      <Frame1569 />
    </div>
  );
}

function IconMapPin6() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips75() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin6 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips76() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1570() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips76 />
    </div>
  );
}

function Components36() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips75 />
      <Frame1570 />
    </div>
  );
}

function Frame1638() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components35 />
      <Components36 />
    </div>
  );
}

function Frame1639() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1637 />
      <Frame1638 />
    </div>
  );
}

function Frame1571() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1639 />
    </div>
  );
}

function Frame1640() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1571 />
    </div>
  );
}

function Frame1695() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1640 />
    </div>
  );
}

function Components37() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent6 />
          <ComponentsDivider6 />
          <Frame1695 />
        </div>
      </div>
    </div>
  );
}

function Frame1424() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Jerome Bell
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1641() {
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

function Frame1459() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1641 />
      <ComponentsProfileDetailChips77 />
    </div>
  );
}

function Frame1461() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1459 />
    </div>
  );
}

function Frame1463() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1461 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent7() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1463 />
    </div>
  );
}

function Frame1414() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider7() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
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

function ComponentsProfileDetailChips79() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1642() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips78 />
      <ComponentsProfileDetailChips79 />
    </div>
  );
}

function ComponentsProfileDetailChips80() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips81() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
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
      <ComponentsProfileDetailChips80 />
      <ComponentsProfileDetailChips81 />
    </div>
  );
}

function ComponentsProfileDetailChips82() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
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
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1572() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips83 />
    </div>
  );
}

function Components39() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips82 />
      <Frame1572 />
    </div>
  );
}

function Frame1643() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1642 />
      <Components38 />
      <Components39 />
    </div>
  );
}

function Frame1644() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1643 />
    </div>
  );
}

function Frame1645() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1644 />
    </div>
  );
}

function ComponentsProfileDetailChips84() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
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
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1573() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips85 />
        </div>
      </div>
    </div>
  );
}

function Components40() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips84 />
      <Frame1573 />
    </div>
  );
}

function IconMapPin7() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips86() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin7 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips87() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1574() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips87 />
    </div>
  );
}

function Components41() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips86 />
      <Frame1574 />
    </div>
  );
}

function Frame1646() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components40 />
      <Components41 />
    </div>
  );
}

function Frame1647() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1645 />
      <Frame1646 />
    </div>
  );
}

function Frame1575() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1647 />
    </div>
  );
}

function Frame1648() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1575 />
    </div>
  );
}

function Frame1696() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1648 />
    </div>
  );
}

function Components42() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent7 />
          <ComponentsDivider7 />
          <Frame1696 />
        </div>
      </div>
    </div>
  );
}

function Frame1425() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Courtney Henry
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1649() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          loading="lazy"
          src={imgEllipse41}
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

function Frame1464() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1649 />
      <ComponentsProfileDetailChips88 />
    </div>
  );
}

function Frame1465() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1464 />
    </div>
  );
}

function Frame1466() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1465 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent8() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1466 />
    </div>
  );
}

function Frame1415() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider8() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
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

function ComponentsProfileDetailChips90() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1650() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips89 />
      <ComponentsProfileDetailChips90 />
    </div>
  );
}

function ComponentsProfileDetailChips91() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips92() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components43() {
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

function ComponentsProfileDetailChips93() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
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
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1576() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips94 />
    </div>
  );
}

function Components44() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips93 />
      <Frame1576 />
    </div>
  );
}

function Frame1651() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1650 />
      <Components43 />
      <Components44 />
    </div>
  );
}

function Frame1652() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1651 />
    </div>
  );
}

function Frame1653() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1652 />
    </div>
  );
}

function ComponentsProfileDetailChips95() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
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
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1577() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips96 />
        </div>
      </div>
    </div>
  );
}

function Components45() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips95 />
      <Frame1577 />
    </div>
  );
}

function IconMapPin8() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips97() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin8 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips98() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1578() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips98 />
    </div>
  );
}

function Components46() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips97 />
      <Frame1578 />
    </div>
  );
}

function Frame1654() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components45 />
      <Components46 />
    </div>
  );
}

function Frame1655() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1653 />
      <Frame1654 />
    </div>
  );
}

function Frame1579() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1655 />
    </div>
  );
}

function Frame1656() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1579 />
    </div>
  );
}

function Frame1697() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1656 />
    </div>
  );
}

function Components47() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent8 />
          <ComponentsDivider8 />
          <Frame1697 />
        </div>
      </div>
    </div>
  );
}

function Frame1426() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[12px] text-left text-nowrap w-[148px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[#303030]">
        <p className="block leading-[normal] text-nowrap whitespace-pre">
          Ralph Edwards
        </p>
      </div>
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] relative shrink-0 text-[#505050]">
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Orthopaedic Surgeon
        </p>
      </div>
    </div>
  );
}

function Frame1657() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
      <div className="relative shrink-0 size-10">
        <img
          className="block max-w-none size-full"
          height="40"
          loading="lazy"
          src={imgEllipse42}
          width="40"
        />
      </div>
      <Frame1426 />
    </div>
  );
}

function ComponentsProfileDetailChips99() {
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

function Frame1467() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1657 />
      <ComponentsProfileDetailChips99 />
    </div>
  );
}

function Frame1468() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-between p-0 relative shrink-0 w-[374px]">
      <Frame1467 />
    </div>
  );
}

function Frame1469() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-row gap-2.5 items-center justify-start left-1/2 p-0 top-0 translate-x-[-50%]">
      <div className="flex flex-row items-center self-stretch">
        <Frame1468 />
      </div>
    </div>
  );
}

function ComponentsProfileCardTItleConent9() {
  return (
    <div
      className="h-10 relative shrink-0 w-full"
      data-name="Components / ProfileCard / TItle conent"
    >
      <Frame1469 />
    </div>
  );
}

function Frame1416() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#cacaca] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider9() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start opacity-30 px-0 py-2.5 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1416 />
    </div>
  );
}

function ComponentsProfileDetailChips100() {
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

function ComponentsProfileDetailChips101() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2.5 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">17 Sep 2025</p>
      </div>
    </div>
  );
}

function Frame1658() {
  return (
    <div className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0">
      <ComponentsProfileDetailChips100 />
      <ComponentsProfileDetailChips101 />
    </div>
  );
}

function ComponentsProfileDetailChips102() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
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
            fill="var(--fill-0, #374151)"
            id="category_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Category
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips103() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start pb-0.5 pt-1 px-2 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Knee</p>
      </div>
    </div>
  );
}

function Components48() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips102 />
      <ComponentsProfileDetailChips103 />
    </div>
  );
}

function ComponentsProfileDetailChips104() {
  return (
    <div
      className="bg-gray-100 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative w-full">
          <div
            className="h-[9.6px] relative shrink-0 w-[12px]"
            data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          >
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 12 10"
            >
              <path
                d={svgPaths.p28255980}
                fill="var(--fill-0, #374151)"
                id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
              />
            </svg>
          </div>
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Product</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips105() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Persona</p>
      </div>
    </div>
  );
}

function Frame1580() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips105 />
    </div>
  );
}

function Components49() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-px items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips104 />
      <Frame1580 />
    </div>
  );
}

function Frame1659() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1658 />
      <Components48 />
      <Components49 />
    </div>
  );
}

function Frame1660() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1659 />
    </div>
  );
}

function Frame1661() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-between p-0 relative shrink-0 w-full">
      <Frame1660 />
    </div>
  );
}

function ComponentsProfileDetailChips106() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <div
        className="h-[9.6px] relative shrink-0 w-[12px]"
        data-name="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 12 10"
        >
          <path
            d={svgPaths.p28255980}
            fill="var(--fill-0, #374151)"
            id="home_repair_service_24dp_E8EAED_FILL0_wght400_GRAD0_opsz24"
          />
        </svg>
      </div>
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Approach, Technique and Philosophies
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips107() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="basis-0 font-['Noto_Sans:SemiBold',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Robotic knee replacement
        </p>
      </div>
    </div>
  );
}

function Frame1662() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative w-full">
          <ComponentsProfileDetailChips107 />
        </div>
      </div>
    </div>
  );
}

function Components50() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-[251px]"
      data-name="Components"
    >
      <ComponentsProfileDetailChips106 />
      <Frame1662 />
    </div>
  );
}

function IconMapPin9() {
  return (
    <div className="relative shrink-0 size-2.5" data-name="icon/map-pin">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="icon/map-pin">
          <path
            d={svgPaths.p3cf0df0}
            id="Vector"
            stroke="var(--stroke-0, #303030)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d={svgPaths.p21cb9c80}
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

function ComponentsProfileDetailChips108() {
  return (
    <div
      className="bg-gray-100 box-border content-stretch flex flex-row gap-1 items-center justify-center px-2 py-1 relative rounded-xl shrink-0"
      data-name="Components / Profile Detail chips"
    >
      <IconMapPin9 />
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          Site Details
        </p>
      </div>
    </div>
  );
}

function ComponentsProfileDetailChips109() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative rounded-xl shrink-0 w-full"
      data-name="Components / Profile Detail chips"
    >
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#303030] text-[12px] text-left text-nowrap">
        <p className="[text-overflow:inherit] block leading-[normal] overflow-inherit whitespace-pre">
          8558 Green Rd.
        </p>
      </div>
    </div>
  );
}

function Frame1663() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-2.5 py-0 relative shrink-0">
      <ComponentsProfileDetailChips109 />
    </div>
  );
}

function Components51() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0"
      data-name="Components"
    >
      <ComponentsProfileDetailChips108 />
      <Frame1663 />
    </div>
  );
}

function Frame1664() {
  return (
    <div className="box-border content-stretch flex flex-row gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <Components50 />
      <Components51 />
    </div>
  );
}

function Frame1665() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1661 />
      <Frame1664 />
    </div>
  );
}

function Frame1666() {
  return (
    <div className="[flex-flow:wrap] basis-0 box-border content-start flex gap-2.5 grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0">
      <Frame1665 />
    </div>
  );
}

function Frame1667() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1666 />
    </div>
  );
}

function Frame1698() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame1667 />
    </div>
  );
}

function Components52() {
  return (
    <div
      className="basis-0 bg-[#ffffff] grow max-w-[460px] min-h-px min-w-[338px] relative rounded shrink-0"
      data-name="Components"
    >
      <div className="flex flex-col items-center max-w-inherit min-w-inherit overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-start max-w-inherit min-w-inherit p-[12px] relative w-full">
          <ComponentsProfileCardTItleConent9 />
          <ComponentsDivider9 />
          <Frame1698 />
        </div>
      </div>
    </div>
  );
}

function Frame1455() {
  return (
    <div className="[flex-flow:wrap] absolute bottom-[-3.344%] box-border content-start flex gap-2.5 items-start justify-center left-0 overflow-auto p-0 right-0 top-0">
      <Components7 />
      <Components12 />
      <Components17 />
      <Components22 />
      <Components27 />
      <Components32 />
      <Components37 />
      <Components42 />
      <Components47 />
      <Components52 />
    </div>
  );
}

function ComponentsProfileCardListItems() {
  return (
    <div
      className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full"
      data-name="Components / ProfileCard / list-items"
    >
      <Frame1455 />
    </div>
  );
}

function Frame1462() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start pb-5 pt-2.5 px-4 relative size-full">
          <ComponentsProfileCardListItems />
        </div>
      </div>
    </div>
  );
}

function ComponentsEventContainer() {
  return (
    <div
      className="basis-0 bg-[#f6f6f6] box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 rounded shrink-0 sticky top-0 w-full"
      data-name="Components / event container"
    >
      <Component144 />
      <Frame1454 />
      <Frame1462 />
    </div>
  );
}

function Frame1489() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow h-full items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Frame1486 />
      <ComponentsEventContainer />
    </div>
  );
}

export default function S2SRequestStatusConfirmed() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row items-start justify-start p-0 relative size-full"
      data-name="S2S - Request Status -  Confirmed"
    >
      <Frame1489 />
    </div>
  );
}