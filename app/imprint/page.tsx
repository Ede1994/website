import Link from "next/link";
import DetailLayout from "@/components/DetailLayout";
import { legal } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = { ...pageMetadata("Legal notice", "Legal notice and contact information for Eric Einspänner's personal website.", "/imprint"), robots: { index: false } };

export default function Imprint() {
  return (
    <DetailLayout>
      <article className="legal">
        <Link className="back-link" href="/">Back to the home page</Link>
        <h1>Legal notice</h1>
        <h2>Information pursuant to Section 5 DDG</h2>
        <address>{legal.name}<br />{legal.street}<br />{legal.city}<br />{legal.country}</address>
        <h2>Contact</h2>
        <p>Email: <a href={`mailto:${legal.email}`}>{legal.email}</a></p>
        <h2>About this website</h2>
        <p>This is my personal website. The views expressed here are my own and do not represent the position of my employer or the organisations with which I am affiliated.</p>
        <h2>External links</h2>
        <p>This website links to external websites operated by third parties. Their operators are responsible for their content. Please contact me if you notice an issue with any linked content.</p>
        <Link className="section-link" href="/privacy">Privacy policy</Link>
      </article>
    </DetailLayout>
  );
}
