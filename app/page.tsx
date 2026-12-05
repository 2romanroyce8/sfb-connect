import type { Metadata } from "next";
import Link from "next/link";
import DemoWalkthrough from "@/components/agency/DemoWalkthrough";
import { HOME_FAQ, PORTAL, SERVICES, WORKSPACE } from "@/components/mk/content";
import PricingPlans from "@/components/mk/PricingPlans";
import HandsHero from "@/components/mk/HandsHero";
import "@/components/mk/mk.css";
import "./home-redesign.css";

export const metadata: Metadata = {
  title: "SFB Connect | The operating system for AI agencies",
  description: "Build interactive AI demos, close software deals, and deliver AI-powered business systems under your own brand.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="sfb-launch">
      <main>
        <HandsHero />

        <section id="about" className="sfb-launch-section sfb-launch-about">
          <p className="sfb-launch-label">About the platform</p>
          <h2>Build an AI agency under your own brand.</h2>
          <p>Give prospects a demo built for their business, manage the sale, and deliver AI-powered systems from one workspace.</p>
        </section>

        <section id="demo" className="sfb-launch-section sfb-launch-demo">
          <p className="sfb-launch-label">Interactive demo</p>
          <h2>See what your prospect opens.</h2>
          <div className="mk"><DemoWalkthrough cta={{ href: "/book", label: "Book a walkthrough" }} /></div>
        </section>

        <section id="features" className="sfb-launch-section">
          <p className="sfb-launch-label">Features</p>
          <h2>From first demo to client delivery.</h2>
          <ol className="sfb-launch-features">
            {SERVICES.map(({ title, body }, index) => (
              <li key={title}>
                <span className="sfb-launch-label">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
          <Link className="sfb-launch-button" href="/services">See the service catalog <span aria-hidden="true">↗</span></Link>
        </section>

        <section id="platform" className="sfb-launch-section">
          <p className="sfb-launch-label">Platform</p>
          <h2>One workspace for your agency.</h2>
          <div className="sfb-launch-grid">
            {[...WORKSPACE, ...PORTAL].map(({ title, body, tag }) => (
              <article key={title}>
                <span className="sfb-launch-label">{tag || "Client portal"}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <Link className="sfb-launch-button" href="/platform">Explore the platform <span aria-hidden="true">↗</span></Link>
        </section>

        <section id="pricing" className="sfb-launch-section"><PricingPlans /></section>

        <section className="sfb-launch-section sfb-launch-faq">
          <p className="sfb-launch-label">FAQ</p>
          <h2>Frequently asked questions.</h2>
          {HOME_FAQ.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>

        <section id="start" className="sfb-launch-section sfb-launch-start">
          <p className="sfb-launch-label">Get started</p>
          <h2>Start your agency.</h2>
          <p>Build your first demo and put it in front of a real business.</p>
          <Link className="sfb-launch-button" href="/signup">Create a workspace <span aria-hidden="true">↗</span></Link>
          <div className="flex flex-wrap justify-center gap-5 underline">
            <Link href="/pricing">See pricing</Link>
            <Link href="/book">Book a walkthrough</Link>
          </div>
        </section>
      </main>

      <footer className="sfb-launch-footer">
        <span>© {new Date().getFullYear()} Six Figure Blueprints LLC</span>
        <Link href="/contact">Contact</Link>
        <Link href="/privacy">Privacy policy</Link>
        <Link href="/terms">Terms of service</Link>
      </footer>
    </div>
  );
}
