import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/privacy-policy")({
  component: PrivacyPolicyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy | Packlogue Holidays — Kerala Travel Agency" },
      {
        name: "description",
        content:
          "Read the Packlogue Holidays privacy policy covering how we handle travel inquiries, WhatsApp quote requests, and customer contact data in Kerala, India.",
      },
      { property: "og:title", content: "Privacy Policy | Packlogue Holidays — Kerala Travel Agency" },
      {
        property: "og:description",
        content:
          "Read the Packlogue Holidays privacy policy covering how we handle travel inquiries, WhatsApp quote requests, and customer contact data in Kerala, India.",
      },
    ],
  }),
});

function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background pt-28 sm:pt-36 pb-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-widest mb-4 ml-4">
          <ShieldCheck size={14} /> Trust &amp; Transparency
        </div>

        <h1 className="font-display text-4xl sm:text-5xl text-foreground mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground mb-10">
          Last updated: <time dateTime="2026-12-05">05 December 2026</time>
        </p>

        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-soft">
            <h2 className="font-display text-2xl text-foreground mb-3">
              1. Who We Are
            </h2>
            <p>
              Packlogue Holidays (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is a travel and tour package agency located at Avenue Plaza, Near MES Kalladi College, Mannarkkad, Palakkad, Kerala 678582, India. This policy explains how we collect, use, and protect information you share when planning a trip through{" "}
              <a href="https://www.packlogue.com/" className="text-accent hover:underline">
                www.packlogue.com
              </a>
              .
            </p>
          </section>

          <section className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-soft">
            <h2 className="font-display text-2xl text-foreground mb-3">
              2. Information We Collect
            </h2>
            <p className="mb-3">
              When you submit a custom tour inquiry on our website, the form prepares a direct WhatsApp message with the details you choose to provide:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your full name and phone number so our travel consultants can contact you.</li>
              <li>Optional email address for sharing detailed itineraries and hotel quotes.</li>
              <li>Preferred tour package category, route, travel dates, group size, and trip notes.</li>
            </ul>
          </section>

          <section className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-soft">
            <h2 className="font-display text-2xl text-foreground mb-3">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To prepare customized domestic and international tour itineraries and price quotes.</li>
              <li>To coordinate vehicle hiring, hotel bookings, flight or train reservations, and visa documentation when you confirm a trip.</li>
              <li>To provide 24/7 customer assistance during your journey.</li>
            </ul>
            <p className="mt-4">
              We do not sell, rent, or trade your personal contact information to third-party marketers.
            </p>
          </section>

          <section className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-soft">
            <h2 className="font-display text-2xl text-foreground mb-3">
              4. Third-Party Services &amp; Embedded Content
            </h2>
            <p>
              Our website includes embedded OpenStreetMap tiles for our Mannarkkad office location and links to WhatsApp, Google Maps, Facebook, and Instagram. When you interact with those external platforms, their respective privacy policies apply.
            </p>
          </section>

          <section className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-soft">
            <h2 className="font-display text-2xl text-foreground mb-3">
              5. Contact Us About Your Data
            </h2>
            <p className="mb-3">
              You may request access, correction, or deletion of your booking inquiry details at any time by contacting us:
            </p>
            <address className="not-italic text-foreground space-y-1">
              <p>Packlogue Holidays, Avenue Plaza, Near MES Kalladi College, Mannarkkad, Palakkad, Kerala 678582, India</p>
              <p>
                Phone:{" "}
                <a href="tel:+919207411510" className="text-accent hover:underline">
                  +91 92074 11510
                </a>{" "}
                /{" "}
                <a href="tel:+919207411520" className="text-accent hover:underline">
                  +91 92074 11520
                </a>
              </p>
              <p>
                Email:{" "}
                <a href="mailto:packlogue@gmail.com" className="text-accent hover:underline">
                  packlogue@gmail.com
                </a>
              </p>
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}
