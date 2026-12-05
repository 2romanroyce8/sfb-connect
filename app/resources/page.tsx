import type { Metadata } from "next";
import MkShell from "@/components/mk/MkShell";
import { PageHero, Section, CardGrid, Steps, Faq, CtaBand } from "@/components/mk/MkParts";
import PricingCalc from "@/components/mk/PricingCalc";
import DemoWalkthrough from "@/components/agency/DemoWalkthrough";
export const metadata: Metadata = { title: "Resources", description: "Agency pricing calculator and guided product walkthrough.", alternates: { canonical: "/resources" } };
export default function Page() {
  return (<MkShell>
    <PageHero eyebrow="Resources" title="Tools you can use today, no account needed." lead="Work out your retail price and margin, and explore the sample product walkthrough." ctas={[{ href: "/signup", label: "Start Your Agency" }, { href: "/pricing", label: "See pricing" }]} />
    <Section eyebrow="Pricing calculator" title="Set your retail price from your cost." lead="Enter your own wholesale cost and markup. The math is shown."><PricingCalc /></Section>
    <Section tint eyebrow="Product walkthrough" title="Explore the connected workflow." lead="Fictional sample data, with clearly labeled live and simulated parts. The next-generation ROI calculator is coming soon."><DemoWalkthrough cta={{href:"/book",label:"Book a walkthrough"}} /></Section>
    <CtaBand />
  </MkShell>);
}
