import iqviaLogo from "figma:asset/a08378460a207b5fc0181f11861ac98a81119f16.png";
import surgeonConnectLogo from "figma:asset/d333e10ed7ba8502b692d93192bd617d8d950499.png";

export function Logo() {
  return (
    <div
      className="h-5 relative shrink-0 w-auto flex items-center gap-2"
      data-name="Logo"
    >
      {/* IQVIA Logo Image */}
      <img
        src={iqviaLogo}
        alt="IQVIA"
        className="h-[17px] w-auto object-contain"
      />

      {/* Vertical Separator */}
      <div className="h-[14px] w-[1.5px] bg-[#959CA0] mx-0.5" />

      {/* S2S Text */}
      <img
        src={surgeonConnectLogo}
        alt="SurgeonConnect"
        className="h-[20px] w-auto object-contain"
      />
    </div>
  );
}