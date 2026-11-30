import type { Metadata } from "next";
import Link from "next/link";
import { legal } from "@/data/legal";

export const metadata: Metadata = { title: "Privacy", robots: { index: false } };

export default function Privacy() {
  return (
    <main className="legal">
      <Link className="back-link" href="/">← Back</Link>
      <h1>Datenschutzerklärung / Privacy</h1>

      <h2>Verantwortlicher</h2>
      <address>
        {legal.name}, {legal.street}, {legal.city}<br />
        E-Mail: <a href={`mailto:${legal.email}`}>{legal.email}</a>
      </address>

      <h2>Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei Vercel Inc. gehostet und über Cloudflare (DNS) aufgerufen. Beim Aufruf
        werden technisch notwendige Daten (u. a. IP-Adresse, Zeitpunkt, angeforderte Seite, Browsertyp)
        in Server-Logfiles verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (Betrieb und
        Sicherheit der Website).
      </p>

      <h2>Keine Cookies, kein Tracking</h2>
      <p>
        Es werden keine Analyse- oder Marketing-Dienste eingesetzt. Schriften und Icons werden vom
        eigenen Server ausgeliefert, es werden keine Drittanbieter-Ressourcen nachgeladen. Im
        Browser (localStorage) wird lediglich Ihre Wahl des hellen oder dunklen Designs gespeichert.
      </p>

      <h2>Externe Links</h2>
      <p>
        Links zu GitHub, LinkedIn, Google Scholar u. a. führen auf Seiten Dritter. Ab dem Klick gelten
        deren Datenschutzbestimmungen.
      </p>

      <h2>Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer
        Datenschutz-Aufsichtsbehörde.
      </p>
    </main>
  );
}
