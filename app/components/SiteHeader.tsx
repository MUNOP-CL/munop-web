import Link from "next/link";
import { CONTACT_MAILTO } from "../lib/site";

export type NavItem = { label: string; href: string };

type Props = {
  /** Two-line code shown in the middle of the header. */
  code: [string, string];
  links: NavItem[];
  className?: string;
};

export default function SiteHeader({ code, links, className }: Props) {
  return (
    <header className={className}>
      <Link className="logo" href="/" aria-label="MUNOP inicio">
        <b>µ</b>NOP
      </Link>

      <div className="header-code">
        {code[0]}
        <br />
        {code[1]}
      </div>

      <nav>
        {links.map(({ label, href }) =>
          href.startsWith("#") ? (
            <a key={href} href={href}>{label}</a>
          ) : (
            <Link key={href} href={href}>{label}</Link>
          ),
        )}
        <a className="contact" href={CONTACT_MAILTO}>CONTACTO ↗</a>
      </nav>
    </header>
  );
}
