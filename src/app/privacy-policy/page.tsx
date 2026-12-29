import type { Metadata } from "next";
import CookieSettings from "@/components/ui/CookieSettings";
import { company, privacyUpdated } from "@/lib/data";

/* Keep this page true: update it, and privacyUpdated in lib/data.ts, whenever the site
   starts collecting something new, changes host, or the retention set in Google
   Analytics (Admin > Data retention) changes. */

const title = "Privacy Policy";
const description =
  "What information the B & Beyond website collects, why we collect it, who handles it and the choices you have.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "website",
    url: "/privacy-policy",
    siteName: "B & Beyond",
    title: `${title} | B & Beyond`,
    description,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "B & Beyond Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | B & Beyond`,
    description,
    images: ["/og.png"],
  },
};

const updatedLabel = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(privacyUpdated));

export default function PrivacyPolicy() {
  const email = <a href={`mailto:${company.email}`}>{company.email}</a>;

  return (
    <main id="top">
      <section>
        <div className="w prose">
          <h1 className="h1-sm">Privacy policy</h1>
          <p className="mut">Last updated: {updatedLabel}</p>

          <p>
            This policy explains what information bnbeyond.in collects and what we do with it. The
            site is run by B &amp; Beyond Technologies, {company.location}. For any privacy
            question, email {email}.
          </p>

          <h2>When you contact us</h2>
          <p>
            The contact form asks for your name, email address, company and project details. The
            website does not store what you type. Pressing a send button opens WhatsApp or your
            email app with your message filled in, and we receive it only when you send it there.
            WhatsApp or your email provider then handles the message under its own privacy policy.
          </p>
          <p>
            We use your details to reply to you, prepare a quote and carry out work you ask us to
            do. We keep them for as long as we need them for those purposes or to meet legal
            duties. You can ask us to delete them sooner.
          </p>

          <h2>Analytics, only if you accept</h2>
          <p>
            If you press Accept in the cookie banner, we use Google Analytics to learn how people
            use the site. It collects the pages you view, how you reached the site, your
            approximate location, your device and browser type, and actions such as clicking a
            WhatsApp, phone or email link or using the contact form. We do not send Google your
            name, your contact details or your message.
          </p>
          <p>
            Google processes this information for us and may do so outside your country. Read{" "}
            <a href="https://policies.google.com/technologies/partner-sites">
              how Google uses information from sites that use its services
            </a>
            . We have turned off advertising storage and ad personalisation.
          </p>
          <p>
            Google Analytics keeps event data for 2 months. It keeps data linked to your browser
            for 14 months after your last visit. Summary reports that do not identify you may be
            kept longer.
          </p>
          <p>If you press Decline, Google Analytics does not load.</p>

          <h2>Cookies and browser storage</h2>
          <ul>
            <li>
              <b>_ga</b> and <b>_ga_5P54PJBYHQ</b>: Google Analytics cookies that tell one browser
              from another. They are set only if you accept and last up to 2 years.
            </li>
            <li>
              <b>analytics-consent</b>: remembers your choice in your browser, so we don&rsquo;t ask
              on every visit. It stays until you change your choice or clear your browser data.
            </li>
          </ul>
          <p>
            You can change your mind at any time: <CookieSettings />. This stops analytics and
            removes its cookies from your browser.
          </p>

          <h2>Hosting and security</h2>
          <p>
            Our site is delivered by Vercel and Cloudflare. Like any web host, they process
            technical information such as your IP address, browser type and the page requested, to
            deliver the site and protect it from attacks. This happens whether or not you accept
            analytics.
          </p>

          <h2>Sharing</h2>
          <p>
            We do not sell your personal information. We share it only with the services named in
            this policy, or when the law requires it.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask us for a copy of your personal information, or ask us to correct or delete
            it. Where we rely on your consent, you can withdraw it at any time. Email {email} and we
            may ask you to confirm who you are. Depending on where you live, you may also have the
            right to complain to your data protection authority.
          </p>

          <h2>Links to other sites</h2>
          <p>
            Our site links to client websites, WhatsApp, Instagram and LinkedIn. Their own privacy
            policies apply once you leave our site.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If we change how we handle information, we will update this page and the date at the
            top.
          </p>
        </div>
      </section>
    </main>
  );
}
