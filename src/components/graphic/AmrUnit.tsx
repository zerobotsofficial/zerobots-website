import { useId } from "react";

interface PartProps {
  id: string;
  paint: (name: string) => string;
}

function SharedDefs({ id }: { id: string }) {
  return (
    <defs>
      {/* 3D studio surface gradients */}
      <linearGradient id={`${id}deck`} x1="0%" y1="0%" x2="100%" y2="80%">
        <stop offset="0%" stopColor="var(--zb-metal-hi)" />
        <stop offset="48%" stopColor="var(--zb-metal-1)" />
        <stop offset="100%" stopColor="var(--zb-metal-2)" />
      </linearGradient>
      <linearGradient id={`${id}front`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="var(--zb-metal-hi)" stopOpacity="0.9" />
        <stop offset="32%" stopColor="var(--zb-metal-1)" />
        <stop offset="78%" stopColor="var(--zb-metal-2)" />
        <stop offset="100%" stopColor="var(--zb-lens)" />
      </linearGradient>
      <linearGradient id={`${id}side`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="var(--zb-metal-1)" />
        <stop offset="55%" stopColor="var(--zb-metal-2)" />
        <stop offset="100%" stopColor="var(--zb-lens)" />
      </linearGradient>
      <linearGradient id={`${id}cyl`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="var(--zb-lens)" />
        <stop offset="28%" stopColor="var(--zb-metal-hi)" />
        <stop offset="58%" stopColor="var(--zb-metal-1)" />
        <stop offset="100%" stopColor="var(--zb-metal-2)" />
      </linearGradient>
      <linearGradient id={`${id}arm`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="var(--zb-metal-hi)" />
        <stop offset="45%" stopColor="var(--zb-metal-1)" />
        <stop offset="85%" stopColor="var(--zb-metal-2)" />
        <stop offset="100%" stopColor="var(--zb-lens)" />
      </linearGradient>
      <radialGradient id={`${id}drum`} cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="var(--zb-metal-hi)" />
        <stop offset="48%" stopColor="var(--zb-metal-1)" />
        <stop offset="85%" stopColor="var(--zb-metal-2)" />
        <stop offset="100%" stopColor="var(--zb-lens)" />
      </radialGradient>
      <filter id={`${id}glow`} x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

const LAYERS: Array<{ name: string; render: (p: PartProps) => React.ReactNode }> = [
  {
    name: "chassis",
    render: ({ paint }) => (
      <g data-part>
        {/* Undercarriage ambient shadow */}
        <ellipse cx="322" cy="572" rx="228" ry="26" fill="#000000" opacity="0.45" />
        {/* Recessed lower undercarriage tray */}
        <path
          d="M112 536 L278 564 L544 522 L532 534 L276 576 L118 548 Z"
          fill="var(--zb-lens)"
          stroke="var(--zb-edge)"
          strokeWidth="1.5"
        />
        {/* Front-left 3D angled bumper */}
        <path
          d="M100 434 Q96 446 98 524 Q102 544 126 550 L264 574 Q282 576 288 570 L288 452 L114 428 Z"
          fill={paint("front")}
          stroke="var(--zb-edge)"
          strokeWidth="2.2"
        />
        {/* Right 3D flank body with recessed wheel-well shadows */}
        <path
          d="M288 452 L548 422 Q554 432 552 522 L546 528 A34 46 0 0 0 486 534 L362 548 A36 48 0 0 0 288 566 Z"
          fill={paint("side")}
          stroke="var(--zb-edge)"
          strokeWidth="2.2"
        />
        {/* 3D chamfered top lip shadow & bumper creases */}
        <path
          d="M102 440 L286 462 L546 430"
          fill="none"
          stroke="var(--zb-metal-hi)"
          strokeWidth="1.8"
          opacity="0.4"
        />
        <path
          d="M102 508 L266 536 Q282 538 288 534 M288 490 L550 462"
          fill="none"
          stroke="var(--zb-edge)"
          strokeWidth="1.4"
          opacity="0.6"
        />
        <path d="M148 435 L148 554 M254 448 L254 572" fill="none" stroke="var(--zb-edge)" strokeWidth="1.4" opacity="0.65" />
        {/* Dual front LED bars */}
        <g className="amr-led" filter={paint("glow")}>
          <rect x="106" y="451" width="18" height="5.5" rx="2.8" transform="skewY(6)" fill="var(--zb-accent)" />
          <rect x="256" y="463" width="22" height="6" rx="3" transform="skewY(-4)" fill="var(--zb-accent)" />
        </g>
      </g>
    ),
  },
  {
    name: "wheels",
    render: ({ paint }) => (
      <g data-part>
        {[
          { cx: 325, cy: 525, rx: 33, ry: 46 },
          { cx: 517, cy: 519, rx: 30, ry: 42 },
        ].map(({ cx, cy, rx, ry }) => (
          <g key={cx} transform={`translate(${cx} ${cy}) skewY(-4)`}>
            {/* 3D extruded inner tire tread wall */}
            <ellipse cx="-8" cy="-2" rx={rx + 4} ry={ry + 4} fill="var(--zb-lens)" stroke="var(--zb-edge)" strokeWidth="1.5" />
            {/* Outer tire face */}
            <ellipse rx={rx + 4} ry={ry + 4} fill="var(--zb-metal-2)" stroke="var(--zb-edge)" strokeWidth="2" />
            {/* Glowing cyan wheel rim */}
            <ellipse className="amr-led" rx={rx - 3} ry={ry - 3} fill="none" stroke="var(--zb-accent)" strokeWidth="3.2" filter={paint("glow")} />
            {/* Deep recessed wheel barrel */}
            <ellipse rx={rx - 7} ry={ry - 7} fill="var(--zb-lens)" />
            {/* 6 beveled 3D radial spokes */}
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const a1 = ((deg - 10) * Math.PI) / 180;
              const a2 = ((deg + 10) * Math.PI) / 180;
              const x1 = (Math.cos(a1) * (rx - 8)).toFixed(1);
              const y1 = (Math.sin(a1) * (ry - 8)).toFixed(1);
              const x2 = (Math.cos(a2) * (rx - 8)).toFixed(1);
              const y2 = (Math.sin(a2) * (ry - 8)).toFixed(1);
              return (
                <polygon
                  key={deg}
                  points={`0,0 ${x1},${y1} ${x2},${y2}`}
                  fill={paint("cyl")}
                  stroke="var(--zb-edge)"
                  strokeWidth="0.9"
                  opacity="0.92"
                />
              );
            })}
            {/* 3D center hub cap */}
            <ellipse cx="-2" cy="0" rx="10" ry="13" fill="var(--zb-metal-2)" />
            <ellipse rx="9.5" ry="12.5" fill={paint("drum")} stroke="var(--zb-accent)" strokeWidth="2" className="amr-led" />
            <ellipse rx="4" ry="5.5" fill="var(--zb-lens)" />
          </g>
        ))}
      </g>
    ),
  },
  {
    name: "lidars",
    render: ({ paint }) => (
      <g data-part>
        {/* Front-left recessed pocket + 3D bracket + cylindrical LiDAR */}
        <rect x="122" y="522" width="14" height="15" rx="2" fill="var(--zb-lens)" stroke="var(--zb-edge)" strokeWidth="1.5" />
        <path d="M128 527 L82 522 L82 529 L128 534 Z" fill={paint("arm")} stroke="var(--zb-edge)" strokeWidth="1.6" />
        <g transform="translate(82 519)">
          <ellipse cx="0" cy="14" rx="15" ry="5" fill="var(--zb-metal-2)" stroke="var(--zb-edge)" strokeWidth="1.6" />
          <rect x="-14" y="-8" width="28" height="21" rx="4" fill={paint("cyl")} stroke="var(--zb-edge)" strokeWidth="1.6" />
          <rect className="amr-led" x="-13" y="-2" width="26" height="6.5" rx="2" fill="var(--zb-accent)" filter={paint("glow")} />
          <ellipse cx="0" cy="-8" rx="14" ry="4.5" fill={paint("drum")} stroke="var(--zb-edge)" strokeWidth="1.6" />
        </g>

        {/* Rear-right bracket + cylindrical LiDAR */}
        <path d="M538 514 L560 510 L560 517 L538 521 Z" fill={paint("arm")} stroke="var(--zb-edge)" strokeWidth="1.6" />
        <g transform="translate(560 512)">
          <ellipse cx="0" cy="13" rx="13" ry="4.5" fill="var(--zb-metal-2)" stroke="var(--zb-edge)" strokeWidth="1.5" />
          <rect x="-12" y="-7" width="24" height="19" rx="4" fill={paint("cyl")} stroke="var(--zb-edge)" strokeWidth="1.5" />
          <rect className="amr-led" x="-11" y="-1" width="22" height="5.5" rx="2" fill="var(--zb-accent)" filter={paint("glow")} />
          <ellipse cx="0" cy="-7" rx="12" ry="4" fill={paint("drum")} stroke="var(--zb-edge)" strokeWidth="1.5" />
        </g>
      </g>
    ),
  },
  {
    name: "deck",
    render: ({ paint }) => (
      <g data-part>
        {/* 3D chamfered deck rim thickness */}
        <path
          d="M104 436 L292 456 L548 428 L548 422 L292 450 L104 430 Z"
          fill="var(--zb-metal-2)"
          stroke="var(--zb-edge)"
          strokeWidth="1.4"
        />
        {/* Top isometric deck surface */}
        <path
          d="M104 432 Q102 424 120 420 L348 390 Q368 388 390 390 L536 414 Q552 417 548 424 L292 452 Q276 454 258 452 Z"
          fill={paint("deck")}
          stroke="var(--zb-edge)"
          strokeWidth="2.2"
        />
        {/* Beveled 3D turret mounting collar */}
        <ellipse cx="362" cy="417" rx="71" ry="15.5" fill="var(--zb-lens)" opacity="0.65" />
        <ellipse cx="362" cy="414" rx="70" ry="15" fill={paint("cyl")} stroke="var(--zb-edge)" strokeWidth="2" />
        <ellipse cx="362" cy="410" rx="56" ry="11" fill={paint("drum")} stroke="var(--zb-edge)" strokeWidth="1.6" />
      </g>
    ),
  },
  {
    name: "turret",
    render: ({ paint }) => (
      <g data-part>
        {/* 3D stepped base flange */}
        <path
          d="M302 410 L308 386 Q362 394 416 386 L422 410 Q362 420 302 410 Z"
          fill={paint("cyl")}
          stroke="var(--zb-edge)"
          strokeWidth="2"
        />
        <rect x="308" y="394" width="12" height="14" rx="2" fill={paint("arm")} stroke="var(--zb-edge)" strokeWidth="1.5" />
        {/* Sculpted cylindrical pedestal column */}
        <path
          d="M312 388 L328 294 Q360 282 394 294 L408 388 Q362 396 312 388 Z"
          fill={paint("cyl")}
          stroke="var(--zb-edge)"
          strokeWidth="2.2"
        />
        {/* 3D recessed side gusset & bevel ribs */}
        <path
          d="M326 389 L336 338 L382 338 L392 389"
          fill={paint("side")}
          stroke="var(--zb-edge)"
          strokeWidth="1.6"
        />
        <path d="M316 364 L338 364 M380 364 L404 364" fill="none" stroke="var(--zb-edge)" strokeWidth="1.5" />
      </g>
    ),
  },
  {
    name: "shoulder",
    render: ({ paint }) => (
      <g data-part>
        {/* 3D extruded boom back-side depth */}
        <path
          d="M314 292 C304 268, 286 232, 232 178 L244 166 C294 218, 322 254, 344 282 Z"
          fill="var(--zb-lens)"
          opacity="0.7"
        />
        {/* Curved lower arm boom with studio shading */}
        <path
          d="M314 292 C304 268, 286 232, 232 178 L262 152 C306 206, 338 242, 366 266 Z"
          fill={paint("arm")}
          stroke="var(--zb-edge)"
          strokeWidth="2.2"
        />
        <path d="M326 274 C308 240, 284 206, 250 172" fill="none" stroke="var(--zb-metal-hi)" strokeWidth="1.6" opacity="0.6" />
        {/* 3D extruded rear drum depth on shoulder */}
        <circle cx="334" cy="276" r="34" fill="var(--zb-lens)" stroke="var(--zb-edge)" strokeWidth="1.6" />
        {/* Main cylindrical shoulder housing */}
        <circle cx="345" cy="278" r="34" fill={paint("drum")} stroke="var(--zb-edge)" strokeWidth="2.2" />
        <circle className="amr-led" cx="345" cy="278" r="24" fill="var(--zb-lens)" stroke="var(--zb-accent)" strokeWidth="3.2" filter={paint("glow")} />
        <circle cx="345" cy="278" r="14" fill={paint("drum")} stroke="var(--zb-edge)" strokeWidth="1.4" />
      </g>
    ),
  },
  {
    name: "elbow",
    render: ({ paint }) => (
      <g data-part>
        {/* 3D side bevel on forearm boom */}
        <path
          d="M234 156 L142 254 L150 262 L242 164 Z"
          fill="var(--zb-metal-hi)"
          opacity="0.35"
        />
        {/* Forearm structural boom */}
        <path
          d="M234 156 L142 254 L164 274 L256 174 Z"
          fill={paint("arm")}
          stroke="var(--zb-edge)"
          strokeWidth="2.2"
        />
        {/* Angled upper-elbow cylindrical turret cap */}
        <path
          d="M214 134 L244 102 Q258 98 272 114 L254 154 Z"
          fill={paint("cyl")}
          stroke="var(--zb-accent)"
          strokeWidth="1.8"
          className="amr-led"
        />
        <path d="M226 122 L256 112" fill="none" stroke="var(--zb-edge)" strokeWidth="1.4" />
        {/* 3D extruded back edge + rounded-square elbow cyan bracket */}
        <g transform="rotate(28 250 167)">
          <rect x="222" y="142" width="44" height="46" rx="14" fill="var(--zb-lens)" stroke="var(--zb-edge)" strokeWidth="1.4" />
          <rect
            x="228"
            y="144"
            width="44"
            height="46"
            rx="14"
            fill={paint("drum")}
            stroke="var(--zb-accent)"
            strokeWidth="2.6"
            className="amr-led"
            filter={paint("glow")}
          />
          <circle cx="250" cy="167" r="10.5" fill="var(--zb-lens)" stroke="var(--zb-accent)" strokeWidth="2.2" className="amr-led" />
        </g>
      </g>
    ),
  },
  {
    name: "actuator",
    render: ({ paint }) => (
      <g data-part>
        <g transform="rotate(33 176 172)">
          {/* 3D cylinder barrel & specular collar */}
          <rect x="160" y="114" width="32" height="10" rx="3" fill={paint("cyl")} stroke="var(--zb-edge)" strokeWidth="1.6" />
          <rect x="164" y="124" width="24" height="78" rx="4" fill={paint("cyl")} stroke="var(--zb-edge)" strokeWidth="2" />
          <rect x="167" y="202" width="18" height="8" rx="2" fill={paint("cyl")} stroke="var(--zb-edge)" strokeWidth="1.6" />
          <rect x="170" y="210" width="12" height="42" rx="3" fill={paint("cyl")} stroke="var(--zb-edge)" strokeWidth="1.8" />
        </g>
      </g>
    ),
  },
  {
    name: "conduit",
    render: () => (
      <g data-part>
        {/* Upper arching umbilical hose with 3D tube highlight */}
        <path d="M266 130 C278 66, 204 54, 182 116" fill="none" stroke="var(--zb-lens)" strokeWidth="16" />
        <path d="M266 130 C278 66, 204 54, 182 116" fill="none" stroke="var(--zb-metal-2)" strokeWidth="13" />
        <path d="M266 130 C278 66, 204 54, 182 116" fill="none" stroke="var(--zb-edge)" strokeWidth="14" strokeDasharray="2.5 5" />
        <path d="M266 128 C277 67, 205 56, 183 115" fill="none" stroke="var(--zb-metal-hi)" strokeWidth="2" opacity="0.55" />
        {/* Lower forearm cable loop */}
        <path d="M164 186 C134 196, 134 218, 158 228" fill="none" stroke="var(--zb-lens)" strokeWidth="12" />
        <path d="M164 186 C134 196, 134 218, 158 228" fill="none" stroke="var(--zb-edge)" strokeWidth="11" strokeDasharray="2 4.2" />
      </g>
    ),
  },
  {
    name: "gripper",
    render: ({ paint }) => (
      <g data-part>
        {/* Rear wrist drum disc & neck yoke */}
        <circle cx="132" cy="264" r="23" fill={paint("drum")} stroke="var(--zb-edge)" strokeWidth="2" />
        <path
          d="M126 248 L104 276 L130 296 L148 270 Z"
          fill={paint("side")}
          stroke="var(--zb-edge)"
          strokeWidth="1.8"
        />
        {/* Front wrist drum with inner concentric ring */}
        <circle cx="152" cy="268" r="24" fill={paint("drum")} stroke="var(--zb-edge)" strokeWidth="2.2" />
        <circle cx="152" cy="268" r="19" fill="var(--zb-lens)" stroke="var(--zb-edge)" strokeWidth="1.4" opacity="0.9" />

        {/* 3D extruded cyan rotary wrist puck & parallel gripper */}
        <g transform="rotate(34 97 298)">
          <circle
            cx="104"
            cy="294"
            r="23"
            fill="var(--zb-metal-2)"
            stroke="var(--zb-accent)"
            strokeWidth="2.4"
            className="amr-led"
            filter={paint("glow")}
          />
          <circle cx="97" cy="298" r="22.5" fill={paint("drum")} />
          <path
            d="M85 317 A22.5 22.5 0 1 1 109 317"
            fill="none"
            stroke="var(--zb-accent)"
            strokeWidth="2.6"
            className="amr-led"
            filter={paint("glow")}
          />
          <circle cx="97" cy="298" r="7.5" fill="var(--zb-metal-2)" stroke="var(--zb-accent)" strokeWidth="2.2" className="amr-led" />
          {[-122, -62, 0, 50, 178].map((deg) => {
            const a = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={(97 + Math.cos(a) * 15.5).toFixed(1)}
                cy={(298 + Math.sin(a) * 15.5).toFixed(1)}
                r="1.9"
                fill="var(--zb-lens)"
                stroke="var(--zb-accent)"
                strokeWidth="1.4"
                className="amr-led"
              />
            );
          })}
          <path d="M85 316 L85 329 L109 329 L109 316" fill={paint("cyl")} stroke="var(--zb-accent)" strokeWidth="2.2" className="amr-led" />
          <path
            d="M83 329 L83 342 L91 342 L91 338 L103 338 L103 342 L111 342 L111 329 Z"
            fill={paint("arm")}
            stroke="var(--zb-accent)"
            strokeWidth="2"
            className="amr-led"
          />
          {[81, 103].map((x) => (
            <g key={x}>
              <polygon points={`${x},341 ${x + 8},341 ${x + 11},338 ${x + 3},338`} fill="var(--zb-metal-hi)" stroke="var(--zb-edge)" strokeWidth="1.3" />
              <polygon points={`${x + 8},341 ${x + 11},338 ${x + 11},360 ${x + 8},363`} fill="var(--zb-metal-1)" stroke="var(--zb-edge)" strokeWidth="1.3" />
              <rect x={x} y="341" width="8" height="22" fill="var(--zb-metal-2)" stroke="var(--zb-edge)" strokeWidth="1.5" />
              <polygon points={`${x},363 ${x + 8},363 ${x + 11},360 ${x + 3},360`} fill="var(--zb-lens)" stroke="var(--zb-edge)" strokeWidth="1.3" />
            </g>
          ))}
        </g>
      </g>
    ),
  },
];

export function AmrUnit({ className = "" }: { className?: string }) {
  const id = useId();

  return (
    <div
      className={`amr-stack hero-3d relative w-full aspect-[620/680] ${className}`}
      role="img"
      aria-label="3D autonomous mobile robot with 6-axis robotic arm, cyan-rimmed wheels, corner LiDARs, corrugated cable conduit, and parallel gripper"
    >
      {LAYERS.map(({ name, render }) => {
        const layerId = `${id}-${name}-`;
        const paint = (grad: string) => `url(#${layerId}${grad})`;
        return (
          <div key={name} data-asm={name} className="hero-3d pointer-events-none absolute inset-0">
            <svg viewBox="-10 -40 620 680" className="w-full h-full overflow-visible">
              <SharedDefs id={layerId} />
              <g strokeLinecap="round" strokeLinejoin="round">
                {render({ id: layerId, paint })}
              </g>
            </svg>
          </div>
        );
      })}
    </div>
  );
}
