"use client";

import { useEffect, useState } from "react";
import { VisitorCounter } from "@/components/visitor-counter";
import { Mail, Github, Linkedin, Paperclip } from "lucide-react";
import { SiX } from "react-icons/si";
import Link from "next/link";

const clock = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

function LocalTime() {
  const [time, setTime] = useState("--:--:-- --");

  useEffect(() => {
    const tick = () => setTime(clock.format().replace(/\s/g, " "));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="font-mono">
      <span className="hidden sm:inline">{time}</span>
      <span className="sm:hidden">{time.replace(/:\d{2} /, " ")}</span>
    </p>
  );
}

export default function Footer() {
  return (
    <footer className="mt-6 pt-4 text-sm text-[var(--graytext)]">
      <hr className="pb-4 border-[var(--border)]" />

      <h2 className="text-2xl font-[Instrument_Serif] tracking-wide text-center">
        Let&apos;s Connect
      </h2>

      {/* Social Links */}
      <div className="flex flex-wrap items-center justify-center gap-5 text-sm py-6">
        <Link
          href="https://github.com/himanshuvkm"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-strong transition-colors"
        >
          <Github size={16} />
          <span>GitHub</span>
        </Link>

        <Link
          href="https://x.com/himanshu_9148"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-strong transition-colors"
        >
          <SiX size={14} />
          <span>Twitter</span>
        </Link>

        <Link
          href="https://www.linkedin.com/in/himanshuvkm"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-strong transition-colors"
        >
          <Linkedin size={16} />
          <span>LinkedIn</span>
        </Link>

        <Link
          href="mailto:himanshuvkm252@gmail.com"
          className="flex items-center gap-2 hover:text-strong transition-colors"
        >
          <Mail size={16} />
          <span>Mail</span>
        </Link>

        <a
          href="/Himanshu_Vishwakarma_Resume.pdf"
          download="Himanshu_Vishwakarma_Resume.pdf"
          className="flex items-center gap-2 hover:text-strong transition-colors"
        >
          <Paperclip size={16} />
          <span>Resume</span>
        </a>
      </div>

      <hr className="pb-4 border-[var(--border)]" />

      {/* Meta */}
      <div className="w-full">
        {/* Top meta */}
        <div className="flex items-start justify-between gap-4 text-xs sm:text-sm">
          {/* Left */}
          <div className="space-y-1 text-left">
            <p>
              crafted by{" "}
              <span className="font-medium text-[var(--foreground)]">
                Himanshu
              </span>
            </p>
            <p>
              <span className="font-medium text-[var(--foreground)]">
                Delhi, India
              </span>
            </p>
          </div>

          {/* Right */}
          <div className="space-y-1 text-right">
            <div>
              Visits{" "}
              <span className="font-medium text-[var(--foreground)]">
                <VisitorCounter />
              </span>
            </div>
            <LocalTime />
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-6 text-center text-xs">
          © 2026 Himanshu Vishwakarma.
        </div>
      </div>
    </footer>
  );
}
