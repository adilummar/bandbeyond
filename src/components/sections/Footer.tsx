import Link from "next/link";
import { company, navLinks, socialLinks } from "@/lib/data";
import { landingPages } from "@/lib/landing";
import CookieSettings from "@/components/ui/CookieSettings";

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="cols">
          <div>
            <Link href="/#top" className="logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
<img src="/logo.svg" alt="B & Beyond Technologies" className="logo-img logo-full" />
{/* eslint-disable-next-line @next/next/no-img-element */}
<img src="/logo-mark.svg" alt="B & Beyond" className="logo-img logo-mark" />
            </Link>
            <p className="mut" style={{ marginTop: "14px", maxWidth: "34ch" }}>
              {company.tagline}. A web solutions &amp; custom software studio in {company.location}.
            </p>
          </div>

          <div>
            <h4>Navigate</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Solutions</h4>
            <ul>
              {landingPages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/${page.slug}`}>{page.linkLabel}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Social</h4>
            <ul>
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Get in touch</h4>
            <ul>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              {company.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
                </li>
              ))}
              <li>
                <a href={company.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mut" style={{ marginTop: "40px", fontSize: "13px" }}>
          © 2026 {company.name}. All rights reserved.{" "}
          <Link className="link-btn" href="/privacy-policy">Privacy policy</Link>{" · "}
          <CookieSettings />
        </p>
      </div>
    </footer>
  );
}
