import svgPaths from "./svg-moh5747vap";

function Group() {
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

function Group1() {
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

export default function Layer1() {
  return (
    <div className="relative size-full" data-name="Layer_1">
      <Group />
      <Group1 />
    </div>
  );
}