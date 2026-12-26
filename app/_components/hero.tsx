import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiX } from "react-icons/si";
import ModeToggle from "./mode";
import HeroAvatar from "./hero-avatar";

export default function Hero() {
  return (
    <header>
      <nav aria-label="Portfolio" className="flex items-center gap-3 sm:gap-6 mb-5 text-xs min-[370px]:text-sm">
        <span className="mr-auto font-mono text-xl font-bold">hv<span className="text-teal-600">.</span></span>
        <a href="#experience">Experience</a>
        <a href="/Projects">Projects</a>
        <Link href="/Contact">Contact</Link>
        <ModeToggle />
      </nav>
      <HeroAvatar />
      <div className="flex justify-end items-center gap-5 h-14 text-lg">
        <a href="https://github.com/himanshuvkm" aria-label="GitHub"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/himanshuvkm" aria-label="LinkedIn"><FaLinkedin /></a>
        <a href="https://x.com/himanshu_9148" aria-label="X"><SiX size={15} /></a>
        <a href="mailto:himanshuvkm252@gmail.com" aria-label="Email"><Mail size={19} /></a>
      </div>
      <h2 className="text-[clamp(2.25rem,8vw,4rem)] leading-tight">Himanshu Vishwakarma</h2>
      <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-sm">
        <span className="font-semibold text-teal-800 dark:text-teal-300">Full Stack Developer</span>
        <span className="flex items-center gap-1 text-foreground/70"><MapPin size={14} />Delhi, India</span>
      </div>
      <p className="mt-5 max-w-2xl text-base sm:text-[17px] leading-relaxed text-foreground/80">
        I build web apps with TypeScript, Next.js and Node.js. My recent work ranges from
        mapping live camera feeds at AarogyalinQ to writing a sync engine that lets people edit the same document offline.
      </p>
      <div className="mt-2 flex gap-6 text-sm font-boldfor [&_a]:underline [&_a]:decoration-foreground/30 [&_a]:underline-offset-4 [&_a:hover]:decoration-current">
        <a href="/Himanshu_Vishwakarma_Resume.pdf" target="_blank" rel="noopener">
          View résumé
        </a>
        <Link href="/Contact">Get in touch</Link>
      </div>
    </header>
  );
}
