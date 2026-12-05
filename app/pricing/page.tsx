import type { Metadata } from "next";
import MkShell from "@/components/mk/MkShell";
import { Section, Faq, CtaBand } from "@/components/mk/MkParts";
import PricingCalc from "@/components/mk/PricingCalc";
import PricingPlans from "@/components/mk/PricingPlans";
import { PRICING_FAQ } from "@/components/mk/content";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Pricing",description:"Agency workspace pricing and separately scoped client builds.",alternates:{canonical:"/pricing"}};
export default function Page(){return <MkShell><section className="mx-auto max-w-[1180px] px-5 pb-20 pt-32 md:px-8 md:pt-40"><PricingPlans headingAs="h1"/></section><Section id="calculator" tint eyebrow="Pricing calculator" title="Plan your retail price." lead="Enter your own cost and markup. Example inputs are estimates, not a fulfillment quote."><PricingCalc/></Section><Section eyebrow="Questions" title="Pricing FAQ"><Faq items={PRICING_FAQ}/></Section><CtaBand/></MkShell>;}
