import { getDb } from "@/db";
import { requests } from "@/db/schema";
import { z } from "zod";

export async function POST(req: Request) {
  const fail=(status:number)=>Response.json({ok:false},{status});
  if (!req.headers.get("content-type")?.startsWith("application/json") || req.headers.get("sec-fetch-site")==="cross-site") return fail(403);
  if (Number(req.headers.get("content-length"))>4096) return fail(413);
  const fields = z.object({
    email:z.string().trim().email().max(254).toLowerCase(),
    agency:z.string().trim().min(1).max(130),
    url:z.literal("")
  }).safeParse(await req.json().catch(()=>null));
  if(!fields.success) return fail(400);
  const {email,agency}=fields.data;
  try {
    await getDb().insert(requests).values({email,agency,created:new Date()}).onConflictDoNothing().run();
    return Response.json({ok:true});
  }catch{return fail(503)}
}
