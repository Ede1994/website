import Link from "next/link";
import DetailLayout from "@/components/DetailLayout";
import { legal } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = { ...pageMetadata("Privacy policy", "Information about hosting, local storage, external links, and privacy on this website.", "/privacy"), robots: { index: false } };

export default function Privacy() {
  return (
    <DetailLayout>
      <article className="legal">
        <Link className="back-link" href="/">Back to the home page</Link>
        <h1>Privacy policy</h1>
        <h2>Controller</h2>
        <address>{legal.name}<br />{legal.street}<br />{legal.city}<br />{legal.country}<br />Email: <a href={`mailto:${legal.email}`}>{legal.email}</a></address>
        <h2>Hosting and server logs</h2>
        <p>Vercel Inc. hosts this website. Cloudflare provides domain name system (DNS) services. Requests to the website involve the processing of technical information such as your IP address, request time, requested page, and browser information. This information supports the delivery and security of the website.</p>
        <p>The legal basis is Article 6(1)(f) GDPR: my legitimate interest in providing a reliable and secure website. Hosting providers may process data outside the European Union. Information about their processing, retention practices, and international transfer safeguards is available in the <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel privacy policy</a> and <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare privacy policy</a>.</p>
        <h2>Theme preference and local resources</h2>
        <p>The website does not use analytics or marketing services. Your light or dark theme choice is saved in your browser&apos;s local storage. You can remove it through your browser settings. Fonts, icons, and map data are served with the website rather than loaded from external font or map services.</p>
        <h2>Contact by email</h2>
        <p>If you contact me by email, I use the information you provide to respond to your enquiry. Depending on its purpose, the legal basis is Article 6(1)(b) GDPR for steps relating to a contract or Article 6(1)(f) GDPR for other correspondence. I retain correspondence for as long as needed to handle the enquiry and meet applicable retention obligations.</p>
        <h2>External links</h2>
        <p>Links to publications, GitHub, LinkedIn, Google Scholar, and other external websites open services operated by third parties. Those services apply their own privacy policies when you visit them.</p>
        <h2>Your rights</h2>
        <p>Subject to the conditions of the GDPR, you have rights of access, rectification, erasure, restriction of processing, data portability, and objection. You may also lodge a complaint with a data protection supervisory authority. To exercise your rights, contact me using the email address above.</p>
        <Link className="section-link" href="/imprint">Legal notice</Link>
      </article>
    </DetailLayout>
  );
}
