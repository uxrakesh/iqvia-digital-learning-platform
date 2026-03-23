function Frame1468() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-[9px] items-start justify-start ml-0 mt-0 p-0 relative w-[357.588px]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[14px] text-left w-full">
        <p className="block leading-[12px]">Submit reason for rejection*</p>
      </div>
    </div>
  );
}

function Group507() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Frame1468 />
    </div>
  );
}

function Frame1406() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute border border-[#ededed] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="relative size-full">
        <div className="h-0 w-full" />
      </div>
    </div>
  );
}

function ComponentsDivider() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start px-0 py-2 relative shrink-0 w-full"
      data-name="Components / divider"
    >
      <Frame1406 />
    </div>
  );
}

function Frame176() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0 relative shrink-0">
      <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#303030] text-[12px] text-left w-[169px]">
        <p className="block leading-[normal]">Reason for Rejection</p>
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
    <div className="bg-[#ffffff] relative rounded-[3px] shrink-0 w-full">
      <div className="absolute border border-[#dddddd] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-between pl-2.5 pr-3.5 py-2.5 relative w-full">
          <div className="font-['Noto_Sans:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#c1c1c1] text-[12px] text-left text-nowrap">
            <p className="block leading-[normal] whitespace-pre">Select</p>
          </div>
          <Icons />
        </div>
      </div>
    </div>
  );
}

function AcceptanceReason() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Acceptance Reason"
    >
      <Frame176 />
      <Frame1322 />
    </div>
  );
}

function Frame510() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start px-4 py-0 relative w-full">
          <Group507 />
          <ComponentsDivider />
          <AcceptanceReason />
        </div>
      </div>
    </div>
  );
}

function Frame1470() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
      <Frame510 />
    </div>
  );
}

function Frame1477() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div className="font-['Noto_Sans:Medium',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Reject</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton() {
  return (
    <div
      className="bg-[#2b2b80] box-border content-stretch flex flex-row gap-1 items-center justify-start px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1477 />
    </div>
  );
}

function Frame1476() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#2b2b80] text-[12px] text-left text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Cancel</p>
      </div>
    </div>
  );
}

function ComponentsBtnButton1() {
  return (
    <button
      className="bg-[#eaeaf2] box-border content-stretch cursor-pointer flex flex-row gap-1 items-center justify-start overflow-visible px-2 py-1.5 relative rounded shrink-0"
      data-name="Components / Btn / Button"
    >
      <Frame1476 />
    </button>
  );
}

function Frame1472() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-end justify-end pb-0 pl-0 pr-4 pt-5 relative shrink-0">
      <ComponentsBtnButton />
      <ComponentsBtnButton1 />
    </div>
  );
}

function Frame1471() {
  return (
    <div className="box-border content-stretch flex flex-col items-end justify-end p-0 relative shrink-0 w-full">
      <Frame1470 />
      <Frame1472 />
    </div>
  );
}

function Frame1296() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-col gap-2.5 items-start justify-start px-0 py-4 relative rounded shrink-0 w-full">
      <Frame1471 />
    </div>
  );
}

function Frame1474() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-between pb-0 pt-[70px] px-2.5 relative size-full">
          <Frame1296 />
        </div>
      </div>
    </div>
  );
}

export default function RejectionComment() {
  return (
    <div
      className="bg-[rgba(96,96,96,0.62)] relative size-full"
      data-name="Rejection Comment"
    >
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-start pb-[120px] pt-[60px] px-4 relative size-full">
          <Frame1474 />
        </div>
      </div>
    </div>
  );
}