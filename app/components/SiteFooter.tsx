import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../lib/site";

type Props = { tagline: string; note: string; className?: string };

export default function SiteFooter({ tagline, note, className }: Props) {
  return (
    <footer className={className}>
      <Link className="logo footer-logo" href="/" aria-label="MUNOP inicio">
        <b>µ</b>NOP
      </Link>
      <p>{tagline}</p>
      <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
      <small>{note}</small>
    </footer>
  );
}
