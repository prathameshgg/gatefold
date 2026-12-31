import { memo } from "react";
function trees(
  start: number,
  end: number,
  y: number,
  slope: number,
  height: number,
  seed: number,
) {
  let n = seed;
  const random = () => (n = (n * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: Math.ceil((end - start) / 4) }, (_, i) => {
    const x = start + i * 4 + random() * 3,
      h = (0.2 + random() * 0.85) * height;
    return (
      <use
        key={i}
        href="#pine"
        transform={`translate(${x},${y + slope * (x - start) + random() * 6}) scale(${h / 60})`}
      />
    );
  });
}
export const Landscape = memo(function Landscape() {
  return (
    <svg
      className="art"
      viewBox="0 0 660 240"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <path
          id="pine"
          d="M-1 2V-7L-13-5 -7-14 -11-13 -5-23 -10-20 -4-32 -7-29 -3-40 -5-38 0-60 5-38 3-40 7-30 4-32 10-20 6-22 12-12 8-14 14-5 1-7V2Z"
        />
        <linearGradient id="mist">
          <stop stopColor="#e7f5ee" />
          <stop offset=".38" stopColor="#e7f5ee" stopOpacity="0" />
        </linearGradient>
        <pattern
          id="lines"
          width="4"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(36)"
        >
          <path stroke="#477e70" strokeOpacity=".33" d="M0 0V6" />
        </pattern>
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".55"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      <circle cx="387" cy="91" r="62" fill="#fffdf0" />
      <path
        fill="#d2eae0"
        d="M0 180L120 127 158 134 229 92 260 110 327 68 346 84 359 82 394 112 449 94 492 102 546 60 574 74 601 60 625 74 660 42V240H0"
      />
      <path
        fill="#f6fbf5"
        d="M275 101L327 68 346 84 359 82 382 102 356 89 340 93 324 80 310 96 312 87Z"
      />
      <path
        fill="#b4daca"
        d="M0 220L130 152 177 128 195 130 232 106 253 110 274 124 294 112 344 145 420 105 453 108 494 71 529 115 570 101 637 72 660 85V240H0"
      />
      <path
        fill="#87bfab"
        d="M40 240L210 158 270 133 309 140 368 109 401 115 436 87 459 85 498 58 518 75 531 77 573 113 628 134 660 122V240"
      />
      <path
        fill="#69a691"
        d="M498 58L518 75 531 77 573 113 636 137 564 158 482 120 514 105 490 102 504 89Z"
      />
      <path
        fill="#e5f3e7"
        d="M436 104L459 85 498 58 518 75 531 77 551 96 525 85 511 87 500 72 484 90 486 78 460 98 468 88Z"
      />
      <path
        fill="url(#lines)"
        d="M498 58L518 75 531 77 573 113 636 137 564 158 482 120 514 105 490 102 504 89Z"
      />
      <path fill="#9dceba" d="M0 230Q151 125 272 161T482 148L660 200V240H0" />
      <g fill="#639e8c">
        {trees(510, 660, 167, -0.43, 32, 811)}
        <path d="M340 240L510 161 660 97V240" />
      </g>
      <path fill="#76b39f" d="M0 240Q172 142 297 180T517 174L660 240Z" />
      <g fill="#4c907e">
        {trees(70, 331, 174, 0.19, 35, 64)}
        <path d="M0 165L345 220 404 240H0Z" />
      </g>
      <g fill="#347966">
        {trees(468, 660, 225, -0.41, 61, 38)}
        <path d="M396 240L660 140V240" />
      </g>
      <g fill="#205e52">
        {trees(552, 660, 243, -0.38, 97, 158)}
        {trees(165, 265, 235, 0.13, 59, 15)}
        <path d="M546 240L660 191V240" />
      </g>
      <path
        d="M258 246C261 194 421 224 414 182S314 169 337 139 464 142 462 111 465 89 498 58"
        stroke="#106b51"
        strokeDasharray="4 6"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      {[
        [311, 213],
        [414, 182],
        [337, 139],
        [462, 111],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="5.2"
          fill="white"
          stroke="#0a7554"
          strokeWidth="3"
        />
      ))}
      <path stroke="#155c48" strokeWidth="2.5" d="M498 59V21" />
      <path
        fill="#09855b"
        d="M499 22Q508 18 518 23T538 22L535 41Q525 46 516 41T499 41Z"
      />
      <path
        d="M235 62q6 -1 10 5q2 -6 10 -7M271 47q5 0 8 4q3 -5 9 -5M267 78q4 0 6 3q3 -4 8 -4"
        fill="none"
        stroke="#417969"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path filter="url(#grain)" opacity=".115" d="M0 0H660V240H0Z" />
      <path fill="url(#mist)" d="M0 0H660V240H0Z" />
    </svg>
  );
});
