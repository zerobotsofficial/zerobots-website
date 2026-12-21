import { useId } from "react";

export const BLOB_EXPLODE = {
  dock: [0, 38], body: [0, 10], left: [-86, 12], right: [78, 10],
  head: [0, -39], ears: [0, -39], face: [0, -39],
};

export function BlobUnit({ className = "" }) {
  const id = useId();
  const paint = (name: string) => "url(#" + id + name + ")";
  return (
    <svg viewBox="0 0 600 530" className={className} role="img" aria-label="BLOB, a white desktop companion with smiling cyan eyes and one hand raised">
      <defs>
        {Object.entries({
          pearl: ["#fff", "#eeeef4", "#b7b7c3", "#787987"],
          dark: ["#53525a", "#2a2930", "#121217", "#050508"],
          glass: ["#282831", "#14141a", "#09090d", "#050508"],
        }).map(([name, colors]) => (
          <radialGradient id={id + name} key={name} cx="36%" cy="20%" r="85%">
            {colors.map((color, i) => <stop key={color} offset={[0, 0.43, 0.82, 1][i]} stopColor={color} />)}
          </radialGradient>
        ))}
        <filter id={id+"halo"} x="-60%" y="-100%" width="220%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <path id={id+"eyes"} d="M239 165C239 142 274 127 289 157Q294 171 282 167Q265 157 247 170Q239 174 239 165 M328 159C329 134 369 129 374 155Q376 164 367 161Q353 153 336 165Q327 169 328 159" />
      </defs>
      <g fill={paint("pearl")}>
        <g data-layer="dock">
          <rect x="135" y="426" width="316" height="44" rx="22" fill="#14141a" />
          <path d="M136 439Q143 395 169 395H416Q441 396 450 439Q454 467 293 465Q131 463 136 439" />
          <ellipse cx="293" cy="401" rx="132" ry="17" fill={paint("dark")} />
          <rect x="326" y="434" width="30" height="7" rx="3" fill="#edffff" />
        </g>
        <g data-layer="body">
          <path d="M242 231Q190 247 190 355Q190 411 226 411Q295 418 365 410Q402 405 393 340Q382 242 336 230Z" />
          <ellipse cx="289" cy="245" rx="71" ry="14" fill="#212127" opacity=".45" />
        </g>
        <g data-layer="left">
          <g transform="rotate(19 187 326)">
            <ellipse cx="187" cy="326" rx="36" ry="77" stroke="#838390" />
            <path d="M155 360Q188 350 219 361" fill="none" stroke="#9c9ca7" />
          </g>
        </g>
        <g data-layer="right">
          <g className="blob-wave">
            <ellipse cx="384" cy="283" rx="19" ry="33" fill="#19191c" />
            <g transform="rotate(49 435 251)">
              <ellipse cx="435" cy="251" rx="34" ry="75" stroke="#acaeba" />
              <path d="M406 214Q435 222 464 214" fill="none" stroke="#aaaab4" />
            </g>
          </g>
        </g>
        <g data-layer="ears" className="hidden md:inline">
          {[145, 428].map(x => <ellipse key={x} cx={x} cy="162" rx="33" ry="43" fill={paint("dark")} />)}
        </g>
        <g data-layer="head">
          <ellipse className="md:hidden" cx="421" cy="158" rx="25" ry="36" fill={paint("dark")} />
          <path d="M145 155Q145 66 224 57Q286 48 356 55Q430 62 432 144Q440 234 365 243Q286 255 213 246Q145 238 145 155" stroke="#dbdbe3" />
          <ellipse cx="155" cy="165" rx="31" ry="43" fill={paint("dark")} />
          <ellipse cx="149" cy="164" rx="24" ry="38" fill={paint("dark")} stroke="#45454c" />
        </g>
        <g data-layer="face">
          <g transform="rotate(-4 305 150)">
            <rect x="193" y="75" width="225" height="151" rx="59" fill={paint("glass")} stroke="white" strokeWidth="3" />
            <g className="blob-eyes" fill="#77f4ff">
              <use href={"#"+id+"eyes"} filter={paint("halo")} />
              <use href={"#"+id+"eyes"} />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
