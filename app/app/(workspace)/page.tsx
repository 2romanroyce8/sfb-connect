import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getAgencyContext } from "@/lib/agency/context";

export default async function AgencyOverview() {
  const r = await getAgencyContext(); if (r.status !== "ok") return null;
  const db = createSupabaseServerClient();
  const [demos, published, clients, events] = await Promise.all([
    db.from("agy_demo_projects").select("id", { count: "exact", head: true }).eq("agency_id", r.ctx.agencyId),
    db.from("agy_demo_projects").select("id", { count: "exact", head: true }).eq("agency_id", r.ctx.agencyId).eq("status", "published"),
    db.from("agy_clients").select("id", { count: "exact", head: true }).eq("agency_id", r.ctx.agencyId),
    db.from("agy_demo_events").select("id", { count: "exact", head: true }).eq("agency_id", r.ctx.agencyId).eq("event", "demo_opened"),
  ]);
  const [{data: activity,error: activityError},openOrders] = await Promise.all([
    db.from("agy_demo_events").select("id,event,created_at").eq("agency_id",r.ctx.agencyId).order("created_at",{ascending:false}).limit(8),
    db.from("agy_orders").select("id",{count:"exact",head:true}).eq("agency_id",r.ctx.agencyId).not("status","in","(live,maintenance,canceled)"),
  ]);
  const card = "rounded-[14px] p-5";
  const stat = (label: string, v: number | null) => <div className={card} style={{ background: "var(--hx-111111)", border: "1px solid rgb(var(--w) / 0.07)" }}><div className="text-[12px] text-[color:var(--hx-6e6e73)] uppercase tracking-wide">{label}</div><div className="text-[28px] font-semibold mt-1">{v ?? 0}</div></div>;
  return (
    <div className="px-8 py-8 max-w-[1100px]">
      <h1 className="text-[24px] font-semibold tracking-tight">{r.ctx.agencyName}</h1>
      <p className="text-[13px] text-[color:var(--hx-a1a1a6)] mt-1">Every number below is counted from your own records. Nothing is estimated.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">{stat("Demos", demos.count)}{stat("Published", published.count)}{stat("Demo views", events.count)}{stat("Clients", clients.count)}{stat("Open orders", openOrders.count)}</div>
      <div className="mt-6"><Link href="/app/demos" className="inline-flex h-[38px] px-4 items-center rounded-[8px] bg-white text-black text-[12.5px] font-semibold">Build a demo</Link> <Link href="/app/usage" className="ml-4 text-[13px] underline">View usage and pending caps</Link></div>
      <section className="rounded-[14px] p-5 mt-6" style={{background:"var(--hx-111111)",border:"1px solid rgb(var(--w) / 0.1)"}}><h2 className="text-[16px] font-semibold">Recent prospect activity</h2>{activityError?<p className="text-[13px] mt-3">Activity could not be loaded.</p>:!activity?.length?<p className="text-[13px] mt-3 text-[color:var(--hx-a1a1a6)]">No activity yet. Publish and share a demo to see visits here.</p>:activity.map(e=><div key={e.id} className="flex justify-between gap-4 py-3 text-[12px]" style={{borderBottom:"1px solid rgb(var(--w) / 0.06)"}}><span>{String(e.event).replace(/_/g," ")}</span><time dateTime={e.created_at}>{new Date(e.created_at).toLocaleString("en-US",{timeZone:"UTC"})} UTC</time></div>)}</section>
    </div>
  );
}
