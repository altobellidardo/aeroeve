"use client";

/**
 * Bold-ink cartoon cloud matching the flat-bottom + three-puff reference style.
 */
export function CartoonCloud({ className }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="130"
      viewBox="0 0 260 130"
      width="260"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M46 112 H214 C236 112 248 97 248 79 C248 61 234 49 216 49 C212 49 208 50 204 51 C206 27 186 10 160 10 C145 10 134 16 127 24 C120 16 108 11 94 11 C69 11 50 29 52 52 C48 51 44 50 40 50 C22 50 12 63 12 80 C12 98 25 112 46 112 Z"
        fill="#FFFDF7"
        stroke="#0F1115"
        strokeLinejoin="round"
        strokeWidth="6.5"
      />
    </svg>
  );
}

/**
 * Bold-ink illustrated commercial jetliner matching the clean cartoon sketch reference.
 */
export function CartoonAirplane({ className }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="190"
      viewBox="0 0 340 190"
      width="340"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Far wing (top-left) */}
      <path
        d="M126 78 L98 44 C93 38 86 41 84 49 L79 84"
        fill="#EAF6FF"
        stroke="#0F1115"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      {/* Far engine */}
      <ellipse
        cx="78"
        cy="61"
        fill="#D6ECFF"
        rx="8"
        ry="10"
        stroke="#0F1115"
        strokeWidth="4.5"
      />

      {/* Tail vertical stabilizer */}
      <path
        d="M226 72 L286 24 C294 18 302 22 299 34 L276 80"
        fill="#0088E8"
        stroke="#0F1115"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      {/* Tail horizontal stabilizer */}
      <path
        d="M266 78 L322 92 C328 94 326 101 317 101 L252 96"
        fill="#FFFDF7"
        stroke="#0F1115"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />

      {/* Main fuselage */}
      <path
        d="M22 126 C18 112 40 90 78 82 L238 66 C264 64 282 72 284 82 C286 92 260 108 214 118 L86 134 C46 139 25 136 22 126 Z"
        fill="#FFFDF7"
        stroke="#0F1115"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5.5"
      />

      {/* Sky-blue livery stripe */}
      <path
        d="M66 116 L256 91"
        stroke="#009BFF"
        strokeLinecap="round"
        strokeWidth="4.5"
      />

      {/* Cockpit windshield */}
      <path
        d="M36 112 C42 103 54 97 69 96 L74 109 C58 112 45 113 36 112 Z"
        fill="#9EE0FF"
        stroke="#0F1115"
        strokeLinejoin="round"
        strokeWidth="4.5"
      />

      {/* Passenger windows */}
      {[102, 122, 142, 162, 182, 202, 222].map((cx, i) => (
        <ellipse
          cx={cx}
          cy={101 - i * 2.2}
          fill="#9EE0FF"
          key={cx}
          rx="4.8"
          ry="6.6"
          stroke="#0F1115"
          strokeWidth="3.5"
        />
      ))}

      {/* Near wing engines */}
      <g>
        <path
          d="M140 128 L166 122 C175 122 180 132 176 144 C172 154 162 157 152 155 L136 151"
          fill="#E6F3FF"
          stroke="#0F1115"
          strokeLinejoin="round"
          strokeWidth="4.5"
        />
        <ellipse
          cx="138"
          cy="140"
          fill="#FFFDF7"
          rx="9"
          ry="12"
          stroke="#0F1115"
          strokeWidth="4.5"
        />
        <ellipse
          cx="138"
          cy="140"
          fill="#0F1115"
          rx="3.5"
          ry="5.5"
        />
      </g>
      <g>
        <path
          d="M198 139 L224 134 C232 134 237 144 233 155 C229 164 219 167 210 165 L195 161"
          fill="#E6F3FF"
          stroke="#0F1115"
          strokeLinejoin="round"
          strokeWidth="4.5"
        />
        <ellipse
          cx="197"
          cy="151"
          fill="#FFFDF7"
          rx="9"
          ry="12"
          stroke="#0F1115"
          strokeWidth="4.5"
        />
        <ellipse
          cx="197"
          cy="151"
          fill="#0F1115"
          rx="3.5"
          ry="5.5"
        />
      </g>

      {/* Near swept wing (foreground) */}
      <path
        d="M110 124 L198 112 L292 150 C298 153 295 159 284 159 L182 141 L110 124 Z"
        fill="#FFFDF7"
        stroke="#0F1115"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
    </svg>
  );
}

/**
 * Full-bleed sky-blue hero backdrop with drifting flat-bottom clouds and cruising jetliner.
 */
export function SkyHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #008AF0 0%, #1CA9FF 40%, #6BCEFF 78%, #BFEAFF 100%)",
      }}
    >
      {/* Subtle architectural vertical grid guides over the sky */}
      <div className="mx-auto grid h-full max-w-[1440px] grid-cols-4 px-5 sm:grid-cols-8 sm:px-8 lg:grid-cols-12 lg:px-12">
        {Array.from({ length: 12 }).map((_, i) => (
          <div className="border-r border-white/18 first:border-l" key={i} />
        ))}
      </div>

      {/* Far-left subtle cloud (kept clear of hero headline) */}
      <div className="animate-cloud-slow absolute top-[62%] -left-16 w-40 opacity-90 sm:top-auto sm:bottom-8 sm:-left-10 sm:w-52">
        <CartoonCloud className="w-full" />
      </div>

      {/* Top-right drifting cloud */}
      <div className="animate-cloud-medium absolute top-8 -right-6 w-48 opacity-95 sm:top-12 sm:right-[6%] sm:w-64">
        <CartoonCloud className="w-full" />
      </div>

      {/* Mid-right animated airplane + dashed contrail */}
      <div className="animate-plane-cruise absolute top-24 right-[4%] hidden w-64 md:block lg:top-20 lg:right-[9%] lg:w-80">
        <svg
          className="absolute -right-24 top-12 w-36 opacity-75"
          fill="none"
          viewBox="0 0 140 40"
        >
          <path
            d="M4 22 Q 48 16 136 6"
            stroke="#FFFDF7"
            strokeDasharray="8 8"
            strokeLinecap="round"
            strokeWidth="4"
          />
        </svg>
        <CartoonAirplane className="w-full drop-shadow-[0_6px_0_rgba(15,17,21,0.12)]" />
      </div>

      {/* Lower horizon clouds */}
      <div className="animate-cloud-medium absolute bottom-4 left-[18%] hidden w-40 opacity-90 lg:block">
        <CartoonCloud className="w-full" />
      </div>
      <div className="animate-cloud-slow absolute right-[24%] -bottom-3 w-52 opacity-90">
        <CartoonCloud className="w-full" />
      </div>
    </div>
  );
}
