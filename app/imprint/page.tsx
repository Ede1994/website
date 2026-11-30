import type { Metadata } from "next";
import Link from "next/link";
import { legal } from "@/data/legal";

export const metadata: Metadata = { title: "Imprint", robots: { index: false } };

export default function Imprint() {
  return (
    <main className="legal">
      <Link className="back-link" href="/">← Back</Link>
      <h1>Imprint / Impressum</h1>

      <h2>Angaben gemäß § 5 DDG</h2>
      <address>
        {legal.name}<br />
        {legal.street}<br />
        {legal.city}<br />
        {legal.country}
      </address>

      <h2>Kontakt</h2>
      <p>E-Mail: <a href={`mailto:${legal.email}`}>{legal.email}</a></p>

      <h2>Haftung für Inhalte und Links</h2>
      <p>
        Die Inhalte dieser Seite wurden mit Sorgfalt erstellt. Für externe Links wird keine Haftung
        übernommen; für den Inhalt verlinkter Seiten sind ausschließlich deren Betreiber verantwortlich.
        Die hier dargestellten Meinungen sind private Meinungen und geben nicht die Position meines
        Arbeitgebers wieder.
      </p>
    </main>
  );
}
