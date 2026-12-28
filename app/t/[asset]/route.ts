import { loadTemplate } from "@/core/template/active";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const names = Object.keys((await loadTemplate()).assets);
  // output: "export" rejects an empty list; the placeholder renders the 404 below.
  return (names.length ? names : ["_"]).map((asset) => ({ asset }));
}

export async function GET(_: Request, { params }: { params: Promise<{ asset: string }> }) {
  const asset = (await loadTemplate()).assets[(await params).asset];
  if (!asset) return new Response("Not found", { status: 404 });
  return new Response(asset.body(), { headers: { "Content-Type": asset.contentType } });
}
