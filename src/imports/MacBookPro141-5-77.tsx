import svgPaths from "./svg-72im0q10ls";
import imgModuleBackground1 from "figma:asset/ad3c4bb34586fbc6157b34e0606d3dda04ae7548.png";

function Frame1() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-center p-[10px] relative w-full">
          <div className="font-['Noto_Sans:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ffffff] text-[50px] text-center w-[979px]">
            <p className="block leading-[normal]">
              Welcome to Zimmer Biomet Institute’s Digital Learning Portal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-col gap-2.5 items-start justify-start p-[10px] top-[85px] translate-x-[-50%] w-[1019px]"
      style={{ left: "calc(50% - 0.5px)" }}
    >
      <Frame1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute box-border content-stretch flex flex-row gap-2.5 items-center justify-center left-[281px] p-[10px] top-[267px] w-[949px]">
      <div className="basis-0 font-['Noto_Sans:Light',_sans-serif] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#ffffff] text-[27px] text-center">
        <p className="block leading-[normal]">
          Here you will find the most common medical education resources
          provided by the Zimmer Biomet Institute.
        </p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1.5 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[#ffffff]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[25px] text-center text-nowrap">
        <p className="block leading-[normal] whitespace-pre">Course Calendar</p>
      </div>
      <div className="font-['Noto_Sans:Light',_sans-serif] relative shrink-0 text-[15px] text-left w-[250px]">
        <p className="block leading-[normal]">{`Check out upcoming live and virtual medical education & training events throughout the United States!`}</p>
      </div>
    </div>
  );
}

