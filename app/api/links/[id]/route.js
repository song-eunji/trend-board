import { ObjectId } from "mongodb";
import getClient from "@/lib/mongodb";

export async function DELETE(request, { params }) {
  const { id } = await params;
  const db = (await getClient()).db("trendboard");
  await db.collection("links").deleteOne({ _id: new ObjectId(id) });
  return Response.json({ ok: true });
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const { title, url, memo, tags } = await request.json();
  const db = (await getClient()).db("trendboard");
  await db
    .collection("links")
    .updateOne({ _id: new ObjectId(id) }, { $set: { title, url, memo, tags } });
  return Response.json({ ok: true });
}