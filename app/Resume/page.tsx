import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ModeToggle from "../_components/mode";

const driveFile = "https://drive.google.com/file/d/1Awjt44Z87p7JvFFMloF3gibeSsFxBN9_";

export const metadata = {
  title: "Résumé",
  alternates: { canonical: "https://www.himanshuvkm.in/Resume" },
};

export default function ResumePage() {
  return (
    <main>
      <nav className="flex items-center justify-between text-sm">
        <Link href="/" className="flex items-center gap-2">
          <ArrowLeft size={16} /> Back to portfolio
        </Link>
        <ModeToggle />
      </nav>
      <div className="my-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-4xl">Résumé</h1>
        <a
          href={`${driveFile}/view?usp=drive_link`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-sm text-teal-800 hover:underline dark:text-teal-300"
        >
          Open in Google Drive <ArrowUpRight size={16} />
        </a>
      </div>
      <iframe
        title="Himanshu Vishwakarma’s résumé"
        src={`${driveFile}/preview`}
        className="h-[calc(100dvh-11rem)] min-h-96 w-full rounded-xl border border-[var(--border)]"
        allowFullScreen
      />
    </main>
  );
}