function IsolationMode() {
  return (
    <div
      className="h-[74px] relative shrink-0 w-[84px]"
      data-name="Isolation_Mode"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 84 74"
      >
        <g clipPath="url(#clip0_5_86)" id="Isolation_Mode">
          <g id="Group">
            <path
              d="M22.5953 8.66067H48.8136"
              id="Vector"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p3b814000}
              id="Vector_2"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p3b44ef90}
              id="Vector_3"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <g id="Group_2">
              <path
                d={svgPaths.p27971b30}
                id="Vector_4"
                stroke="var(--stroke-0, #E6E6E6)"
                strokeMiterlimit="10"
                strokeWidth="3"
              />
              <path
                d={svgPaths.p2992d600}
                id="Vector_5"
                stroke="var(--stroke-0, #E6E6E6)"
                strokeMiterlimit="10"
                strokeWidth="3"
              />
            </g>
            <path
              d="M1.02924 22.2556H70.5718"
              id="Vector_6"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p2a802570}
              id="Vector_7"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p24ee400}
              id="Vector_8"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p7733680}
              id="Vector_9"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p1bf5ad80}
              id="Vector_10"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p245d3980}
              id="Vector_11"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
          </g>
          <path
            d={svgPaths.p18c0d200}
            id="Vector_12"
            stroke="var(--stroke-0, #E6E6E6)"
            strokeMiterlimit="10"
            strokeWidth="3"
          />
        </g>
        <defs>
          <clipPath id="clip0_5_86">
            <rect fill="white" height="74" width="84" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute box-border content-stretch flex flex-row gap-[52px] items-center justify-center left-[283px] px-5 py-0 top-[486px]">
      <Frame11 />
      <IsolationMode />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[283px] top-[474px]">
      <div
        className="absolute bg-center bg-cover bg-no-repeat h-[124px] left-[283px] top-[474px] w-[419px]"
        data-name="Module-Background 1"
        style={{ backgroundImage: `url('${imgModuleBackground1}')` }}
      />
      <Frame8 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1.5 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[#ffffff]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[25px] text-center text-nowrap">
        <p className="block leading-[normal] whitespace-pre">ZBI Network</p>
      </div>
      <div className="-webkit-box css-vw61nc font-['Noto_Sans:Light',_sans-serif] h-[61px] overflow-ellipsis overflow-hidden relative shrink-0 text-[15px] text-left w-64">
        <p className="block leading-[normal]">
          Access Zimmer Biomet’s impressive library of surgical videos, online
          modules, and other educational resources geared towards orthopaedic
          surgeons!
        </p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute box-border content-stretch flex flex-row gap-[46px] items-center justify-center left-[283px] px-5 py-0 top-[650px] w-[287px]">
      <Frame12 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[283px] top-[638px]">
      <div
        className="absolute bg-center bg-cover bg-no-repeat h-[124px] left-[283px] top-[638px] w-[419px]"
        data-name="Module-Background 1"
        style={{ backgroundImage: `url('${imgModuleBackground1}')` }}
      />
      <Frame9 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1.5 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[#ffffff]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[25px] text-center text-nowrap">
        <p className="block leading-[normal] whitespace-pre">S2S Portal</p>
      </div>
      <div className="-webkit-box css-vw61nc font-['Noto_Sans:Light',_'Noto_Sans_Symbols2:Regular',_sans-serif] h-[59px] overflow-ellipsis overflow-hidden relative shrink-0 text-[15px] text-left w-[248px]">
        <p className="block leading-[normal]">
          Connect with experienced Zimmer Biomet surgeon consultants. Watch them
          safely and effectively utilize Zimmer Biomet products in the OR,
          either in-person or virtually!
        </p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute box-border content-stretch flex flex-row gap-[46px] items-center justify-center left-[837px] px-5 py-0 top-[486px]">
      <Frame13 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[837px] top-[474px]">
      <div
        className="absolute bg-center bg-cover bg-no-repeat h-[124px] left-[837px] top-[474px] w-[419px]"
        data-name="Module-Background 1"
        style={{ backgroundImage: `url('${imgModuleBackground1}')` }}
      />
      <Frame10 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="box-border content-stretch flex flex-col gap-1.5 items-start justify-start leading-[0] not-italic p-0 relative shrink-0 text-[#ffffff]">
      <div className="font-['Noto_Sans:Bold',_sans-serif] relative shrink-0 text-[25px] text-center text-nowrap">
        <p className="block leading-[normal] whitespace-pre">
          Product Brochures
        </p>
      </div>
      <div className="-webkit-box css-vw61nc font-['Noto_Sans:Light',_sans-serif] h-[61px] overflow-ellipsis overflow-hidden relative shrink-0 text-[15px] text-left w-[250px]">
        <p className="block leading-[normal]">
          Review Zimmer Biomet’s published surgical technique guides and product
          brochures to ensure you are up to date on the latest products and
          releases!
        </p>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute box-border content-stretch flex flex-row gap-[46px] items-center justify-center left-[837px] px-5 py-0 top-[650px]">
      <Frame14 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[837px] top-[638px]">
      <div
        className="absolute bg-center bg-cover bg-no-repeat h-[124px] left-[837px] top-[638px] w-[419px]"
        data-name="Module-Background 1"
        style={{ backgroundImage: `url('${imgModuleBackground1}')` }}
      />
      <Frame15 />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[283px] top-[474px]">
      <Group3 />
      <Group5 />
      <Group4 />
      <Group6 />
    </div>
  );
}

