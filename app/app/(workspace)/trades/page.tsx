import Link from "next/link";
import { TRADES } from "@/lib/mk/trades";
import { WorkspaceCard } from "@/components/agency/WorkspaceCard";
export default function TradesPage(){return <div className="px-5 md:px-8 py-8 max-w-[1100px]"><h1 className="text-[24px] font-semibold">Trade Library</h1><p className="text-[13px] mt-2 mb-6 text-[color:var(--hx-a1a1a6)]">Fictional sample playbooks. First launch trades: Roman to confirm.</p><div className="grid md:grid-cols-2 gap-4">{TRADES.map(t=><WorkspaceCard key={t.key} title={t.label}><p>{t.biz} · sample business</p><p className="my-3">Questions, booking boundaries, urgent scenarios, and sample agent guidance.</p><Link href={`/app/trades/${t.key}`} className="underline">Open playbook →</Link></WorkspaceCard>)}</div></div>;}
