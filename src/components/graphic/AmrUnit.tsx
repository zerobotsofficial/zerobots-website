import { useId } from "react";

export function AmrUnit({ className }: { className: string }) {
  const id = useId();
  const paint = (name: string) => "url(#" + id + name + ")";
  return (
    <svg viewBox="-10 -70 620 660" className={className} role="img" aria-label="Autonomous mobile robot with a low graphite chassis, recessed drive wheel and front sensors">
      <defs>
        {Object.entries({
          deck: ["var(--zb-metal-1)", "var(--zb-metal-hi)", "var(--zb-metal-1)", "var(--zb-metal-2)"],
          front: ["var(--zb-metal-1)", "var(--zb-metal-2)", "var(--zb-metal-1)", "var(--zb-metal-2)"],
          side: ["var(--zb-metal-1)", "var(--zb-metal-2)", "var(--zb-metal-2)", "var(--zb-metal-1)"],
        }).map(([name, colors]) => (
          <linearGradient key={name} id={id + name} x2="100%" y2={name === "deck" ? "70%" : "0%"}>
            {colors.map((color, i) => <stop key={i} offset={i / 3} stopColor={color} />)}
          </linearGradient>
        ))}
        <filter id={id + "glow"} x="-50%" y="-150%" width="200%" height="400%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <g className="amr-stack">
        <g data-asm="base">
          <path d="M38 293L305 219L558 277L298 356Q283 362 259 358L38 318Z" fill="var(--zb-metal-2)" stroke="var(--zb-edge)" strokeWidth="3" />
        </g>
        <g data-asm="wheel">
          <g transform="matrix(1 -.35 0 1 437 308)">
            <ellipse rx="24" ry="35" fill="var(--zb-lens)" stroke="var(--zb-edge)" strokeWidth="4" />
            <ellipse rx="15" ry="24" fill={paint("side")} />
            <ellipse rx="9" ry="16" fill="var(--zb-metal-2)" stroke="var(--zb-edge)" />
            <ellipse rx="4" ry="7" fill="var(--zb-metal-hi)" />
          </g>
        </g>
        <g data-asm="battery">
          <g transform="matrix(1 .17 .95 -.26 95 268)">
            {[0, 1, 2, 3].map(i => (
              <rect key={i} x={i * 46} width="44" height="176" rx="7" fill={paint("side")} stroke="var(--zb-edge)" strokeWidth="4" />
            ))}
            <path d="M14 25H168M14 147H168" stroke="var(--zb-accent)" strokeWidth="9" />
          </g>
        </g>
        <g data-asm="pcb">
          <g transform="matrix(1 .17 .95 -.26 137 244)">
            <rect width="165" height="150" rx="8" fill="var(--zb-metal-1)" stroke="var(--zb-edge)" strokeWidth="4" />
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d={`M10 ${30+i*10}h145 M${36+i*10} 10v130`} stroke="var(--zb-accent)" strokeWidth="2" />
            ))}
            <rect x="49" y="38" width="70" height="70" fill="var(--zb-metal-1)" stroke="var(--zb-edge)" strokeWidth="5" />
          </g>
        </g>
        <g data-asm="shell">
          <path d="M30 234L286 276V354L43 315Q31 312 31 303Z" fill={paint("front")} />
          <g transform="matrix(1 -.27 0 1 286 278)">
            <path d="M0 0H271V73H179V42H125V75H0Z" fill={paint("side")} stroke="var(--zb-metal-2)" strokeWidth="3" />
            <path d="M36 0V74M180 1V70M260 0V70" stroke="var(--zb-metal-2)" strokeWidth="3" />
            <rect x="140" y="6" width="35" height="33" rx="5" fill="var(--zb-metal-1)" />
            <circle cx="157" cy="22" r="11" fill="var(--zb-accent)" />
            <circle cx="157" cy="22" r="8" fill="var(--zb-lens)" />
            <text x="190" y="46" fill="var(--zb-accent)" fontSize="18">001</text>
            <path className="amr-led" d="M50 20h39M226 18h25" stroke="var(--zb-accent)" strokeWidth="6" strokeLinecap="round" />
          </g>
          <g transform="matrix(1 .17 0 1 31 235)">
            <path d="M0 39H255M2 68H252" stroke="var(--zb-lens)" strokeWidth="4" />
            <rect x="48" y="12" width="89" height="41" rx="9" fill="var(--zb-metal-2)" stroke="var(--zb-edge)" />
            {[66, 94, 120].map(x => <circle key={x} cx={x} cy="32" r="9" fill="var(--zb-lens)" stroke="var(--zb-edge)" strokeWidth="3" />)}
            <circle className="amr-led" cx="94" cy="32" r="4" fill="var(--zb-accent)" />
            <g className="amr-led" strokeLinecap="round">
              <path d="M7 25h25M161 25h56" stroke="var(--zb-accent)" strokeWidth="13" filter={paint("glow")} />
              <path d="M7 25h25M161 25h56" stroke="var(--zb-accent)" strokeWidth="5" />
            </g>
          </g>
        </g>
        <g data-asm="deck">
          <g transform="matrix(1 .17 .95 -.26 30 234)">
            <rect y="-10" width="260" height="288" rx="26" fill="var(--zb-metal-2)" />
            <rect width="260" height="288" rx="26" fill={paint("deck")} stroke="var(--zb-edge)" strokeWidth="2" />
            <rect x="81" y="100" width="98" height="85" rx="7" fill="var(--zb-metal-1)" stroke="var(--zb-metal-hi)" strokeWidth="4" />
            <path d="M29 49V30Q29 18 42 18H214Q231 18 231 36V49M26 256H234" fill="none" stroke="var(--zb-metal-2)" strokeWidth="6" />
            {[28, 130, 232].map(x => [69, 222].map(y => <circle key={x+"-"+y} cx={x} cy={y} r="5" fill="var(--zb-lens)" stroke="var(--zb-edge)" />))}
          </g>
        </g>
      </g>
    </svg>
  );
}
