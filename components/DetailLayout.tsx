import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Footer from "./Footer";
import { site } from "@/data/site";

export default function DetailLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="detail-nav">
        <Link href="/" className="detail-brand">{site.name}</Link>
        <nav aria-label="Main navigation">
          <Link href="/#projects">Work</Link>
          <Link href="/activities">Events</Link>
          <Link href="/research">Research</Link>
        </nav>
        <ThemeToggle />
      </header>
      <main id="content" className="detail-main">{children}</main>
      <Footer />
    </>
  );
}
