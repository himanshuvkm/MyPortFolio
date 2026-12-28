import Image from "next/image";
import logo from "@/public/logome.jpeg";

// Layered ridgelines and pine silhouettes for the profile cover.
export default function HeroAvatar() {
  return (
    <div className="relative">
      <svg aria-hidden="true" viewBox="0 0 800 160" preserveAspectRatio="xMidYMid slice"
        className="h-32 sm:h-40 w-full rounded-2xl dark:brightness-80">
        <defs>
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#88c3c5" />
            <stop offset=".72" stopColor="#ffe1af" />
          </linearGradient>
          <path id="pine" d="M0 0L-5 16 -2 15 -9 27 -4 25 -12 39 -6 37 -15 52 15 52 6 37 12 39 4 25 9 27 2 15 5 16Z" />
        </defs>
        <path fill="url(#sky)" d="M0 0H800V160H0Z" />
        <circle className="cover-sun" cx="528" cy="71" r="40" fill="#fff4ca" />
        <path className="cover-clouds" stroke="#fff4ca" opacity=".65" strokeWidth="2" d="M294 48h104m-78-5h37m195 13h98m-38-5h75M120 29h94" />
        <path className="cover-birds" stroke="#254d50" fill="none" strokeWidth="1.6" d="M424 25q6 0 9 5q3-6 10-7m-39 14q5 0 7 4q2-5 7-5m29 5q5 0 7 4q3-5 7-5" />
        <path fill="#8aa59b" d="M0 90L210 66 267 78 364 39 405 62 421 58 498 90 562 72 594 78 697 32 800 70V160H0Z" />
        <path fill="#ffeac4" d="M291 68L364 39 405 62 372 51 379 60 354 49 335 60 340 54ZM623 65L697 32 737 47 695 40 674 56 679 46Z" />
        <path fill="#528789" d="M0 20L83 52 108 46 229 87 274 79 355 106 421 84 534 114 678 62 706 68 800 27V160H0Z" />
        <path fill="#246164" d="M0 55L128 68 236 110 321 98 465 134 614 98 648 101 800 57V160H0Z" />
        <path fill="#103e43" d="M0 74L412 160H0ZM800 69L460 160H800Z" />
        {Array.from({ length: 100 }, (_, i) => {
          const x = i * 8;
          const edge = Math.abs(x - 420) / 400;
          const scale = edge * (0.35 + (i * 37 % 23) / 20);
          return <use key={i} href="#pine" fill="#103e43"
            transform={`translate(${x} ${178 - edge * 91 - scale * 48}) scale(${scale})`} />;
        })}
      </svg>
      <Image src={logo} alt="Himanshu’s black-and-white avatar of a figure in a suit and straw hat" priority
        className="absolute -bottom-10 left-5 size-24 rounded-full bg-background border-4 border-background object-cover motion-safe:transition-transform hover:rotate-6" />
    </div>
  );
}
