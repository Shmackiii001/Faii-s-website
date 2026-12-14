"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ProfHeader() {
  const pathname = usePathname();
  return (
    <nav className="section-nav" aria-label="Profession pages">
      <span className="section-nav-label">PROFESSION</span>
      <Link scroll={false} href="/" className={pathname === "/" ? "active" : ""}>
        Introduction
      </Link>
      <Link
        scroll={false}
        href="/proffession/workissues"
        className={pathname === "/proffession/workissues" ? "active" : ""}
      >
        Work & perspective
      </Link>
    </nav>
  );
}
