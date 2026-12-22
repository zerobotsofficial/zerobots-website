import { useId } from "react";

export const BLOB_EXPLODE: Record<
  string,
  { x: number; y: number; rotation?: number; scale?: number; opacity?: number }
> = {
  dock: { x: 640, y: 245, rotation: 16, scale: 0.76, opacity: 0.24 },
  body: { x: 150, y: 40, rotation: -12, scale: 0.78, opacity: 0.24 },
  left: { x: -350, y: 91, rotation: -36, scale: 0.76, opacity: 0.28 },
  right: { x: 1030, y: 141, rotation: 40, scale: 0.74, opacity: 0.24 },
  head: { x: 120, y: -309, rotation: 14, scale: 0.8, opacity: 0.25 },
  "ear-left": { x: -312, y: -250, rotation: -46, scale: 0.72, opacity: 0.28 },
  "ear-right": { x: 572, y: -350, rotation: 48, scale: 0.72, opacity: 0.24 },
  face: { x: 730, y: 90, rotation: -16, scale: 0.74, opacity: 0.18 },
};

export function BlobUnit({ className = "" }: { className?: string }) {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;

  return (
    <div
      className={`blob-rig relative w-full select-none ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Ambient cyan studio glow behind BLOB */}
      <div className="blob-aura pointer-events-none absolute inset-[12%] rounded-full bg-cyan-400/15 blur-3xl" />

      <svg
        viewBox="0 0 600 620"
        className="blob-svg relative w-full h-auto overflow-visible"
        role="img"
        aria-label="BLOB, a 3D desktop companion robot with teal-black glass visor, glowing cyan eyes, and cyan dock LED"
      >
        <defs>
          {/* Theme-aware 3D body shell gradients (dark-slate in dark mode, light-grey in light mode) */}
          <radialGradient id={`${id}greyHead`} cx="44%" cy="22%" r="78%" fx="42%" fy="18%">
            <stop offset="0%" stopColor="var(--blob-shell-1)" />
            <stop offset="34%" stopColor="var(--blob-shell-2)" />
            <stop offset="72%" stopColor="var(--blob-shell-3)" />
            <stop offset="100%" stopColor="var(--blob-shell-4)" />
          </radialGradient>

          <linearGradient id={`${id}greyTorso`} x1="18%" y1="5%" x2="82%" y2="95%">
            <stop offset="0%" stopColor="var(--blob-torso-1)" />
            <stop offset="38%" stopColor="var(--blob-torso-2)" />
            <stop offset="78%" stopColor="var(--blob-torso-3)" />
            <stop offset="100%" stopColor="var(--blob-torso-4)" />
          </linearGradient>

          <linearGradient id={`${id}greyArmL`} x1="15%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="var(--blob-arm-1)" />
            <stop offset="45%" stopColor="var(--blob-arm-2)" />
            <stop offset="85%" stopColor="var(--blob-arm-3)" />
            <stop offset="100%" stopColor="var(--blob-arm-4)" />
          </linearGradient>

          <linearGradient id={`${id}greyArmR`} x1="85%" y1="10%" x2="10%" y2="90%">
            <stop offset="0%" stopColor="var(--blob-arm-1)" />
            <stop offset="45%" stopColor="var(--blob-arm-2)" />
            <stop offset="85%" stopColor="var(--blob-arm-3)" />
            <stop offset="100%" stopColor="var(--blob-arm-4)" />
          </linearGradient>

          <linearGradient id={`${id}greyDock`} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="var(--blob-dock-1)" />
            <stop offset="28%" stopColor="var(--blob-dock-2)" />
            <stop offset="56%" stopColor="var(--blob-dock-3)" />
            <stop offset="85%" stopColor="var(--blob-dock-4)" />
            <stop offset="100%" stopColor="var(--blob-dock-5)" />
          </linearGradient>

          {/* 3D ear pods & joint hardware gradients */}
          <radialGradient id={`${id}charcoal`} cx="35%" cy="25%" r="80%">
            <stop offset="0%" stopColor="var(--blob-ear-1)" />
            <stop offset="45%" stopColor="var(--blob-ear-2)" />
            <stop offset="85%" stopColor="var(--blob-ear-3)" />
            <stop offset="100%" stopColor="var(--blob-ear-4)" />
          </radialGradient>

          <linearGradient id={`${id}charcoalRim`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--blob-rim-1)" />
            <stop offset="30%" stopColor="var(--blob-rim-2)" />
            <stop offset="55%" stopColor="var(--blob-rim-3)" />
            <stop offset="100%" stopColor="var(--blob-rim-4)" />
          </linearGradient>

          {/* Visor glass */}
          <radialGradient id={`${id}visor`} cx="48%" cy="28%" r="75%">
            <stop offset="0%" stopColor="var(--blob-visor-1)" />
            <stop offset="55%" stopColor="var(--blob-visor-2)" />
            <stop offset="100%" stopColor="var(--blob-visor-3)" />
          </radialGradient>

          <linearGradient id={`${id}visorSheen`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--blob-visor-sheen)" stopOpacity="0.14" />
            <stop offset="45%" stopColor="var(--blob-visor-sheen)" stopOpacity="0.02" />
            <stop offset="100%" stopColor="var(--blob-visor-sheen)" stopOpacity="0" />
          </linearGradient>

          {/* Specular highlight arc on top dome */}
          <linearGradient id={`${id}headHighlight`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--blob-highlight)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--blob-highlight)" stopOpacity="0" />
          </linearGradient>

          {/* Cyan LED eye glow */}
          <filter id={`${id}eyeGlow`} x="-60%" y="-100%" width="220%" height="300%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id={`${id}ledGlow`} x="-80%" y="-180%" width="260%" height="460%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Smiling cyan eyes matching reference geometry */}
          <path
            id={`${id}eyesPath`}
            d="M225 170 C229 144, 267 141, 279 167 C282 174, 275 178, 269 173 C259 162, 243 162, 234 174 C229 179, 224 176, 225 170 Z M321 167 C333 141, 371 144, 375 170 C376 176, 371 179, 366 174 C357 162, 341 162, 331 173 C325 178, 318 174, 321 167 Z"
          />
        </defs>

        {/* Alignment guides visible while exploded, fade out upon seating */}
        <g className="blob-guides opacity-0" stroke="#00f0ff" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="3 5" fill="none">
          <line x1="300" y1="40" x2="300" y2="575" />
          <line x1="115" y1="180" x2="485" y2="180" />
          <line x1="105" y1="365" x2="495" y2="365" />
        </g>

        {/* 1. DOCK / CHARGING BASE */}
        <g data-layer="dock">
          {/* Floor contact shadow */}
          <ellipse cx="300" cy="566" rx="160" ry="16" fill="#000000" opacity="0.48" />
          {/* Dark bottom rubber trim */}
          <path
            d="M144 532 C144 556, 178 564, 300 564 C422 564, 456 556, 456 532 L452 518 C452 542, 418 550, 300 550 C182 550, 148 542, 148 518 Z"
            fill={url("charcoalRim")}
          />
          {/* Beveled dock skirt */}
          <path
            d="M172 480 C176 462, 224 456, 300 456 C376 456, 424 462, 428 480 L455 524 C458 544, 418 553, 300 553 C182 553, 142 544, 145 524 Z"
            fill={url("greyDock")}
            stroke="var(--blob-stroke-soft)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          {/* Dock top dark pad */}
          <ellipse cx="300" cy="477" rx="126" ry="20" fill="var(--blob-dock-pad)" stroke="var(--blob-stroke-soft)" strokeOpacity="0.45" strokeWidth="1" />
          <ellipse cx="300" cy="476" rx="96" ry="13" fill="var(--blob-dock-recess)" opacity="0.8" />
          {/* Front status LED pill */}
          <rect x="276" y="514" width="48" height="11" rx="5.5" fill="var(--blob-led-slot)" opacity="0.7" />
          <g className="blob-dock-led" filter={url("ledGlow")}>
            <rect x="278" y="515" width="44" height="9" rx="4.5" fill="var(--blob-led)" />
            <rect x="282" y="516.5" width="36" height="6" rx="3" fill="var(--blob-led-core)" />
          </g>
        </g>

        {/* 2. TORSO & NECK */}
        <g data-layer="body">
          {/* Dark neck ring */}
          <path
            d="M250 268 L350 268 L354 294 C354 303, 246 303, 246 294 Z"
            fill={url("charcoalRim")}
          />
          {/* Dark recessed shoulder sockets */}
          <ellipse cx="206" cy="342" rx="22" ry="42" transform="rotate(10 206 342)" fill={url("charcoal")} />
          <ellipse cx="394" cy="342" rx="22" ry="42" transform="rotate(-10 394 342)" fill={url("charcoal")} />
          {/* 3D torso */}
          <path
            d="M244 288 C264 295, 336 295, 356 288 C382 292, 396 314, 400 356 C405 408, 404 452, 392 468 C374 480, 338 483, 300 483 C262 483, 226 480, 208 468 C196 452, 195 408, 200 356 C204 314, 218 292, 244 288 Z"
            fill={url("greyTorso")}
            stroke="var(--blob-stroke)"
            strokeOpacity="0.42"
            strokeWidth="1"
          />
          {/* Subtle torso collar shadow & lower ambient shadow */}
          <ellipse cx="300" cy="296" rx="54" ry="8" fill="var(--blob-collar-shadow)" opacity="0.5" />
          <path
            d="M214 460 C236 472, 364 472, 386 460 C372 478, 336 482, 300 482 C264 482, 228 478, 214 460 Z"
            fill="var(--blob-seam-dark)"
            opacity="0.5"
          />
        </g>

        {/* 3. LEFT ARM */}
        <g data-layer="left">
          <g transform="rotate(7 183 378)">
            {/* Shoulder inner joint */}
            <ellipse cx="195" cy="336" rx="16" ry="30" fill={url("charcoal")} />
            {/* Rounded 3D arm capsule */}
            <rect
              x="151"
              y="302"
              width="58"
              height="154"
              rx="29"
              fill={url("greyArmL")}
              stroke="var(--blob-stroke)"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            {/* Forearm / wrist articulation seam */}
            <path d="M153 398 Q180 406 207 398" fill="none" stroke="var(--blob-seam-dark)" strokeWidth="1.4" opacity="0.8" />
            <path d="M153 399.5 Q180 407.5 207 399.5" fill="none" stroke="var(--blob-seam-hi)" strokeWidth="0.9" opacity="0.45" />
          </g>
        </g>

        {/* 4. RIGHT ARM */}
        <g data-layer="right">
          <g transform="rotate(-7 417 378)">
            {/* Shoulder inner joint */}
            <ellipse cx="405" cy="336" rx="16" ry="30" fill={url("charcoal")} />
            {/* Rounded 3D arm capsule */}
            <rect
              x="391"
              y="302"
              width="58"
              height="154"
              rx="29"
              fill={url("greyArmR")}
              stroke="var(--blob-stroke)"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            {/* Forearm / wrist articulation seam */}
            <path d="M393 398 Q420 406 447 398" fill="none" stroke="var(--blob-seam-dark)" strokeWidth="1.4" opacity="0.8" />
            <path d="M393 399.5 Q420 407.5 447 399.5" fill="none" stroke="var(--blob-seam-hi)" strokeWidth="0.9" opacity="0.45" />
          </g>
        </g>

        {/* 5. LEFT & RIGHT EAR MODULES */}
        <g data-layer="ear-left">
          <ellipse cx="163" cy="180" rx="26" ry="48" fill={url("charcoal")} stroke="var(--blob-stroke)" strokeOpacity="0.45" strokeWidth="1" />
          <ellipse cx="148" cy="180" rx="17" ry="36" fill={url("charcoal")} stroke="var(--blob-stroke-soft)" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M144 156 Q137 180 144 204" fill="none" stroke="var(--blob-stroke)" strokeWidth="1.2" opacity="0.5" />
        </g>

        <g data-layer="ear-right">
          <ellipse cx="437" cy="180" rx="26" ry="48" fill={url("charcoal")} stroke="var(--blob-stroke)" strokeOpacity="0.45" strokeWidth="1" />
          <ellipse cx="452" cy="180" rx="17" ry="36" fill={url("charcoal")} stroke="var(--blob-stroke-soft)" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M456 156 Q463 180 456 204" fill="none" stroke="var(--blob-stroke)" strokeWidth="1.2" opacity="0.5" />
        </g>

        {/* 6. HEAD CHASSIS */}
        <g data-layer="head">
          <path
            d="M164 176 C164 90, 214 66, 300 66 C386 66, 436 90, 436 176 C436 254, 388 282, 300 282 C212 282, 164 254, 164 176 Z"
            fill={url("greyHead")}
            stroke="var(--blob-stroke)"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Top dome specular sheen */}
          <path
            d="M210 92 C240 73, 360 73, 390 92 C356 85, 244 85, 210 92 Z"
            fill={url("headHighlight")}
          />
          {/* Recessed dark bezel lip */}
          <rect
            x="184"
            y="96"
            width="232"
            height="158"
            rx="58"
            fill="var(--blob-bezel)"
            stroke="var(--blob-stroke-soft)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        </g>

        {/* 7. GLASS VISOR & SMILING CYAN EYES */}
        <g data-layer="face">
          <rect
            x="189"
            y="101"
            width="222"
            height="148"
            rx="54"
            fill={url("visor")}
            stroke="var(--blob-stroke-soft)"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          {/* Subtle curved glass reflection */}
          <path
            d="M204 148 C204 114, 232 106, 300 106 C368 106, 396 114, 396 148 C355 138, 245 138, 204 148 Z"
            fill={url("visorSheen")}
          />
          {/* Emotive cyan eyes */}
          <g className="blob-eyes" filter={url("eyeGlow")} style={{ transformOrigin: "300px 164px" }}>
            <use href={`#${id}eyesPath`} fill="var(--blob-eye)" />
            <use href={`#${id}eyesPath`} fill="var(--blob-eye-core)" opacity="0.7" />
          </g>
        </g>
      </svg>
    </div>
  );
}