function Group7() {
  return (
    <div
      className="absolute bottom-[1.752%] left-[64.995%] right-[1.325%] top-[22.711%]"
      data-name="Group"
    >
      <div className="absolute bottom-[-3.424%] left-[-5.784%] right-[-5.784%] top-[-3.424%]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 30 48"
        >
          <g id="Group">
            <path
              d={svgPaths.p35c1f100}
              id="Vector"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d="M2 8.30523H27.9341"
              id="Vector_2"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d="M2 38.6801H27.9341"
              id="Vector_3"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div
      className="absolute bottom-[1.95%] left-[1.325%] right-[21.627%] top-[1.752%]"
      data-name="Group"
    >
      <div className="absolute bottom-[-2.686%] left-[-2.528%] right-[-2.528%] top-[-2.686%]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 63 60"
        >
          <g id="Group">
            <path
              d={svgPaths.p29ee0f00}
              id="Vector"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p36373400}
              id="Vector_2"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d="M2 39.3167H47.4221"
              id="Vector_3"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Layer1() {
  return (
    <div
      className="absolute bottom-[25.56%] left-[40.344%] overflow-clip right-[54.563%] top-[68.534%]"
      data-name="Layer_1"
    >
      <Group7 />
      <Group8 />
    </div>
  );
}

function Layer2() {
  return (
    <div
      className="absolute h-[81px] left-[1156px] top-[497px] w-[78px]"
      data-name="Layer_1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 78 81"
      >
        <g clipPath="url(#clip0_5_109)" id="Layer_1">
          <g id="Group">
            <path
              d={svgPaths.pc00d900}
              id="Vector"
              stroke="var(--stroke-0, #F7F7F7)"
              strokeLinejoin="round"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p12f29ea0}
              id="Vector_2"
              stroke="var(--stroke-0, #F7F7F7)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            />
          </g>
          <path
            d={svgPaths.p3c016000}
            fill="var(--fill-0, #F7F7F7)"
            id="Vector_3"
          />
        </g>
        <defs>
          <clipPath id="clip0_5_109">
            <rect fill="white" height="81" width="78" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group11() {
  return (
    <div
      className="absolute bottom-[20.741%] left-[1.305%] right-[6.997%] top-[1.505%]"
      data-name="Group"
    >
      <div className="absolute bottom-[-2.837%] left-[-2.097%] right-[-2.097%] top-[-2.837%]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 76 57"
        >
          <g id="Group">
            <g id="Group_2">
              <path
                d={svgPaths.p9ee4100}
                id="Vector"
                stroke="var(--stroke-0, #E6E6E6)"
                strokeMiterlimit="10"
                strokeWidth="3"
              />
              <path
                d="M37.7588 9.12342V54.368"
                id="Vector_2"
                stroke="var(--stroke-0, #E6E6E6)"
                strokeMiterlimit="10"
                strokeWidth="3"
              />
            </g>
            <path
              d={svgPaths.p32f61e60}
              id="Vector_3"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group13() {
  return (
    <div
      className="absolute bottom-[1.511%] left-[55.896%] right-[1.307%] top-[43.699%]"
      data-name="Group"
    >
      <div className="absolute bottom-[-4.027%] left-[-4.493%] right-[-4.494%] top-[-4.026%]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 37 41"
        >
          <g id="Group">
            <g id="Group_2">
              <path
                d={svgPaths.p21f0a880}
                fill="var(--fill-0, #0158A9)"
                id="Vector"
              />
              <path
                d={svgPaths.p21f0a880}
                id="Vector_2"
                stroke="var(--stroke-0, #E6E6E6)"
                strokeMiterlimit="10"
                strokeWidth="3"
              />
            </g>
            <path
              d={svgPaths.p3ee78380}
              id="Vector_3"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p38a78000}
              id="Vector_4"
              stroke="var(--stroke-0, #E6E6E6)"
              strokeMiterlimit="10"
              strokeWidth="3"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Layer3() {
  return (
    <div
      className="absolute h-[68px] left-[1162px] overflow-clip top-[668px] w-[78px]"
      data-name="Layer_1"
    >
      <Group11 />
      <Group13 />
    </div>
  );
}

export default function MacBookPro141() {
  return (
    <div
      className="relative size-full"
      data-name="MacBook Pro 14' - 1"
      style={{
        backgroundImage:
          "url('data:image/svg+xml;utf8,<svg viewBox=\\\'0 0 1512 982\\\' xmlns=\\\'http://www.w3.org/2000/svg\\\' preserveAspectRatio=\\\'none\\\'><rect x=\\\'0\\\' y=\\\'0\\\' height=\\\'100%\\\' width=\\\'100%\\\' fill=\\\'url(%23grad)\\\' opacity=\\\'1\\\'/><defs><radialGradient id=\\\'grad\\\' gradientUnits=\\\'userSpaceOnUse\\\' cx=\\\'0\\\' cy=\\\'0\\\' r=\\\'10\\\' gradientTransform=\\\'matrix(128.75 0 0 52.157 756.09 491.94)\\\'><stop stop-color=\\\'rgba(21,47,73,1)\\\' offset=\\\'0.23424\\\'/><stop stop-color=\\\'rgba(23,43,64,1)\\\' offset=\\\'0.48147\\\'/><stop stop-color=\\\'rgba(25,41,58,1)\\\' offset=\\\'0.62645\\\'/><stop stop-color=\\\'rgba(30,34,40,1)\\\' offset=\\\'0.91\\\'/><stop stop-color=\\\'rgba(32,33,36,1)\\\' offset=\\\'1\\\'/></radialGradient></defs></svg>')",
      }}
    >
      <Frame3 />
      <Frame2 />
      <Group2 />
      <Layer1 />
      <Layer2 />
      <Layer3 />
    </div>
  );
}