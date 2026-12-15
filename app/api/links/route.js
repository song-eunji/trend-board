import getClient from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = (await getClient()).db("trendboard");
  const links = await db
    .collection("links")
    .find()
    .sort({ createdAt: -1 })
    .toArray();
  return Response.json(links);
}

export async function POST(request) {
  const { title, url, memo, tags } = await request.json();
  if (!title || !url) {
    return Response.json({ error: "title, url은 필수예요" }, { status: 400 });
  }
  const db = (await getClient()).db("trendboard");
  const doc = {
    title,
    url,
    memo: memo || "",
    tags: tags || [],
    createdAt: new Date(),
  };
  const result = await db.collection("links").insertOne(doc);
  return Response.json({ ...doc, _id: result.insertedId }, { status: 201 });
}