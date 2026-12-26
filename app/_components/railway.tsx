import styles from "./railway.module.css";

export default function Railway() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <svg
        className={styles.land}
        viewBox="0 0 1440 152"
        preserveAspectRatio="none"
      >
        <defs>
          <path
            id="fir"
            d="M0 0 -7 22 -4 20 -12 35 -7 33 -16 49 -10 46 -20 65 -3 61 -2 74 2 74 3 61 20 65 10 46 16 49 7 33 12 35 4 20 7 22Z"
          />
          <pattern
            id="arch"
            width="88"
            height="52"
            patternUnits="userSpaceOnUse"
            y="112"
          >
            <path d="M0 0H88V52H80V44A36 36 0 0 0 8 44V52H0Z" />
          </pattern>
          <pattern
            id="rail"
            width="12"
            height="10"
            patternUnits="userSpaceOnUse"
            y="103"
          >
            <path d="M0 0H12V1H0ZM1 0H2V10H1Z" />
          </pattern>
        </defs>
        <path
          opacity=".14"
          d="M0 22 58 48 94 37 148 61 206 43 330 99 411 88 612 137 845 128 1093 81 1140 92 1270 52 1312 58 1440 8V152H0Z"
        />
        <path
          opacity=".24"
          d="M0 39Q151 92 226 82T486 135L880 152Q1040 112 1160 96T1440 42V152H0Z"
        />
        {Array.from({ length: 90 }, (_, i) => {
          const x = i * 16;
          const edge = Math.abs(720 - x) / 720;
          const height = 12 + edge ** 3 * (30 + ((i * 37) % 47));
          return (
            <use
              key={i}
              href="#fir"
              opacity=".42"
              transform={`translate(${x} ${127 - height}) scale(${height / 74})`}
            />
          );
        })}
        <path d="M0 100Q194 97 316 125T506 152H0ZM1440 97Q1232 111 1168 126T955 152H1440Z" />
        <path fill="url(#arch)" d="M0 112H1440V152H0Z" />
        <path fill="url(#rail)" d="M0 103H1440V113H0Z" />
        <path d="M0 110H1440V115H0Z" />
        <use href="#fir" transform="translate(24 7) scale(1.4)" />
        <use href="#fir" transform="translate(61 45) scale(.9)" />
        <use href="#fir" transform="translate(1378 28) scale(1.2)" />
        <use href="#fir" transform="translate(1416 4) scale(1.5)" />
        <g transform="translate(1250 62)">
          <path d="M0 48V21L24 3 48 21V48ZM33 13V2H40V18ZM-7 23 24 0 55 23 52 26 24 6 -4 26Z" />
          <path
            className={styles.light}
            d="M7 26H16V36H7ZM32 26H41V36H32ZM21 32H27V48H21Z"
          />
          <path d="M11 25H12V37H11ZM36 25H37V37H36ZM6 30H42V31H6Z" />
        </g>
        <g stroke="currentColor" fill="none">
          <path
            strokeWidth="2"
            d="M92 105V30M81 35H103M216 114V50M207 55H225M319 120V73M312 78H326"
          />
          <path d="M0 30Q42 62 92 35Q151 81 216 55Q271 91 319 78Q356 107 406 109M0 25Q41 53 86 35Q151 71 210 55Q271 83 314 78" />
        </g>
      </svg>
      <svg className={styles.train} viewBox="0 0 204 52">
        <defs>
          <g id="coach">
            <rect y="27" width="44" height="18" rx="2" />
            <path
              className={styles.light}
              d="M4 31H10V38H4ZM14 31H20V38H14ZM24 31H30V38H24ZM34 31H40V38H34Z"
            />
            <circle cx="8" cy="48" r="4" />
            <circle cx="36" cy="48" r="4" />
          </g>
        </defs>
        <use href="#coach" />
        <use href="#coach" x="48" />
        <use href="#coach" x="96" />
        <path d="M0 42H199L204 49H192V45H0ZM146 43V24H143V21H168V24H165V31H183V24L180 20H194L191 24V31H196V43Z" />
        <path className={styles.light} d="M150 26H160V34H150Z" />
        {[153, 168, 185].map((x) => (
          <circle key={x} cx={x} cy="45" r="6" stroke="var(--background)" />
        ))}
        <g className={styles.smoke}>
          <circle cx="183" cy="15" r="3" />
          <circle cx="174" cy="11" r="4" />
          <circle cx="162" cy="8" r="5" />
          <circle cx="147" cy="6" r="5" />
        </g>
      </svg>
    </div>
  );
}
