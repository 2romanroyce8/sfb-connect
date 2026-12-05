import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getAgencyContext } from "@/lib/agency/context";
import { slugify } from "@/lib/agency/slug";
import { agencyEntitled } from "@/lib/agency/billing";
import { createSupabaseServiceClient } from "@/lib/supabase/server";
import { demoConfig } from "@/lib/agency/demoConfig";
export const dynamic = "force-dynamic";

// Demo create/publish. The agency comes from the signed-in membership (never the request body) and every write uses the SESSION client,
// so RLS (agy_is_member with a sales role) is the authority, not this route.
export async function POST(req: NextRequest) {
  const r = await getAgencyContext(); if (r.status !== "ok") return NextResponse.json({ error: "Not signed in to an agency." }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>; const s = (k: string) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");
  const db = createSupabaseServerClient();
  if ((b.action === "create" || b.action === "publish") && !(await agencyEntitled(createSupabaseServiceClient(), r.ctx.agencyId))) return NextResponse.json({ error: "An active subscription is needed to do that. Open Billing to subscribe." }, { status: 402 });
  if (b.action === "create" || b.action === "update") {
    const name = s("business_name"); if (name.length < 2 || name.length > 120) return NextResponse.json({ error: "Business name must be 2–120 characters." }, { status: 400 });
    let site = s("website_url"); if (site && !/^https?:\/\//i.test(site)) site = `https://${site}`; if (site) { try { const url = new URL(site); if (!["https:", "http:"].includes(url.protocol)) throw new Error("Invalid protocol"); } catch { return NextResponse.json({ error: "That website URL isn't valid." }, { status: 400 }); } }
    const values = { business_name: name, website_url: site || null, industry_key: s("industry_key") || null, config: demoConfig(b.config), updated_at: new Date().toISOString() };
    if (b.action === "update") {
      const {data,error} = await db.from("agy_demo_projects").update(values).eq("id",s("id")).eq("agency_id",r.ctx.agencyId).select("id");
      if(error) return NextResponse.json({error:"Your changes could not be saved."},{status:400});
      if(!data?.length) return NextResponse.json({error:"Demo not found."},{status:404});
      return NextResponse.json({ok:true});
    }
    const { count } = await db.from("agy_demo_projects").select("id", { count: "exact", head: true }).eq("agency_id", r.ctx.agencyId);
    if ((count ?? 0) >= 25) return NextResponse.json({ error: "You've reached the 25-demo limit. This is the existing storage limit; contact support to review it." }, { status: 429 });
    const base = slugify(name) || "demo";
    for (let i = 0; i < 5; i++) {
      const slug = i === 0 ? base : `${base}-${Math.random().toString(36).slice(2, 6)}`;
      const { error } = await db.from("agy_demo_projects").insert({ agency_id: r.ctx.agencyId, slug, ...values, created_by: r.ctx.userId });
      if (!error) return NextResponse.json({ ok: true, slug });
      if (error.code !== "23505") return NextResponse.json({ error: error.code === "42501" ? "Your role can't create demos." : error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Couldn't find a free link for that name." }, { status: 409 });
  }
  if (b.action === "publish" || b.action === "unpublish") {
    const { data, error } = await db.from("agy_demo_projects").update({ status: b.action === "publish" ? "published" : "draft", updated_at: new Date().toISOString() }).eq("id", s("id")).eq("agency_id", r.ctx.agencyId).select("id");
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    if (!data?.length) return NextResponse.json({ error: "Demo not found." }, { status: 404 });
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
