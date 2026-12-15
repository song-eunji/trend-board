import getClient from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const tag = new URL(request.url).searchParams.get("tag");
  const db = (await getClient()).db("trendboard");
  const links = await db
    .collection("links")
    .find(tag ? { tags: tag } : {})
    .sort({ createdAt: -1 })
    .toArray();

  const today = new Date().toISOString().slice(0, 10);
  const lines = [`# Trend Board - ${tag ? `#${tag} ` : ""}${today}`, ""];

  for (const link of links) {
    lines.push(`## ${link.title}`);
    lines.push(`- 링크: ${link.url}`);
    if (link.tags.length) {
      lines.push(`- 태그: ${link.tags.map((t) => `#${t}`).join(" ")}`);
    }
    if (link.memo) lines.push(`- 메모: ${link.memo}`);
    lines.push(`- 저장일: ${new Date(link.createdAt).toISOString().slice(0, 10)}`);
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="trend-board-${today}.md"`,
    },
  });
}