import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

export function BlogArtwork({ className, ...props }: Props) {
  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Abstract social media growth illustration in a dark theme"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient
          id="blog-background"
          x1="86"
          y1="30"
          x2="1058"
          y2="680"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#111A15" />
          <stop offset="1" stopColor="#080B0A" />
        </linearGradient>
        <linearGradient
          id="blog-screen"
          x1="474"
          y1="155"
          x2="737"
          y2="555"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#202C22" />
          <stop offset="1" stopColor="#101613" />
        </linearGradient>
        <linearGradient
          id="blog-chart"
          x1="524"
          y1="397"
          x2="697"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#75B43D" />
          <stop offset="1" stopColor="#D0FF76" />
        </linearGradient>
        <radialGradient
          id="blog-glow"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="matrix(0 300 -430 0 602 345)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#9AE84E" stopOpacity=".23" />
          <stop offset="1" stopColor="#9AE84E" stopOpacity="0" />
        </radialGradient>
        <filter
          id="blog-shadow"
          x="414"
          y="106"
          width="370"
          height="508"
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <path fill="url(#blog-background)" d="M0 0h1200v700H0z" />
      <path fill="url(#blog-glow)" d="M0 0h1200v700H0z" />
      <g fill="none" stroke="#D8FFB0" strokeOpacity=".09">
        <circle cx="600" cy="350" r="195" />
        <circle cx="600" cy="350" r="265" />
        <circle cx="600" cy="350" r="335" />
      </g>
      <g filter="url(#blog-shadow)" opacity=".55">
        <rect x="477" y="161" width="246" height="386" rx="38" fill="#9AE84E" />
      </g>
      <rect
        x="474"
        y="145"
        width="252"
        height="410"
        rx="38"
        fill="#0B100D"
        stroke="#70836B"
        strokeOpacity=".65"
        strokeWidth="2"
      />
      <rect x="488" y="160" width="224" height="380" rx="27" fill="url(#blog-screen)" />
      <rect x="565" y="171" width="70" height="7" rx="3.5" fill="#59645B" />
      <circle cx="600" cy="228" r="27" fill="#263B25" />
      <path
        d="M587 230c4-9 10-13 18-13m-17 19c6 4 14 4 20-1"
        stroke="#C9F686"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="522" y="273" width="156" height="13" rx="6.5" fill="#F2F7EF" fillOpacity=".86" />
      <rect x="547" y="295" width="106" height="8" rx="4" fill="#AEB9AC" fillOpacity=".55" />
      <rect x="514" y="326" width="180" height="130" rx="17" fill="#17221A" stroke="#344332" />
      <path d="M532 430h144" stroke="#43513D" strokeWidth="2" />
      <path
        d="m532 411 30-22 26 10 29-34 25 8 34-32"
        stroke="url(#blog-chart)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="676" cy="341" r="6" fill="#D0FF76" />
      <rect x="523" y="478" width="70" height="35" rx="12" fill="#9AE84E" fillOpacity=".16" />
      <rect x="602" y="478" width="75" height="35" rx="12" fill="#F5F7F1" fillOpacity=".07" />
      <path
        d="M541 495h33m-22-8 9 8-9 8m50-3h30"
        stroke="#D7F3BD"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g>
        <circle cx="326" cy="264" r="38" fill="#172219" stroke="#9AE84E" strokeOpacity=".4" />
        <path
          d="M311 264c8-13 17-13 25 0s17 13 25 0"
          stroke="#C7F77B"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="858" cy="297" r="38" fill="#171D27" stroke="#6579D5" strokeOpacity=".5" />
        <path
          d="M850 280h16l12 12-20 23-20-23 12-12Z"
          stroke="#99ACFF"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="354" cy="469" r="30" fill="#281B18" stroke="#FF8066" strokeOpacity=".45" />
        <path d="m346 459 17 10-17 10v-20Z" fill="#FF8D70" />
        <circle cx="838" cy="485" r="30" fill="#171F1E" stroke="#4ACDC4" strokeOpacity=".45" />
        <path
          d="M827 477h22m-22 8h16m-16 8h19"
          stroke="#8CE9DA"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <g fill="#D0FF76" fillOpacity=".8">
        <circle cx="430" cy="177" r="3" />
        <circle cx="785" cy="197" r="4" />
        <circle cx="420" cy="542" r="4" />
        <circle cx="773" cy="551" r="3" />
      </g>
      <path d="M120 603h960" stroke="#C6E6B1" strokeOpacity=".12" />
    </svg>
  );
}
