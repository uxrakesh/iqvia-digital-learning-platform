export default function ToastNofication() {
  return (
    <div
      className="bg-[#66c31a] relative rounded-lg size-full"
      data-name="Toast Nofication"
    >
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center pl-[23px] pr-[30px] py-2 relative size-full">
          <div className="font-['Noto_Sans:Regular',_sans-serif] leading-[17px] not-italic relative shrink-0 text-[#ffffff] text-[0px] text-left text-nowrap whitespace-pre">
            <p
              className="block font-['Noto_Sans:Display_Bold',_sans-serif] font-bold mb-0 text-[13px]"
              style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}
            >{`Success! `}</p>
            <p className="block font-['Noto_Sans:Medium',_sans-serif] text-[11px]">
              Your request is now with the admin.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}