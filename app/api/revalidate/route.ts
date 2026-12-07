import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { WP_TAG } from "@/lib/wordpress";

// Called by WordPress when a post is published, updated or deleted, so the
// blog updates straight away instead of within 5 minutes.
// URL: https://penaxis.com/api/revalidate?secret=<REVALIDATE_SECRET>
// (REVALIDATE_SECRET is set in the Vercel project's environment variables.)

export const dynamic = "force-dynamic";

async function handle(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const url = new URL(req.url);
  const given = url.searchParams.get("secret") || req.headers.get("x-revalidate-secret");
  if (!secret || given !== secret) return NextResponse.json({ ok: false, error: "Invalid secret" }, { status: 401 });

  revalidateTag(WP_TAG);
  for (const p of ["/blog", "/ar/blog", "/sitemap.xml"]) revalidatePath(p);
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/ar/blog/[slug]", "page");
  return NextResponse.json({ ok: true, revalidated: true, at: new Date().toISOString() });
}

export const GET = handle;
export const POST = handle;
