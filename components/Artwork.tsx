export function OrbitArt() {
  return (
    <svg className="art" viewBox="0 0 400 260" aria-hidden="true">
      <defs>
        <radialGradient id="planet" cx=".28" cy=".15" r=".84">
          <stop stopColor="#fff0e5" />
          <stop offset=".45" stopColor="#ffc78c" />
          <stop offset=".78" stopColor="#ff8760" />
          <stop offset="1" stopColor="#c64785" />
        </radialGradient>
        <linearGradient id="orbit" x2=".7" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".52" stopColor="var(--ring-mid, #dcd4ff)" />
          <stop offset="1" stopColor="var(--ring-end, #9280ef)" />
        </linearGradient>
      </defs>
      <g transform="rotate(-24 206 133)">
        <ellipse
          cx="206"
          cy="133"
          rx="185"
          ry="54"
          stroke="#fff"
          strokeOpacity=".55"
          fill="none"
        />
        <ellipse
          cx="206"
          cy="133"
          rx="158"
          ry="40"
          stroke="url(#orbit)"
          strokeWidth="16"
          fill="none"
        />
        <circle cx="206" cy="133" r="94" fill="url(#planet)" />
        <path
          d="M124 88Q195 112 287 85M113 127Q194 155 299 124M131 187Q212 210 283 184"
          strokeWidth="9"
          fill="none"
          stroke="#fff"
          opacity=".17"
        />
        <path
          d="M48 133a158 40 0 0 0 316 0"
          fill="none"
          stroke="url(#orbit)"
          strokeWidth="16"
        />
        <circle cx="367" cy="159" r="12" fill="url(#planet)" />
      </g>
      <circle cx="69" cy="75" r="22" fill="url(#orbit)" />
      {[
        [30, 142, 1],
        [330, 182, 1.3],
        [133, 32, 0.65],
        [367, 35, 0.55],
        [85, 231, 0.7],
        [297, 229, 0.45],
        [34, 16, 0.55],
      ].map(([x, y, s]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${s})`}
          fill="#fff8da"
          d="M0-15Q0 0 12 0Q0 0 0 15Q0 0-12 0Q0 0 0-15"
        />
      ))}
    </svg>
  );
}
export function Hills() {
  return (
    <svg
      className="hills"
      viewBox="0 0 1440 550"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mist" x2="0" y2="1">
          <stop stopColor="#ebeede" stopOpacity="0" />
          <stop offset=".68" stopColor="#f4d5a3" />
          <stop offset="1" stopColor="#f9eee2" />
        </linearGradient>
        <path
          id="pine"
          d="M0-95 -13-62 -7-65 -21-36 -12-39 -30-5 0-12 30-5 12-39 21-36 7-65 13-62Z"
        />
      </defs>
      <path fill="url(#mist)" d="M0 0h1440v550H0z" />
      <circle cx="1190" cy="233" r="82" fill="#ffb475" />
      <path
        fill="#d1c9a3"
        d="M0 230 156 137 293 249 405 198 617 306 913 320 1144 246 1260 280 1440 159V550H0Z"
      />
      <path
        fill="#98ad90"
        d="M0 122Q151 187 276 311T619 386H910Q1044 380 1155 318T1440 230V550H0Z"
      />
      <path
        fill="#648b74"
        d="M0 200Q217 290 331 383T780 472Q1070 442 1190 375T1440 270V550H0Z"
      />
      <path
        fill="#386451"
        d="M0 322Q181 337 380 455T870 507Q1190 420 1440 355V550H0Z"
      />
      {Array.from({ length: 100 }, (_, i) => {
        const offset = (i * 41) % 520;
        return (
          <use
            key={i}
            href="#pine"
            transform={`translate(${i % 2 ? offset : 1440 - offset} ${385 + offset * 0.41}) scale(${(0.2 + ((i * 17) % 13) / 9) * (1 - offset / 600)})`}
            fill={i % 3 ? "#284f40" : "#386451"}
          />
        );
      })}
      <path
        fill="#193e34"
        d="M0 357Q235 467 434 509L790 550Q1210 472 1440 362V550H0Z"
      />
      <path
        fill="none"
        stroke="#37503c"
        strokeWidth="3"
        d="M159 71q14 0 20 10 4-10 19-11m16-27q9 0 14 8 3-8 16-10m-18 57q9 0 14 8 3-8 16-10"
      />
    </svg>
  );
}
export function Mascot() {
  return (
    <svg
      className="mascot"
      viewBox="0 0 330 280"
      fill="none"
      stroke="#201d19"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse
        cx="165"
        cy="254"
        rx="105"
        ry="10"
        stroke="none"
        fill="#211f1b"
      />
      <path
        d="M129 162q-12 54-53 42M184 168q-10 41 49 47M111 118q-59-7-58 49m153-57q62 12 73-39"
        strokeWidth="13"
      />
      <path
        fill="#fffef2"
        d="M36 153q-16 0-14 18t16 16q10 15 18 2 18 3 14-10 14 0 9-10t-19-10l-2-9Z
    M263 82q-25-12-13-25l13 6-6-18q-3-12 7-11l10 18 3-24q4-15 12-8l1 27 11-7q14-1 6 14l-9 14q7 12-12 22Z"
      />
      <path
        fill="#8463fa"
        d="M60 182q23 2 36 20l-29 40q-31 7-37-11t30-49Zm149 22q33-12 54 1 21 10 16 32l-55 7Z"
      />
      <path
        fill="#fffef2"
        d="M27 229q12 14 38 2l28-31 6 10-28 36q-39 14-44-17ZM216 232 280 227l1 14-59 6Z"
      />
      <path
        fill="#ffda38"
        d="M165 18 184 58 228 37 220 84 263 96 226 128 244 170 195 164 179 207 149 173 111 201 105 155 60 157 82 117 46 88 94 78 92 34 132 57Z"
      />
      <g transform="rotate(-9 150 105)">
        <ellipse cx="142" cy="91" rx="5" ry="15" fill="#201d19" />
        <ellipse cx="177" cy="91" rx="5" ry="15" fill="#201d19" />
        <path d="M124 118q36 51 71-2m-76 6 10-10m60 0 10 7" />
      </g>
      <path d="M25 114h28m-41 14h28m226 36h38m-38 14h19" />
    </svg>
  );
}
