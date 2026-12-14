import { ArrowUpRight } from "lucide-react";
import { CALENDAR_URL, LINKEDIN_URL, SUBSTACK_URL } from "@/lib/constants";

const siteLinks = [
  ["/#services", "Coaching and training"], ["/services", "AI implementation"], ["/case-studies", "Client work"],
  ["/how-i-work", "How I work"], ["/assessment", "Free assessment"], ["/speaking", "Workshops and speaking"],
  ["/intake/digital-identity", "Digital identity sites"],
];
const readingLinks = [["/concepts", "Concepts"], ["/glossary", "Glossary"], ["/blog", "Writing archive"], ["/about", "About Alex"]];

export default function Footer() {
  return (
    <footer className="af-footer af-shell">
      <div className="af-wrap">
        <div className="af-footer-grid">
          <div><a href="/" className="af-brand">The Armchair Futurist</a><p>Alex Myers<br />Working worldwide from Portugal.</p></div>
          <nav aria-label="Working with Alex"><h2>Work</h2>{siteLinks.map(([url, text]) => <a href={url} key={url}>{text}</a>)}</nav>
          <nav aria-label="Reading"><h2>Read</h2>{readingLinks.map(([url, text]) => <a href={url} key={url}>{text}</a>)}<a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">Substack <ArrowUpRight size={15} aria-hidden="true" /></a></nav>
          <nav aria-label="Contact Alex"><h2>Contact</h2><a href="mailto:armchairfuturist@gmail.com">Email Alex</a><a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">Book a free call <ArrowUpRight size={15} aria-hidden="true" /></a><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a></nav>
        </div>
        <div className="af-footer-legal"><p>© {new Date().getFullYear()} Alex Myers Consulting LLC</p><nav aria-label="Site policies"><a href="/privacy-policy">Privacy</a><a href="/terms-of-service">Terms</a></nav></div>
      </div>
    </footer>
  );
}
