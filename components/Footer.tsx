import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {site.name} · <Link href="/imprint">Legal notice</Link> ·{" "}
        <Link href="/privacy">Privacy</Link>
      </p>
    </footer>
  );
}
